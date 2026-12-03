import { requireAdmin } from '@/lib/server/adminAuth';
import { alertChannels, sendLeadAlert } from '@/lib/server/alerts';

export const dynamic = 'force-dynamic';

/** Which alert channels are set up (email / Telegram). */
export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const c = alertChannels();
  return Response.json({ success: true, email: c.email, emailTo: c.emailTo, telegram: c.telegram });
}

/** Sends a test alert on every channel that is set up. */
export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const c = alertChannels();
  if (!c.email && !c.telegram) {
    return Response.json({ success: false, error: 'No alert channel is set up yet. Add RESEND_API_KEY (email) or TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID.' }, { status: 400 });
  }
  const result = await sendLeadAlert({
    id: crypto.randomUUID(),
    source: 'test',
    name: 'Test customer',
    phone: '+91 90000 00000',
    email: null,
    destination: 'Mumbai → London',
    message: `This is a test alert sent from the admin page by ${auth.admin.email}.\nReal alerts look like this.`,
    created_at: new Date().toISOString(),
  });
  const sent = [result.email.ok && 'email', result.telegram.ok && 'Telegram'].filter(Boolean);
  const errors = [result.email.error && c.email && result.email.error, result.telegram.error && c.telegram && result.telegram.error].filter(Boolean);
  if (!sent.length) return Response.json({ success: false, error: errors.join(' ') || 'Could not send the test alert.' }, { status: 502 });
  return Response.json({ success: true, sent, errors });
}
