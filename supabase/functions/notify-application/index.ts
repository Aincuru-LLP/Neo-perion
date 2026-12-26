// @ts-nocheck
// Supabase Edge Function: notify-application
// Emails the admin about a newly saved application.
// The caller only supplies a row id; all content is read from the database.
// Secrets: RESEND_API_KEY, ADMIN_EMAIL, optional NOTIFY_FROM_EMAIL (verified Resend sender).
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const TABLES = ['job_applications', 'talent_network'];
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const MAX_AGE_MS = 10 * 60 * 1000;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

const esc = (value: unknown) =>
  String(value ?? 'N/A').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  try {
    const { table, id } = await req.json().catch(() => ({}));
    if (!TABLES.includes(table) || !UUID.test(id ?? '')) return json({ error: 'Invalid request' }, 400);

    const resendKey = Deno.env.get('RESEND_API_KEY');
    const adminEmail = Deno.env.get('ADMIN_EMAIL');
    if (!resendKey || !adminEmail) throw new Error('RESEND_API_KEY and ADMIN_EMAIL must be set');

    const supabase = createClient(Deno.env.get('SUPABASE_URL'), Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'));
    const isJob = table === 'job_applications';
    const { data: row, error } = await supabase
      .from(table)
      .select(isJob ? '*, careers(title)' : '*')
      .eq('id', id)
      .maybeSingle();
    if (error) throw error;
    // Only fresh rows, so old ids cannot be replayed to send mail.
    if (!row || Date.now() - new Date(row.created_at).getTime() > MAX_AGE_MS) {
      return json({ error: 'Application not found' }, 404);
    }

    const name = isJob ? row.full_name : row.name;
    const position = isJob ? row.careers?.title ?? 'Unknown position' : `Talent network: ${row.area}`;
    const fields = {
      Name: name,
      Email: row.email,
      Position: position,
      ...(isJob ? { Phone: row.phone, LinkedIn: row.linkedin, Portfolio: row.portfolio } : {}),
      Message: isJob ? row.cover_letter : row.message,
    };
    const rows = Object.entries(fields)
      .map(([label, value]) => `<p><strong>${label}:</strong> ${esc(value)}</p>`)
      .join('');

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: Deno.env.get('NOTIFY_FROM_EMAIL') ?? 'onboarding@resend.dev',
        to: [adminEmail],
        reply_to: row.email,
        subject: `New application: ${name} - ${position}`.replace(/[\r\n]+/g, ' ').slice(0, 200),
        html: `<h2>New application received</h2>${rows}<p>Open the admin panel to view the resume.</p>`,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return json({ success: true });
  } catch (err) {
    console.error('notify-application failed:', err);
    return json({ error: 'Notification failed' }, 500);
  }
});
