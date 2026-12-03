// Loads the starting regions and destinations (supabase/seed/destinations.mjs) into Supabase.
// Only adds what is missing: existing regions and destinations (matched by key / slug) are left as staff edited them.
// Usage: node scripts/seed-destinations.mjs   (reads SUPABASE_SECRET_KEY from .env.local)
import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { REGIONS, DESTINATIONS } from '../supabase/seed/destinations.mjs';

const env = Object.fromEntries(
  fs.readFileSync(new URL('../.env.local', import.meta.url), 'utf8').replace(/^﻿/, '')
    .split(/\r?\n/).filter(l => /^\w+=/.test(l)).map(l => [l.split('=')[0], l.slice(l.indexOf('=') + 1).trim()]),
);
const url = env.NEXT_PUBLIC_SUPABASE_URL || 'https://ejutlevlimlluxxqwwxw.supabase.co';
if (!env.SUPABASE_SECRET_KEY) throw new Error('SUPABASE_SECRET_KEY is missing from .env.local');
const db = createClient(url, env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });

const { error: regionError } = await db
  .from('destination_regions')
  .upsert(REGIONS.map((r, i) => ({ ...r, sort: i * 10 })), { onConflict: 'key', ignoreDuplicates: true });
if (regionError) throw regionError;

const { data: existing, error: listError } = await db.from('destinations').select('slug');
if (listError) throw listError;
const have = new Set(existing.map(d => d.slug));

const perRegion = {};
const rows = DESTINATIONS.map(({ discount, ...d }) => {
  perRegion[d.region] = (perRegion[d.region] || 0) + 10;
  return { ...d, sort: perRegion[d.region], active: true, updated_by: 'initial import' };
}).filter(d => !have.has(d.slug));

if (rows.length) {
  const { error } = await db.from('destinations').insert(rows);
  if (error) throw error;
}
console.log(`Regions: ${REGIONS.length} checked. Destinations added: ${rows.length} (already there: ${have.size}).`);
