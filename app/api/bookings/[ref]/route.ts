import { dbMissing } from '@/lib/server/adminAuth';
import { phoneKey, toClientBooking, type BookingRow } from '@/lib/server/bookings';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

/**
 * Manage Booking: look up a booking by reference AND the lead passenger's phone number.
 * A wrong reference and a wrong phone get the same answer, so references cannot be probed.
 */
export async function GET(req: Request, { params }: { params: Promise<{ ref: string }> }) {
  const db = supabaseAdmin();
  if (!db) return dbMissing();

  const ref = decodeURIComponent((await params).ref).trim().toUpperCase().slice(0, 20);
  const phone = phoneKey(new URL(req.url).searchParams.get('phone'));
  if (phone.length < 7) {
    return Response.json({ success: false, error: 'Please enter the phone number used for the booking.' }, { status: 400 });
  }

  const notFound = () =>
    Response.json({ success: false, error: `No booking found for reference ${ref} with that phone number.` }, { status: 404 });

  const { data, error } = await db.from('bookings').select('*').eq('pnr', ref).maybeSingle();
  if (error) {
    console.error('Booking lookup error:', error);
    return Response.json({ success: false, error: 'Could not look up the booking. Please try again.' }, { status: 500 });
  }
  if (!data) {
    // Online checkout requests (references like SV-6DFF7C51 = first 8 characters of the request id)
    const m = /^SV-([0-9A-F]{8})$/.exec(ref);
    if (!m) return notFound();
    const lo = m[1].toLowerCase();
    const { data: leads, error: leadErr } = await db
      .from('leads')
      .select('id,source,name,phone,destination,message,status,created_at')
      .gte('id', `${lo}-0000-0000-0000-000000000000`)
      .lte('id', `${lo}-ffff-ffff-ffff-ffffffffffff`)
      .like('source', 'checkout-%')
      .limit(5);
    if (leadErr) {
      console.error('Request lookup error:', leadErr);
      return Response.json({ success: false, error: 'Could not look up the booking. Please try again.' }, { status: 500 });
    }
    const lead = (leads || []).find(l => phoneKey(l.phone) === phone);
    if (!lead) return notFound();
    const lines = String(lead.message || '').split(/\r?\n/).filter(Boolean);
    const pick = (k: string) => lines.find(l => l.startsWith(k + ': '))?.slice(k.length + 2) || '';
    return Response.json({
      success: true,
      request: {
        ref,
        submitted: !String(lead.source).endsWith('-draft'),
        status: lead.status || 'new',
        name: lead.name || '',
        trip: lead.destination || pick('Route'),
        cabin: lead.source.startsWith('checkout-economy') ? 'Economy' : pick('Cabin') || 'Business',
        depart: pick('Depart'),
        arrival: pick('Arrival'),
        ret: pick('Return'),
        travellers: pick('Travellers'),
        created_at: lead.created_at,
      },
    }, { headers: { 'Cache-Control': 'no-store' } });
  }

  const row = data as BookingRow;
  const phones = [row.lead_phone, ...(row.passengers || []).map(p => phoneKey(p?.phone))].filter(p => p && p.length >= 7);
  if (!phones.includes(phone)) return notFound();

  return Response.json({ success: true, booking: toClientBooking(row) }, { headers: { 'Cache-Control': 'no-store' } });
}
