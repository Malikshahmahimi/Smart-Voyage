import { requireAdmin } from '@/lib/server/adminAuth';
import { readJsonBody } from '@/lib/server/store';
import { slugify } from '@/lib/destinations';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

/** Adds a region tab. Body: { label } */
export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const body = await readJsonBody(req, 10_000).catch(() => ({}) as Record<string, unknown>);
  const label = String(body.label ?? '').trim().slice(0, 40);
  const key = slugify(label).slice(0, 40);
  if (!label || !key) return Response.json({ success: false, error: 'Enter a name for the tab.' }, { status: 400 });

  const db = supabaseAdmin()!;
  const { data: last } = await db.from('destination_regions').select('sort').order('sort', { ascending: false }).limit(1);
  const { data, error } = await db
    .from('destination_regions')
    .insert({ key, label, sort: ((last && last[0]?.sort) || 0) + 10 })
    .select()
    .single();
  if (error) {
    const dup = error.code === '23505';
    if (!dup) console.error('Region create error:', error);
    return Response.json({ success: false, error: dup ? 'A tab with that name already exists.' : 'Could not add the tab.' }, { status: dup ? 400 : 500 });
  }
  return Response.json({ success: true, region: data }, { status: 201 });
}
