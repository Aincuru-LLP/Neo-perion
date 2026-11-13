# Task 2 — AINCURU Backend → n8n Integration (`New CRM Lead Created`)

**Owner:** Naga Raguram (Task 2)  
**Branch:** `feat/n8n-lead-integration`  
**Development Stage:** Local Development & Testing

---

## 1. Existing Lead Creation Flow (Before Changes)

1. **Frontend Submission ([frontend/src/components/contact/ContactForm.tsx](../frontend/src/components/contact/ContactForm.tsx)):**
   - Validates form fields (`name`, `email`, optional `phone`, optional `company`, `service_required`, `message`) with `zod`.
   - Invokes the Supabase Edge Function `submit-lead` ([supabase/functions/submit-lead/index.ts](../supabase/functions/submit-lead/index.ts)), falling back to a direct `supabase.from('leads').insert(...)` if the edge function call fails.
2. **Supabase Edge Function ([supabase/functions/submit-lead/index.ts](../supabase/functions/submit-lead/index.ts)):**
   - Validates `name`, `email`, and `message`.
   - Inserts the new row into the Supabase `leads` table (`status: 'new'`, `source: 'website'` by default).
   - Triggers `qualify-lead` and sends an email notification via Resend.
3. **Express Backend (`backend/src/`):**
   - [backend/src/server.ts](../backend/src/server.ts) runs `validateEnv()` and starts the Express 5 app defined in [backend/src/app.ts](../backend/src/app.ts).
   - Previously, `POST /api/leads` was documented in [docs/API-DOCUMENTATION.md](./API-DOCUMENTATION.md), and `leads` was referenced by [backend/src/controllers/calendlyController.ts](../backend/src/controllers/calendlyController.ts) (updating `status` to `'meeting_booked'` on `invitee.created`), but **no lead-creation route or controller existed in `backend/src/`**.

---

## 2. Where & How n8n Integration Was Added

All n8n HTTP communication is centralized in one reusable service instead of scattering webhook calls across controllers:

```text
POST /api/leads
  └─> leadRoutes.ts
        └─> leadController.createLead()
              ├─ 1. Validate request body (name, email)
              ├─ 2. Save lead to Supabase `leads` via db.getAdminClient()
              └─ 3. Call n8nService.triggerNewLeadCreated(...)
                      └─> HTTP POST to N8N_WEBHOOK_URL (or N8N_BASE_URL + N8N_LEAD_WEBHOOK_PATH)
```

### Files Added / Updated
- **Central n8n Service:** [backend/src/services/n8nService.ts](../backend/src/services/n8nService.ts)
  - Exposes `n8nService.triggerNewLeadCreated(...)`.
  - Resolves target URL from `N8N_WEBHOOK_URL`, or falls back to `N8N_BASE_URL` + `N8N_LEAD_WEBHOOK_PATH` (default `/webhook/lead-created`).
  - Uses `AbortController` timeout (`N8N_TIMEOUT_MS`, default `5000` ms).
  - Never throws unhandled exceptions—always logs via `logger` and returns a structured `N8nTriggerResult` (`triggered`, `statusCode`, `data`, `errorCode`, `error`).
- **Lead Controller:** [backend/src/controllers/leadController.ts](../backend/src/controllers/leadController.ts)
  - Validates `name` (non-empty) and `email` (valid email format), returning HTTP `400` on invalid input.
  - Inserts into Supabase `leads` (`status: 'new'`, `source` defaulting to `'website'`).
  - Triggers `n8nService.triggerNewLeadCreated(...)` immediately after the lead is saved and returns HTTP `201` with `{ success: true, lead, automation }`.
- **Lead Router & App Mount:** [backend/src/routes/leadRoutes.ts](../backend/src/routes/leadRoutes.ts) mounted at `/api/leads` in [backend/src/app.ts](../backend/src/app.ts).
- **Environment Config:** [backend/src/config/env.ts](../backend/src/config/env.ts), [backend/src/config/validateEnv.ts](../backend/src/config/validateEnv.ts), and [backend/.env.example](../backend/.env.example).

---

## 3. Payload & Response Contract

### Request Sent by Backend (`POST` JSON)
```json
{
  "leadId": "TEST-001",
  "name": "Test Customer",
  "email": "test@example.com",
  "phone": "9999999999",
  "source": "website"
}
```
*(When saved via Supabase, `leadId` is the generated UUID `id` from the `leads` table; `phone` defaults to `""` if omitted; `source` defaults to `"website"`.)*

### Expected Success Response from n8n (`HTTP 200` JSON)
```json
{
  "success": true,
  "message": "Lead received and processed successfully",
  "leadId": "TEST-001"
}
```

---

## 4. Error Handling Behavior

`n8nService` handles all failure scenarios gracefully so lead capture in Supabase is never lost when n8n is unavailable:

| Scenario | Detected `errorCode` | Backend Behavior |
| :--- | :--- | :--- |
| n8n is not running (`ECONNREFUSED`) | `CONNECTION_REFUSED` | Logs error; returns `{ triggered: false, errorCode: "CONNECTION_REFUSED" }` |
| Incorrect webhook path (e.g. `404`) | `HTTP_ERROR` | Logs HTTP status & body snippet; returns `{ triggered: false, statusCode: 404, errorCode: "HTTP_ERROR" }` |
| Malformed webhook URL | `INVALID_URL` | Logs config error before request; returns `{ triggered: false, errorCode: "INVALID_URL" }` |
| Missing `N8N_WEBHOOK_URL` & `N8N_BASE_URL` | `MISSING_ENV` | Warns on boot (`validateEnv`); returns `{ triggered: false, errorCode: "MISSING_ENV" }` |
| Invalid / non-JSON / `success: false` response | `INVALID_RESPONSE` | Logs parse/validation error; returns `{ triggered: false, errorCode: "INVALID_RESPONSE" }` |
| Network drop / request timeout | `NETWORK_ERROR` / `TIMEOUT` | Aborts after `N8N_TIMEOUT_MS`; returns `{ triggered: false, errorCode: "NETWORK_ERROR" \| "TIMEOUT" }` |

---

## 5. Local Setup & Verification Commands

1. **Create `backend/.env`** from [backend/.env.example](../backend/.env.example) using your local/dev Supabase credentials and n8n webhook URL:
   ```env
   PORT=5000
   NODE_ENV=development
   SUPABASE_URL=https://your-dev-project.supabase.co
   SUPABASE_SERVICE_KEY=your-dev-service-role-key
   N8N_WEBHOOK_URL=http://localhost:5678/webhook/lead-created
   N8N_BASE_URL=http://localhost:5678
   N8N_LEAD_WEBHOOK_PATH=/webhook/lead-created
   N8N_TIMEOUT_MS=5000
   ```
2. **Build & start the backend:**
   ```powershell
   cd backend
   npm run build
   npm run dev
   ```
3. **Send a test lead (PowerShell):**
   ```powershell
   Invoke-RestMethod -Uri "http://localhost:5000/api/leads" -Method Post -ContentType "application/json" -Body '{"name":"Test Customer","email":"test@example.com","phone":"9999999999","source":"website"}'
   ```

---

## 6. Production Requirement Note (For Later Review)

Per the AINCURU access rule, production secrets are **not** stored or modified here. When approved for deployment:
- **Platform:** Render
- **Requirement:** Add `N8N_WEBHOOK_URL` (or `N8N_BASE_URL` + `N8N_LEAD_WEBHOOK_PATH`) and `N8N_TIMEOUT_MS=5000`
- **Purpose:** Allow the Render backend to trigger the approved production n8n webhook on `New CRM Lead Created`.

