import { requireAdmin } from '@/lib/server/adminAuth';
import { readJsonBody } from '@/lib/server/store';
import { cleanOfferContent, DEFAULT_OFFER, offerProblem } from '@/lib/offers';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const dateOrNull = (v: unknown) => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);

/** All offers, newest first. Admin login required. */
export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const { data, error } = await supabaseAdmin()!.from('offers').select('*').order('updated_at', { ascending: false }).limit(200);
  if (error) {
    console.error('Offers load error:', error);
    return Response.json({ success: false, error: 'Could not load offers.' }, { status: 500 });
  }
  return Response.json({ success: true, offers: data }, { headers: { 'Cache-Control': 'no-store' } });
}

/** Creates an offer (switched off until an admin turns it on). Body: { name, content? } */
export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  let body: Record<string, unknown>;
  try { body = await readJsonBody(req, 100_000); } catch { return Response.json({ success: false, error: 'Offer is too large.' }, { status: 413 }); }

  const name = String(body.name || '').trim().slice(0, 120);
  if (!name) return Response.json({ success: false, error: 'Give the offer a name.' }, { status: 400 });

  const content = cleanOfferContent(body.content || DEFAULT_OFFER);
  const problem = offerProblem(content);
  if (problem) return Response.json({ success: false, error: problem }, { status: 400 });

  const { data, error } = await supabaseAdmin()!
    .from('offers')
    .insert({
      name,
      active: false,
      starts_on: dateOrNull(body.starts_on),
      ends_on: dateOrNull(body.ends_on),
      content,
      updated_by: auth.admin.email,
    })
    .select()
    .single();
  if (error) {
    console.error('Offer create error:', error);
    return Response.json({ success: false, error: 'Could not create the offer.' }, { status: 500 });
  }
  return Response.json({ success: true, offer: data }, { status: 201 });
}
