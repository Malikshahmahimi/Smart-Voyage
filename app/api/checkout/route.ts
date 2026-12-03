import { after } from 'next/server';
import { clientIp } from '@/lib/server/adminAuth';
import { sendLeadAlert, type AlertLead } from '@/lib/server/alerts';
import { readJsonBody } from '@/lib/server/store';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

// Booking checkout (/book and /economy/book). Saved to public.leads:
//  - while the visitor is still filling it in (once a valid phone number is entered) as an
//    unfinished booking: source "checkout-<kind>-draft"
//  - when they press "Request booking": source "checkout-<kind>"
// The row id (a random UUID) is returned to the browser and used for later saves of the same checkout.
// Only unfinished rows can be changed this way.

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const RATE_LIMIT = 120; // saves per hour per IP (autosave sends several per checkout)
const SUBMIT_LIMIT = 10;
const WINDOW = 60 * 60 * 1000;
const hits = new Map<string, number[]>();
function tooMany(key: string, limit: number) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter(t => now - t < WINDOW);
  list.push(now);
  hits.set(key, list);
  return list.length > limit;
}

const t = (v: unknown, max: number) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
const n = (v: unknown) => Math.max(0, Math.min(9, Math.round(Number(v) || 0)));

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await readJsonBody(req, 30_000); } catch { return Response.json({ success: false, error: 'Invalid request.' }, { status: 400 }); }
  if (t(b.website, 100)) return Response.json({ success: true, id: null, ref: 'SV-OK' }); // bot trap

  const submit = b.submit === true;
  const ip = clientIp(req);
  if (tooMany(ip, RATE_LIMIT) || (submit && tooMany('submit:' + ip, SUBMIT_LIMIT))) {
    return Response.json({ success: false, error: 'Too many requests. Please use the WhatsApp button and we will help you.' }, { status: 429 });
  }

  const phone = t(b.phone, 30);
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) return Response.json({ success: false, error: 'Please enter a valid mobile number.' }, { status: 400 });
  const name = t(b.name, 80);
  const email = t(b.email, 120);
  if (submit) {
    if (!name) return Response.json({ success: false, error: 'Please enter your full name.' }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ success: false, error: 'Please enter a valid email address.' }, { status: 400 });
  }

  const kind = b.kind === 'economy' ? 'economy' : 'business';
  const adults = Math.max(1, n(b.adults)), children = n(b.children), infants = n(b.infants);
  const travellers = (Array.isArray(b.travellers) ? b.travellers : []).slice(0, 18).map(x => t(x, 80)).filter(Boolean);
  const from = t(b.from, 80), to = t(b.to, 80), item = t(b.itemTitle, 120);
  const lines = [
    ['Booking', item],
    ['Fare', t(b.fare, 60)],
    ['Price shown', t(b.priceShown, 60)],
    ['Route', from || to ? `${from || '?'} → ${to || '?'}` : ''],
    ['Trip', t(b.trip, 30)],
    ['Depart', t(b.depart, 30)],
    ['Arrival', t(b.arrival, 30)],
    ['Return', t(b.return, 30)],
    ['Cabin', t(b.cabin, 30)],
    ['Travellers', `${adults} adult(s)${children ? `, ${children} child(ren)` : ''}${infants ? `, ${infants} infant(s)` : ''}`],
    ['Names', travellers.join('; ')],
    ['Address', [t(b.address, 200), t(b.city, 60), t(b.pin, 12)].filter(Boolean).join(', ')],
    ['Note', t(b.note, 600)],
    ['Page', t(b.page, 200)],
  ].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');

  const row = {
    source: submit ? `checkout-${kind}` : `checkout-${kind}-draft`,
    name: name || null,
    phone,
    email: email || null,
    destination: item || (from || to ? `${from || '?'} → ${to || '?'}` : null),
    message: lines || null,
  };

  const db = supabaseAdmin();
  if (!db) return Response.json({ success: false, error: 'Online booking is unavailable right now. Please use the WhatsApp button.' }, { status: 503 });

  const id = t(b.id, 40);
  if (id && UUID.test(id)) {
    // Same checkout: update it, but only while it is unfinished
    const { data, error } = await db.from('leads').update(row).eq('id', id).like('source', 'checkout-%-draft').select('id,source,name,phone,email,destination,message,created_at').maybeSingle();
    if (error) { console.error('Checkout update error:', error); return Response.json({ success: false, error: 'Could not save. Please try again.' }, { status: 500 }); }
    if (data) {
      if (submit) after(() => sendLeadAlert(data as AlertLead)); // booking submitted
      return Response.json({ success: true, id: data.id, ref: ref(data.id) });
    }
    // Already submitted: never create a second record for the same checkout (late autosave or double click)
    const { data: existing } = await db.from('leads').select('id').eq('id', id).maybeSingle();
    if (existing) return Response.json({ success: true, id: existing.id, ref: ref(existing.id) });
    // Unknown id: start a new one below
  }
  const { data, error } = await db.from('leads').insert(row).select('id,source,name,phone,email,destination,message,created_at').single();
  if (error) { console.error('Checkout insert error:', error); return Response.json({ success: false, error: 'Could not save. Please try again.' }, { status: 500 }); }
  // New record: submitted booking, or the first save of an unfinished one (so the team can call quickly)
  after(() => sendLeadAlert(data as AlertLead));
  return Response.json({ success: true, id: data.id, ref: ref(data.id) }, { status: 201 });
}

const ref = (id: string) => 'SV-' + id.replace(/-/g, '').slice(0, 8).toUpperCase();
