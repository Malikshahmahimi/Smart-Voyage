import { requireAdmin } from '@/lib/server/adminAuth';
import { readJsonBody } from '@/lib/server/store';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const KEY = /^[a-z0-9-]{1,40}$/;
const notFound = () => Response.json({ success: false, error: 'Tab not found.' }, { status: 404 });

/** Renames or reorders a region tab. Body: { label?, sort? } */
export async function PATCH(req: Request, { params }: { params: Promise<{ key: string }> }) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const { key } = await params;
  if (!KEY.test(key)) return notFound();
  const body = await readJsonBody(req, 10_000).catch(() => ({}) as Record<string, unknown>);
  const update: Record<string, unknown> = {};
  if (body.label !== undefined) {
    const label = String(body.label).trim().slice(0, 40);
    if (!label) return Response.json({ success: false, error: 'Enter a name for the tab.' }, { status: 400 });
    update.label = label;
  }
  if (body.sort !== undefined) update.sort = Math.round(Number(body.sort) || 0);
  if (!Object.keys(update).length) return Response.json({ success: false, error: 'Nothing to change.' }, { status: 400 });

  const { data, error } = await supabaseAdmin()!.from('destination_regions').update(update).eq('key', key).select().maybeSingle();
  if (error) {
    console.error('Region update error:', error);
    return Response.json({ success: false, error: 'Could not save the tab.' }, { status: 500 });
  }
  if (!data) return notFound();
  return Response.json({ success: true, region: data });
}

/** Deletes an empty region tab. */
export async function DELETE(req: Request, { params }: { params: Promise<{ key: string }> }) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const { key } = await params;
  if (!KEY.test(key)) return notFound();
  const db = supabaseAdmin()!;
  const { count } = await db.from('destinations').select('id', { count: 'exact', head: true }).eq('region', key);
  if (count) {
    return Response.json({ success: false, error: `This tab still has ${count} destination(s). Move or delete them first.` }, { status: 400 });
  }
  const { data, error } = await db.from('destination_regions').delete().eq('key', key).select('key');
  if (error) {
    console.error('Region delete error:', error);
    return Response.json({ success: false, error: 'Could not delete the tab.' }, { status: 500 });
  }
  if (!data?.length) return notFound();
  return Response.json({ success: true });
}
