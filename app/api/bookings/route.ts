import { clientIp, dbMissing } from '@/lib/server/adminAuth';
import { newPnr, phoneKey, toClientBooking, type BookingRow } from '@/lib/server/bookings';
import { readJsonBody } from '@/lib/server/store';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

// Simple per-IP limit so the form cannot be used to flood the CRM (per server instance)
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const recent = new Map<string, number[]>();
function tooMany(ip: string): boolean {
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter(t => now - t < RATE_WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > RATE_LIMIT;
}

const clip = (v: unknown, n: number) => (v == null ? null : String(v).slice(0, n));

/** Creates a booking request from the website's booking wizard. */
export async function POST(req: Request) {
  const db = supabaseAdmin();
  if (!db) return dbMissing();
  if (tooMany(clientIp(req))) {
    return Response.json({ success: false, error: 'Too many booking requests. Please try again later or contact us on WhatsApp.' }, { status: 429 });
  }

  try {
    let body: Record<string, unknown>;
    try {
      body = await readJsonBody(req, 100_000);
    } catch {
      return Response.json({ success: false, error: 'Booking data is too large.' }, { status: 413 });
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const flight = body.flight as Record<string, any> | undefined;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const passengers = body.passengers as Record<string, any>[] | undefined;
    if (!flight || typeof flight !== 'object' || !Array.isArray(passengers) || !passengers.length || passengers.length > 9) {
      return Response.json({ success: false, error: 'Invalid booking data. Passenger details required.' }, { status: 400 });
    }

    const lead = passengers[0] || {};
    const row = {
      status: 'new', // new -> contacted -> quoted -> ticketed -> sedan_dispatched -> completed
      flight,
      passengers,
      sedan_transfer: body.sedanTransfer || {
        required: false,
        vehicleClass: 'Mercedes-Benz E-Class',
        pickupDate: flight.departDate || '',
        pickupTime: '02:00',
        pickupAddress: '',
        luggageCount: 2,
        passengerCount: passengers.length,
      },
      notes: clip(body.notes, 5000) || 'Inbound luxury flight booking request from website.',
      lead_name: clip([lead.title, lead.firstName, lead.lastName].filter(Boolean).join(' '), 200),
      lead_phone: phoneKey(lead.phone) || null,
      lead_email: clip(lead.email, 254),
    };

    // Retry on the (very unlikely) chance of a duplicate reference
    for (let attempt = 0; attempt < 3; attempt++) {
      const { data, error } = await db.from('bookings').insert({ ...row, pnr: newPnr() }).select().single();
      if (!error) {
        const booking = toClientBooking(data as BookingRow);
        return Response.json(
          { success: true, message: 'Booking created and fare held successfully', pnr: booking.pnr, booking },
          { status: 201 },
        );
      }
      if (error.code !== '23505') throw error;
    }
    throw new Error('Could not create a unique booking reference');
  } catch (err) {
    console.error('Booking creation error:', err);
    return Response.json({ success: false, error: 'Failed to create booking' }, { status: 500 });
  }
}
