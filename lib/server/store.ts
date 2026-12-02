import flightsSeed from '@/data/flights.json';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Flight = Record<string, any>;

/** Preset flights used by the flight search. Bookings live in Supabase (see lib/server/bookings.ts). */
export function readFlights(): Flight[] {
  return flightsSeed as Flight[];
}

/** Reads a JSON body; returns {} for an empty or invalid body (same as the old server). */
export async function readJsonBody(req: Request, limit = 2e6): Promise<Record<string, unknown>> {
  const text = await req.text();
  if (text.length > limit) throw new Error('Payload too large');
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    return {};
  }
}
