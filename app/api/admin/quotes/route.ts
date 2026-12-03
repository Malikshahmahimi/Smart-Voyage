import { requireAdmin } from '@/lib/server/adminAuth';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

/** Quote requests from the website (public.leads), newest first. */
export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const { data, error } = await supabaseAdmin()!.from('leads').select('*').order('created_at', { ascending: false }).limit(500);
  if (error) {
    console.error('Quote requests load error:', error);
    return Response.json({ success: false, error: 'Could not load quote requests.' }, { status: 500 });
  }
  return Response.json({ success: true, quotes: data }, { headers: { 'Cache-Control': 'no-store' } });
}
