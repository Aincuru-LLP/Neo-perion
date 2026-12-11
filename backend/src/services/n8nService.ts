import { logger } from '../utils/logger';

export interface LeadCreatedWebhookPayload {
  leadId: string;
  name: string;
  email: string;
  phone: string;
  source: string;
}

export type N8nErrorCode =
  | 'MISSING_ENV'
  | 'INVALID_URL'
  | 'CONNECTION_REFUSED'
  | 'TIMEOUT'
  | 'NETWORK_ERROR'
  | 'HTTP_ERROR'
  | 'INVALID_RESPONSE';

export interface N8nTriggerResult {
  triggered: boolean;
  statusCode?: number;
  data?: Record<string, unknown>;
  errorCode?: N8nErrorCode;
  error?: string;
}

const DEFAULT_LEAD_WEBHOOK_PATH = '/webhook/lead-created';
const DEFAULT_TIMEOUT_MS = 5000;

/**
 * Resolves the target n8n webhook URL from environment variables.
 * Prefers N8N_WEBHOOK_URL; otherwise combines N8N_BASE_URL + N8N_LEAD_WEBHOOK_PATH.
 */
function resolveLeadWebhookUrl(): { ok: true; url: string } | { ok: false; errorCode: 'MISSING_ENV' | 'INVALID_URL'; error: string } {
  const directUrl = process.env.N8N_WEBHOOK_URL?.trim();
  const baseUrl = process.env.N8N_BASE_URL?.trim();
  const webhookPath = (process.env.N8N_LEAD_WEBHOOK_PATH?.trim() || DEFAULT_LEAD_WEBHOOK_PATH).replace(/^\/+/, '');

  let rawUrl = '';
  if (directUrl) {
    rawUrl = directUrl;
  } else if (baseUrl) {
    rawUrl = `${baseUrl.replace(/\/+$/, '')}/${webhookPath}`;
  } else {
    return {
      ok: false,
      errorCode: 'MISSING_ENV',
      error: 'Missing N8N_WEBHOOK_URL or N8N_BASE_URL environment variable.'
    };
  }

  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return {
        ok: false,
        errorCode: 'INVALID_URL',
        error: `Unsupported n8n webhook URL protocol: ${parsed.protocol}`
      };
    }
    return { ok: true, url: parsed.toString() };
  } catch {
    return {
      ok: false,
      errorCode: 'INVALID_URL',
      error: `Invalid n8n webhook URL: "${rawUrl}"`
    };
  }
}

/**
 * Parses and validates the JSON body returned by the n8n webhook.
 */
function parseWebhookResponse(rawBody: string, statusCode: number): N8nTriggerResult {
  if (!rawBody.trim()) {
    return {
      triggered: false,
      statusCode,
      errorCode: 'INVALID_RESPONSE',
      error: 'n8n returned an empty response body.'
    };
  }

  try {
    const parsed: unknown = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {
        triggered: false,
        statusCode,
        errorCode: 'INVALID_RESPONSE',
        error: 'n8n returned non-object JSON response.'
      };
    }

    const record = parsed as Record<string, unknown>;
    if (record.success === false) {
      const msg = typeof record.message === 'string' ? record.message : 'n8n workflow reported failure.';
      return {
        triggered: false,
        statusCode,
        data: record,
        errorCode: 'INVALID_RESPONSE',
        error: msg
      };
    }

    return {
      triggered: true,
      statusCode,
      data: record
    };
  } catch {
    return {
      triggered: false,
      statusCode,
      errorCode: 'INVALID_RESPONSE',
      error: 'n8n returned invalid JSON response.'
    };
  }
}

/**
 * Maps fetch/network errors (connection refused, timeout, DNS/socket error) to structured N8nTriggerResult.
 */
function classifyNetworkError(err: unknown): N8nTriggerResult {
  const errorObj = err as { name?: string; message?: string; cause?: { code?: string; message?: string }; code?: string };
  const code = errorObj?.cause?.code || errorObj?.code || '';
  const message = errorObj?.message || 'Unknown network error';

  if (errorObj?.name === 'AbortError' || errorObj?.name === 'TimeoutError') {
    return {
      triggered: false,
      errorCode: 'TIMEOUT',
      error: `n8n webhook request timed out: ${message}`
    };
  }

  if (code === 'ECONNREFUSED' || message.includes('ECONNREFUSED')) {
    return {
      triggered: false,
      errorCode: 'CONNECTION_REFUSED',
      error: 'Unable to connect to n8n (connection refused — is n8n running?).'
    };
  }

  return {
    triggered: false,
    errorCode: 'NETWORK_ERROR',
    error: `Network error calling n8n webhook (${code || 'FETCH_FAILED'}): ${errorObj?.cause?.message || message}`
  };
}

/**
 * Sends a POST event to the configured n8n webhook without throwing unhandled exceptions.
 */
async function postToN8nWebhook(payload: LeadCreatedWebhookPayload): Promise<N8nTriggerResult> {
  const resolved = resolveLeadWebhookUrl();
  if (!resolved.ok) {
    logger.error(`[n8nService] Configuration error (${resolved.errorCode}): ${resolved.error}`);
    return {
      triggered: false,
      errorCode: resolved.errorCode,
      error: resolved.error
    };
  }

  const parsedTimeout = Number(process.env.N8N_TIMEOUT_MS);
  const timeoutMs = Number.isFinite(parsedTimeout) && parsedTimeout > 0 ? parsedTimeout : DEFAULT_TIMEOUT_MS;
  const controller = new AbortController();
  const timeoutHandle = setTimeout(() => controller.abort(), timeoutMs);

  try {
    logger.info(`[n8nService] Triggering n8n lead webhook for leadId=${payload.leadId} -> ${resolved.url}`);

    const response = await fetch(resolved.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    const rawBody = await response.text();

    if (!response.ok) {
      logger.error(`[n8nService] n8n webhook returned HTTP ${response.status}: ${rawBody.slice(0, 300)}`);
      return {
        triggered: false,
        statusCode: response.status,
        errorCode: 'HTTP_ERROR',
        error: `n8n webhook returned HTTP ${response.status}`
      };
    }

    const result = parseWebhookResponse(rawBody, response.status);
    if (result.triggered) {
      logger.info(`[n8nService] n8n webhook succeeded for leadId=${payload.leadId} (HTTP ${response.status})`);
    } else {
      logger.error(`[n8nService] n8n webhook response error (${result.errorCode}): ${result.error}`);
    }
    return result;
  } catch (err: unknown) {
    const classified = classifyNetworkError(err);
    logger.error(`[n8nService] Failed to reach n8n (${classified.errorCode}): ${classified.error}`);
    return classified;
  } finally {
    clearTimeout(timeoutHandle);
  }
}

export const n8nService = {
  /**
   * Triggers the "New CRM Lead Created" workflow in n8n.
   */
  async triggerNewLeadCreated(lead: {
    leadId: string;
    name: string;
    email: string;
    phone?: string | null;
    source?: string | null;
  }): Promise<N8nTriggerResult> {
    const payload: LeadCreatedWebhookPayload = {
      leadId: lead.leadId,
      name: lead.name,
      email: lead.email,
      phone: lead.phone ?? '',
      source: lead.source || 'website'
    };

    return postToN8nWebhook(payload);
  }
};

