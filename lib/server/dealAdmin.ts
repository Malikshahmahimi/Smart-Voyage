import { cleanImageUrl } from '@/lib/destinations';
import { cleanDealContent, DEAL_KINDS, type DealKind } from '@/lib/deals';

const SLUG = /^[a-z0-9-]{1,60}$/;
const int = (v: unknown) => Math.max(0, Math.min(100_000_000, Math.round(Number(v) || 0)));
const text = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max);

/**
 * Checks and cleans deal fields sent by the admin page.
 * `partial` = only the fields present are returned (for updates).
 */
export function cleanDealInput(body: Record<string, unknown>, partial: boolean): { row: Record<string, unknown> } | { error: string } {
  const row: Record<string, unknown> = {};
  const has = (k: string) => body[k] !== undefined || !partial;

  if (has('kind')) {
    if (!DEAL_KINDS.includes(body.kind as DealKind)) return { error: 'Choose Economy or Business.' };
    row.kind = body.kind;
  }
  if (has('slug')) {
    const slug = String(body.slug ?? '').trim().toLowerCase();
    if (!SLUG.test(slug)) return { error: 'The web address may only use small letters, numbers and dashes (e.g. "mumbai-dubai").' };
    row.slug = slug;
  }
  if (has('city')) {
    const city = text(body.city, 80);
    if (!city) return { error: 'Enter the card title (e.g. "Dubai").' };
    row.city = city;
  }
  if (has('image_url')) {
    const url = cleanImageUrl(body.image_url);
    if (body.image_url && !url) return { error: 'The image must be an uploaded photo or an https:// link.' };
    row.image_url = url;
  }
  if (has('tagline')) row.tagline = text(body.tagline, 80);
  if (has('from_code')) row.from_code = text(body.from_code, 4).toUpperCase();
  if (has('from_city')) row.from_city = text(body.from_city, 60);
  if (has('to_code')) row.to_code = text(body.to_code, 4).toUpperCase();
  if (has('to_city')) row.to_city = text(body.to_city, 60);
  if (has('trip')) row.trip = text(body.trip, 30) || 'One Way';
  if (has('cabin')) row.cabin = text(body.cabin, 30) || 'Economy';
  if (has('badge')) row.badge = text(body.badge, 30);
  if (has('price')) row.price = int(body.price);
  if (has('regular_price')) row.regular_price = int(body.regular_price);
  if (has('sort')) row.sort = Math.round(Number(body.sort) || 0);
  if (has('active')) row.active = body.active === undefined ? true : !!body.active;
  if (has('content')) row.content = cleanDealContent(body.content);
  return { row };
}

/** Friendly message for common database errors. */
export function dealDbErrorMessage(err: { code?: string }, fallback: string): string {
  if (err.code === '23505') return 'That web address is already used by another deal on the same page.';
  if (err.code === '42P01' || err.code === 'PGRST205') return 'The deals table is not set up yet. Run supabase/migrations/0005_deals.sql in Supabase first.';
  return fallback;
}
