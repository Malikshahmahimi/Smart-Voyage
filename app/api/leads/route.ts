import { after } from 'next/server';
import { clientIp } from '@/lib/server/adminAuth';
import { sendLeadAlert, type AlertLead } from '@/lib/server/alerts';
import { readJsonBody } from '@/lib/server/store';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

// Quote requests from the website (Business search form, Economy enquiry form).
// Saved to public.leads and shown in the admin page (Leads & Bookings → Quote requests).

const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter(t => now - t < RATE_WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > RATE_LIMIT;
}

const SOURCES = ['quote-business', 'quote-economy', 'contact-business', 'contact-economy'];
const text = (v: unknown, max: number) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await readJsonBody(req, 20_000); } catch { return Response.json({ success: false, error: 'Invalid request.' }, { status: 400 }); }

  // Hidden field that people never fill in; bots usually do
  if (text(body.website, 100)) return Response.json({ success: true, ref: 'SVQ-OK' });

  const phone = text(body.phone, 30);
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) return Response.json({ success: false, error: 'Please enter a valid phone number so we can send your fares.' }, { status: 400 });
  const name = text(body.name, 80);
  if (!name) return Response.json({ success: false, error: 'Please enter your name.' }, { status: 400 });

  if (tooMany(clientIp(req))) return Response.json({ success: false, error: 'Too many requests. Please call or WhatsApp us instead.' }, { status: 429 });

  const from = text(body.from, 80);
  const to = text(body.to, 80);
  const details = [
    ['Trip', text(body.trip, 30)],
    ['Depart', text(body.depart, 30)],
    ['Return', text(body.return, 30)],
    ['Cabin', text(body.cabin, 30)],
    ['Travellers', text(body.travellers, 20)],
    ['Contact by', text(body.contactBy, 20)],
    ['Note', text(body.note, 600)],
  ].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');

  const db = supabaseAdmin();
  if (!db) return Response.json({ success: false, error: 'Please call or WhatsApp us — online requests are unavailable right now.' }, { status: 503 });

  const source = SOURCES.includes(String(body.source)) ? String(body.source) : 'quote-business';
  const { data, error } = await db
    .from('leads')
    .insert({
      source,
      name,
      phone,
      email: text(body.email, 120) || null,
      destination: from || to ? `${from || '?'} → ${to || '?'}` : null,
      message: details || null,
    })
    .select('id,source,name,phone,email,destination,message,created_at')
    .single();
  if (error) {
    console.error('Lead insert error:', error);
    return Response.json({ success: false, error: 'Could not send your request. Please call or WhatsApp us.' }, { status: 500 });
  }
  after(() => sendLeadAlert(data as AlertLead));
  return Response.json({ success: true, ref: 'SVQ-' + String(data.id).slice(0, 6).toUpperCase() }, { status: 201 });
}
