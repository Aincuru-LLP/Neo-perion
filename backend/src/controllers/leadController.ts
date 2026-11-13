import { Request, Response } from 'express';
import { db } from '../config/database';
import { n8nService } from '../services/n8nService';
import { logger } from '../utils/logger';

interface CreateLeadBody {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  industry?: unknown;
  budget?: unknown;
  service_required?: unknown;
  project_type?: unknown;
  message?: unknown;
  source?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function optionalTrimmedString(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Validates incoming CRM lead input, saves the lead to Supabase,
 * and triggers the central n8n integration service.
 */
export const createLead = async (req: Request, res: Response): Promise<void> => {
  try {
    const body = (req.body || {}) as CreateLeadBody;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = optionalTrimmedString(body.phone);
    const source = optionalTrimmedString(body.source) || 'website';

    if (!name) {
      res.status(400).json({ success: false, error: 'Name is required' });
      return;
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      res.status(400).json({ success: false, error: 'A valid email is required' });
      return;
    }

    const leadInsert: Record<string, string | null> = {
      name,
      email,
      phone,
      company: optionalTrimmedString(body.company),
      industry: optionalTrimmedString(body.industry),
      budget: optionalTrimmedString(body.budget),
      message: optionalTrimmedString(body.message),
      source,
      status: 'new'
    };

    const serviceRequired = optionalTrimmedString(body.service_required) ?? optionalTrimmedString(body.project_type);
    if (serviceRequired) {
      leadInsert.service_required = serviceRequired;
    }

    const { data: savedLead, error: dbError } = await db
      .getAdminClient()
      .from('leads')
      .insert([leadInsert])
      .select('id, name, email, phone, source, status, created_at')
      .single();

    if (dbError || !savedLead) {
      logger.error('[leadController] Supabase insert error:', dbError);
      res.status(500).json({ success: false, error: 'Failed to save lead' });
      return;
    }

    // Trigger n8n automation after the lead is saved.
    // Automation errors are logged and reported in metadata without failing lead capture.
    const automation = await n8nService.triggerNewLeadCreated({
      leadId: savedLead.id,
      name: savedLead.name,
      email: savedLead.email,
      phone: savedLead.phone,
      source: savedLead.source
    });

    res.status(201).json({
      success: true,
      lead: savedLead,
      automation
    });
  } catch (error) {
    logger.error('[leadController] Unexpected error creating lead:', error);
    res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
};

