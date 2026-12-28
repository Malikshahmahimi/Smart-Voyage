import { requireAdmin } from '@/lib/server/adminAuth';
import { readJsonBody } from '@/lib/server/store';
import { cleanOfferContent, offerProblem } from '@/lib/offers';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const notFound = () => Response.json({ success: false, error: 'Offer not found.' }, { status: 404 });

/** Saves changes to an offer: any of { name, active, starts_on, ends_on, content }. Admin login required. */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const { id } = await params;
  if (!UUID.test(id)) return notFound();

  let body: Record<string, unknown>;
  try { body = await readJsonBody(req, 100_000); } catch { return Response.json({ success: false, error: 'Offer is too large.' }, { status: 413 }); }

  const update: Record<string, unknown> = { updated_by: auth.admin.email };
  if (body.name !== undefined) {
    const name = String(body.name).trim().slice(0, 120);
    if (!name) return Response.json({ success: false, error: 'Give the offer a name.' }, { status: 400 });
    update.name = name;
  }
  if (body.active !== undefined) update.active = !!body.active;
  for (const key of ['starts_on', 'ends_on'] as const) {
    if (body[key] === undefined) continue;
    const v = body[key];
    if (v === null || v === '') update[key] = null;
    else if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) update[key] = v;
    else return Response.json({ success: false, error: 'Dates must look like 2026-12-31.' }, { status: 400 });
  }
  if (update.starts_on && update.ends_on && String(update.starts_on) > String(update.ends_on)) {
    return Response.json({ success: false, error: 'The end date is before the start date.' }, { status: 400 });
  }
  if (body.content !== undefined) {
    const content = cleanOfferContent(body.content);
    const problem = offerProblem(content);
    if (problem) return Response.json({ success: false, error: problem }, { status: 400 });
    update.content = content;
  }

  const { data, error } = await supabaseAdmin()!.from('offers').update(update).eq('id', id).select().maybeSingle();
  if (error) {
    console.error('Offer update error:', error);
    return Response.json({ success: false, error: 'Could not save the offer.' }, { status: 500 });
  }
  if (!data) return notFound();
  return Response.json({ success: true, offer: data });
}

/** Deletes an offer. Admin login required. */
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const { id } = await params;
  if (!UUID.test(id)) return notFound();
  const { data, error } = await supabaseAdmin()!.from('offers').delete().eq('id', id).select('id');
  if (error) {
    console.error('Offer delete error:', error);
    return Response.json({ success: false, error: 'Could not delete the offer.' }, { status: 500 });
  }
  if (!data || !data.length) return notFound();
  return Response.json({ success: true });
}
