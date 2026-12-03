import { requireAdmin } from '@/lib/server/adminAuth';
import { cleanDestinationInput, dbErrorMessage } from '@/lib/server/destinationAdmin';
import { readJsonBody } from '@/lib/server/store';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

/** All regions and destinations (including hidden ones) for the admin page. */
export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const db = supabaseAdmin()!;
  const [r, d] = await Promise.all([
    db.from('destination_regions').select('*').order('sort').order('label'),
    db.from('destinations').select('*').order('sort').order('city'),
  ]);
  if (r.error || d.error) {
    console.error('Destinations load error:', r.error || d.error);
    return Response.json({ success: false, error: 'Could not load destinations.' }, { status: 500 });
  }
  return Response.json({ success: true, regions: r.data, destinations: d.data }, { headers: { 'Cache-Control': 'no-store' } });
}

/** Creates a destination. */
export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  let body: Record<string, unknown>;
  try { body = await readJsonBody(req, 200_000); } catch { return Response.json({ success: false, error: 'Too much content.' }, { status: 413 }); }

  const clean = cleanDestinationInput(body, false);
  if ('error' in clean) return Response.json({ success: false, error: clean.error }, { status: 400 });

  const { data, error } = await supabaseAdmin()!
    .from('destinations')
    .insert({ ...clean.row, updated_by: auth.admin.email })
    .select()
    .single();
  if (error) {
    console.error('Destination create error:', error);
    return Response.json({ success: false, error: dbErrorMessage(error, 'Could not create the destination.') }, { status: error.code === '23505' || error.code === '23503' ? 400 : 500 });
  }
  return Response.json({ success: true, destination: data }, { status: 201 });
}
