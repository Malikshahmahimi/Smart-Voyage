import crypto from 'crypto';

/** Booking statuses, in pipeline order. Must match the check in supabase/migrations/0001_foundation.sql. */
export const BOOKING_STATUSES = ['new', 'contacted', 'quoted', 'ticketed', 'sedan_dispatched', 'completed'] as const;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = Record<string, any>;

/** A row of public.bookings. */
export type BookingRow = {
  id: string;
  pnr: string;
  status: string;
  flight: Json;
  passengers: Json[];
  sedan_transfer: Json | null;
  notes: string | null;
  lead_name: string | null;
  lead_phone: string | null;
  lead_email: string | null;
  quote_sent_at: string | null;
  ticketed_at: string | null;
  created_at: string;
  updated_at: string;
};

/**
 * The booking shape the website and admin page already use (same fields as the old bookings.json).
 * `id` stays equal to the booking reference, which is what the admin page sends back on updates.
 */
export function toClientBooking(row: BookingRow) {
  return {
    id: row.pnr,
    pnr: row.pnr,
    createdAt: row.created_at,
    status: row.status,
    flight: row.flight,
    passengers: row.passengers,
    sedanTransfer: row.sedan_transfer,
    notes: row.notes,
    quoteSentAt: row.quote_sent_at,
    ticketedAt: row.ticketed_at,
  };
}

// No 0/O or 1/I/L, so references are easy to read out over the phone
const PNR_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

/** A random booking reference such as SV-7KQ4M9TX (about 10^12 possibilities, so it cannot be guessed). */
export function newPnr(): string {
  const bytes = crypto.randomBytes(8);
  let out = '';
  for (const b of bytes) out += PNR_ALPHABET[b % PNR_ALPHABET.length];
  return 'SV-' + out;
}

/** Last 10 digits of a phone number, so "+91 98201 99882" and "9820199882" match. */
export function phoneKey(phone: unknown): string {
  return String(phone || '').replace(/\D/g, '').slice(-10);
}
