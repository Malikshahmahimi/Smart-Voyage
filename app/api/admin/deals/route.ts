import { requireAdmin } from '@/lib/server/adminAuth';
import { cleanDealInput, dealDbErrorMessage } from '@/lib/server/dealAdmin';
import { readJsonBody } from '@/lib/server/store';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

/** All deals (including hidden ones) for the admin page. */
export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const { data, error } = await supabaseAdmin()!.from('deals').select('*').order('sort').order('city');
  if (error) {
    console.error('Deals load error:', error);
    return Response.json({ success: false, error: dealDbErrorMessage(error, 'Could not load deals.') }, { status: 500 });
  }
  return Response.json({ success: true, deals: data }, { headers: { 'Cache-Control': 'no-store' } });
}

/** Creates a deal. */
export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  let body: Record<string, unknown>;
  try { body = await readJsonBody(req, 200_000); } catch { return Response.json({ success: false, error: 'Too much content.' }, { status: 413 }); }

  const clean = cleanDealInput(body, false);
  if ('error' in clean) return Response.json({ success: false, error: clean.error }, { status: 400 });

  const { data, error } = await supabaseAdmin()!.from('deals').insert({ ...clean.row, updated_by: auth.admin.email }).select().single();
  if (error) {
    console.error('Deal create error:', error);
    return Response.json({ success: false, error: dealDbErrorMessage(error, 'Could not create the deal.') }, { status: error.code === '23505' ? 400 : 500 });
  }
  return Response.json({ success: true, deal: data }, { status: 201 });
}
