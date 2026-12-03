import { requireAdmin } from '@/lib/server/adminAuth';
import { cleanDestinationInput, dbErrorMessage, UUID } from '@/lib/server/destinationAdmin';
import { readJsonBody } from '@/lib/server/store';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const notFound = () => Response.json({ success: false, error: 'Destination not found.' }, { status: 404 });

/** Saves changes to a destination (any of its fields). */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const { id } = await params;
  if (!UUID.test(id)) return notFound();
  let body: Record<string, unknown>;
  try { body = await readJsonBody(req, 200_000); } catch { return Response.json({ success: false, error: 'Too much content.' }, { status: 413 }); }

  const clean = cleanDestinationInput(body, true);
  if ('error' in clean) return Response.json({ success: false, error: clean.error }, { status: 400 });

  const { data, error } = await supabaseAdmin()!
    .from('destinations')
    .update({ ...clean.row, updated_by: auth.admin.email })
    .eq('id', id)
    .select()
    .maybeSingle();
  if (error) {
    console.error('Destination update error:', error);
    return Response.json({ success: false, error: dbErrorMessage(error, 'Could not save the destination.') }, { status: error.code === '23505' || error.code === '23503' ? 400 : 500 });
  }
  if (!data) return notFound();
  return Response.json({ success: true, destination: data });
}

/** Deletes a destination. */
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const { id } = await params;
  if (!UUID.test(id)) return notFound();
  const { data, error } = await supabaseAdmin()!.from('destinations').delete().eq('id', id).select('id');
  if (error) {
    console.error('Destination delete error:', error);
    return Response.json({ success: false, error: 'Could not delete the destination.' }, { status: 500 });
  }
  if (!data?.length) return notFound();
  return Response.json({ success: true });
}
