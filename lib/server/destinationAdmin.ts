import { cleanDestinationContent, cleanImageUrl } from '@/lib/destinations';

const SLUG = /^[a-z0-9-]{1,60}$/;
const int = (v: unknown) => Math.max(0, Math.min(100_000_000, Math.round(Number(v) || 0)));

/**
 * Checks and cleans destination fields sent by the admin page.
 * `partial` = only the fields present are returned (for updates).
 */
export function cleanDestinationInput(body: Record<string, unknown>, partial: boolean): { row: Record<string, unknown> } | { error: string } {
  const row: Record<string, unknown> = {};
  const has = (k: string) => body[k] !== undefined || !partial;

  if (has('slug')) {
    const slug = String(body.slug ?? '').trim().toLowerCase();
    if (!SLUG.test(slug)) return { error: 'The web address may only use small letters, numbers and dashes (e.g. "paris" or "sri-lanka").' };
    row.slug = slug;
  }
  if (has('region')) {
    const region = String(body.region ?? '').trim();
    if (!region) return { error: 'Choose a region tab.' };
    row.region = region;
  }
  if (has('city')) {
    const city = String(body.city ?? '').trim().slice(0, 80);
    if (!city) return { error: 'Enter the card title (e.g. "Paris, France").' };
    row.city = city;
  }
  if (has('image_url')) {
    const url = cleanImageUrl(body.image_url);
    if (body.image_url && !url) return { error: 'The image must be an uploaded photo or an https:// link.' };
    row.image_url = url;
  }
  if (has('badge')) row.badge = String(body.badge ?? '').trim().slice(0, 30);
  if (has('price')) row.price = int(body.price);
  if (has('regular_price')) row.regular_price = int(body.regular_price);
  if (has('sort')) row.sort = Math.round(Number(body.sort) || 0);
  if (has('active')) row.active = body.active === undefined ? true : !!body.active;
  if (has('content')) row.content = cleanDestinationContent(body.content);
  return { row };
}

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Friendly message for common database errors. */
export function dbErrorMessage(err: { code?: string; message?: string }, fallback: string): string {
  if (err.code === '23505') return 'That web address is already used by another destination.';
  if (err.code === '23503') return 'That region tab does not exist any more. Reload the page.';
  return fallback;
}
