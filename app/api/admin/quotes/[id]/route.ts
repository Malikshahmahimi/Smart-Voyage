import { requireAdmin } from '@/lib/server/adminAuth';
import { UUID } from '@/lib/server/destinationAdmin';
import { readJsonBody } from '@/lib/server/store';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const STATUSES = ['new', 'contacted', 'quoted', 'booked', 'lost'];

/** Updates a quote request's status and/or staff notes. */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const { id } = await params;
  if (!UUID.test(id)) return Response.json({ success: false, error: 'Request not found.' }, { status: 404 });
  const body = await readJsonBody(req, 20_000).catch(() => ({} as Record<string, unknown>));

  const row: Record<string, unknown> = {};
  if (body.status !== undefined) {
    if (!STATUSES.includes(String(body.status))) return Response.json({ success: false, error: 'Unknown status.' }, { status: 400 });
    row.status = body.status;
  }
  if (body.notes !== undefined) row.notes = String(body.notes ?? '').slice(0, 2000);
  if (!Object.keys(row).length) return Response.json({ success: false, error: 'Nothing to save.' }, { status: 400 });

  const { data, error } = await supabaseAdmin()!.from('leads').update(row).eq('id', id).select().maybeSingle();
  if (error) {
    console.error('Quote request update error:', error);
    return Response.json({ success: false, error: 'Could not save.' }, { status: 500 });
  }
  if (!data) return Response.json({ success: false, error: 'Request not found.' }, { status: 404 });
  return Response.json({ success: true, quote: data });
}
