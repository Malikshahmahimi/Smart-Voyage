// Loads the starting flight deals (supabase/seed/deals.json) into Supabase.
// Only adds what is missing: deals already there (matched by kind + slug) are left as staff edited them.
// Usage: node scripts/seed-deals.mjs   (reads SUPABASE_SECRET_KEY from .env.local)
import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const DEALS = JSON.parse(fs.readFileSync(new URL('../supabase/seed/deals.json', import.meta.url), 'utf8'));
const env = Object.fromEntries(
  fs.readFileSync(new URL('../.env.local', import.meta.url), 'utf8').replace(/^﻿/, '')
    .split(/\r?\n/).filter(l => /^\w+=/.test(l)).map(l => [l.split('=')[0], l.slice(l.indexOf('=') + 1).trim()]),
);
const url = env.NEXT_PUBLIC_SUPABASE_URL || 'https://ejutlevlimlluxxqwwxw.supabase.co';
if (!env.SUPABASE_SECRET_KEY) throw new Error('SUPABASE_SECRET_KEY is missing from .env.local');
const db = createClient(url, env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });

const { data: existing, error: listError } = await db.from('deals').select('kind,slug');
if (listError) throw listError;
const have = new Set(existing.map(d => `${d.kind}/${d.slug}`));

const perKind = {};
const rows = DEALS.map(d => {
  perKind[d.kind] = (perKind[d.kind] || 0) + 10;
  return { ...d, sort: perKind[d.kind], active: true, updated_by: 'initial import' };
}).filter(d => !have.has(`${d.kind}/${d.slug}`));

if (rows.length) {
  const { error } = await db.from('deals').insert(rows);
  if (error) throw error;
}
console.log(`Deals added: ${rows.length} (already there: ${have.size}).`);
