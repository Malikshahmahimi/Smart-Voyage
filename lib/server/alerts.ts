// Instant alerts to the Smart Voyage team for every new booking / enquiry from the website.
//  - Email via Resend (https://resend.com): set RESEND_API_KEY. Goes to ALERT_EMAIL
//    (comma-separated; default smartvoyageofficial@gmail.com). Sender: ALERT_FROM, or Resend's
//    test sender, which can only send to the email address the Resend account was created with.
//  - Telegram (optional, phone push): set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID.
// Alerts never block or break the visitor's request: failures are only logged.

export type AlertLead = {
  id: string;
  source: string;
  name: string | null;
  phone: string | null;
  email: string | null;
  destination: string | null;
  message: string | null;
  created_at?: string;
};

const SITE = process.env.SITE_URL || 'https://smart-voyage-v2.smartvoyageofficial.workers.dev';
const DEFAULT_TO = 'smartvoyageofficial@gmail.com';
const SENDER = 'Smart Voyage Alerts <onboarding@resend.dev>';

export function alertChannels() {
  return {
    email: !!process.env.RESEND_API_KEY,
    emailTo: (process.env.ALERT_EMAIL || DEFAULT_TO).split(',').map(s => s.trim()).filter(Boolean),
    telegram: !!(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID),
  };
}

const KIND: Record<string, string> = {
  'checkout-business': 'New Business booking',
  'checkout-economy': 'New Economy booking',
  'checkout-business-draft': 'Started a Business booking (not submitted yet)',
  'checkout-economy-draft': 'Started an Economy booking (not submitted yet)',
  'contact-economy': 'New Economy enquiry',
  'contact-business': 'New Business enquiry',
  'quote-business': 'New Business quote request',
  'quote-economy': 'New Economy quote request',
  test: 'Test alert',
};

const ist = (d: Date) => d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', day: 'numeric', month: 'short' });
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const waNumber = (phone: string) => { const d = phone.replace(/\D/g, ''); return d.length === 10 ? '91' + d : d; };

function build(lead: AlertLead) {
  const created = lead.created_at ? new Date(lead.created_at) : new Date();
  const deadline = new Date(created.getTime() + 30 * 60 * 1000);
  const title = KIND[lead.source] || 'New website request';
  const draft = lead.source.endsWith('-draft');
  const who = lead.name || 'No name yet';
  const phone = lead.phone || '';
  const ref = 'SV-' + lead.id.replace(/-/g, '').slice(0, 8).toUpperCase();
  const subject = `${draft ? '⏳' : '🔔'} ${title}: ${who}${lead.destination ? ` — ${lead.destination}` : ''}`;
  const lines = (lead.message || '').split('\n').filter(Boolean);
  const callBy = draft ? 'They have not pressed "Request booking" yet — call to help them finish.' : `Call by ${ist(deadline)} (30-minute promise).`;
  const admin = `${SITE}/admin`;

  const text = [
    title, '',
    `Name: ${who}`, `Phone: ${phone}`, lead.email ? `Email: ${lead.email}` : '', lead.destination ? `Trip: ${lead.destination}` : '',
    '', ...lines, '', callBy, `Reference: ${ref}`, `Admin: ${admin}`,
  ].filter(l => l !== null).join('\n');

  const row = (k: string, v: string) => `<tr><td style="padding:6px 12px 6px 0;color:#777;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;color:#1a1a1a">${v}</td></tr>`;
  const html = `
  <div style="font-family:-apple-system,Segoe UI,Arial,sans-serif;max-width:560px;margin:0 auto;padding:8px">
    <div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#a57a52;font-weight:700">Smart Voyage · website</div>
    <h2 style="margin:6px 0 4px;font-size:20px;color:#1a1a1a">${esc(title)}</h2>
    <div style="margin:0 0 16px;padding:10px 14px;border-radius:10px;font-size:14px;font-weight:600;${draft ? 'background:#fff7ea;color:#7a4b12' : 'background:#fdecea;color:#b2412f'}">${esc(callBy)}</div>
    <table style="border-collapse:collapse;font-size:15px">
      ${row('Name', esc(who))}
      ${phone ? row('Phone', `<a href="tel:${esc(phone.replace(/[^\d+]/g, ''))}" style="color:#1a1a1a;font-weight:700">${esc(phone)}</a>`) : ''}
      ${lead.email ? row('Email', `<a href="mailto:${esc(lead.email)}">${esc(lead.email)}</a>`) : ''}
      ${lead.destination ? row('Trip', esc(lead.destination)) : ''}
    </table>
    ${lines.length ? `<div style="margin:14px 0;padding:12px 14px;background:#f6f4f0;border-radius:10px;font-size:14px;line-height:1.6;color:#333">${lines.map(esc).join('<br>')}</div>` : ''}
    <div style="margin:18px 0">
      ${phone ? `<a href="tel:${esc(phone.replace(/[^\d+]/g, ''))}" style="display:inline-block;background:#1a1a1a;color:#fff;text-decoration:none;padding:11px 18px;border-radius:999px;font-weight:700;margin:0 8px 8px 0">Call now</a>
      <a href="https://wa.me/${waNumber(phone)}?text=${encodeURIComponent(`Hi ${who}, this is Smart Voyage about your booking${lead.destination ? ` for ${lead.destination}` : ''}.`)}" style="display:inline-block;background:#25d366;color:#fff;text-decoration:none;padding:11px 18px;border-radius:999px;font-weight:700;margin:0 8px 8px 0">WhatsApp</a>` : ''}
      <a href="${admin}" style="display:inline-block;background:#fff;color:#1a1a1a;border:1px solid #ddd;text-decoration:none;padding:10px 18px;border-radius:999px;font-weight:700;margin:0 0 8px 0">Open admin</a>
    </div>
    <div style="font-size:12px;color:#999">Reference ${ref} · received ${ist(created)} IST</div>
  </div>`;
  return { subject, text, html };
}

async function sendEmail(msg: ReturnType<typeof build>) {
  const { email, emailTo } = alertChannels();
  if (!email || !emailTo.length) return { ok: false, error: 'Email alerts are not set up (RESEND_API_KEY missing).' };
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.ALERT_FROM || SENDER, to: emailTo, subject: msg.subject, html: msg.html, text: msg.text }),
  });
  if (!res.ok) return { ok: false, error: `Email failed (${res.status}): ${(await res.text()).slice(0, 200)}` };
  return { ok: true };
}

async function sendTelegram(msg: ReturnType<typeof build>) {
  if (!alertChannels().telegram) return { ok: false, error: 'Telegram alerts are not set up.' };
  const res = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text: `${msg.subject}\n\n${msg.text}`.slice(0, 4000), disable_web_page_preview: true }),
  });
  if (!res.ok) return { ok: false, error: `Telegram failed (${res.status})` };
  return { ok: true };
}

/** Sends the alert on every channel that is set up. Never throws. */
export async function sendLeadAlert(lead: AlertLead): Promise<{ email: { ok: boolean; error?: string }; telegram: { ok: boolean; error?: string } }> {
  const msg = build(lead);
  const safe = (p: Promise<{ ok: boolean; error?: string }>) => p.catch(err => ({ ok: false, error: String(err?.message || err) }));
  const [email, telegram] = await Promise.all([safe(sendEmail(msg)), safe(sendTelegram(msg))]);
  if (!email.ok && alertChannels().email) console.error('Lead alert email:', email.error);
  if (!telegram.ok && alertChannels().telegram) console.error('Lead alert Telegram:', telegram.error);
  return { email, telegram };
}
