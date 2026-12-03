import crypto from 'crypto';
import { supabaseAdmin } from '@/lib/supabase';

/**
 * Admin login for /api/admin/*.
 * Each person signs in with their own Supabase Auth email and password, and must also be listed
 * (and active) in the admin_users table. A successful login returns an 8-hour signed token:
 *   <expiresAt>.<userId>.<signature>
 * Every admin request re-checks admin_users, so removing or deactivating someone takes effect at once.
 * The token is signed with ADMIN_TOKEN_SECRET, or a key derived from SUPABASE_SECRET_KEY.
 */
const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours
const LOGIN_MAX_FAILURES = 5;
const LOGIN_MAX_FAILURES_PER_EMAIL = 10; // stops guessing one account's password from many IPs
const LOGIN_LOCKOUT_MS = 15 * 60 * 1000;

export type AdminUser = { user_id: string; email: string; full_name: string | null; role: 'owner' | 'staff' };

function tokenSecret(): string {
  if (process.env.ADMIN_TOKEN_SECRET) return process.env.ADMIN_TOKEN_SECRET;
  return crypto.createHash('sha256').update('smart-voyage-admin:' + (process.env.SUPABASE_SECRET_KEY || '')).digest('hex');
}

export function safeEqual(a: string, b: string): boolean {
  // Hash both sides so lengths match, then compare in constant time
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function sign(expiresAt: number, userId: string): string {
  return crypto.createHmac('sha256', tokenSecret()).update(`${expiresAt}.${userId}`).digest('hex');
}

export function issueToken(userId: string): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  return { token: `${expiresAt}.${userId}.${sign(expiresAt, userId)}`, expiresAt };
}

/** Returns the user id inside a valid, unexpired token, otherwise null. */
function verifyToken(token: string): string | null {
  const [expStr, userId, sig] = (token || '').split('.');
  const expiresAt = Number(expStr);
  if (!expiresAt || !userId || !sig || Date.now() > expiresAt) return null;
  return safeEqual(sign(expiresAt, userId), sig) ? userId : null;
}

/** Looks up an active admin by Supabase Auth user id. */
export async function findActiveAdmin(userId: string): Promise<AdminUser | null> {
  const db = supabaseAdmin();
  if (!db) return null;
  const { data, error } = await db
    .from('admin_users')
    .select('user_id, email, full_name, role')
    .eq('user_id', userId)
    .eq('active', true)
    .maybeSingle();
  // A database problem is not the same as "not an admin": callers answer 503 so staff aren't logged out
  if (error) throw new Error('Admin lookup failed: ' + error.message);
  return (data as AdminUser) || null;
}

export function clientIp(req: Request): string {
  return req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
}

// Failed logins are stored in Supabase (admin_login_failures), not in memory: Cloudflare runs many
// copies of the Worker, and an in-memory counter would reset with every copy.
const sinceLockoutWindow = () => new Date(Date.now() - LOGIN_LOCKOUT_MS).toISOString();

/** True when this IP, or this email from any IP, has too many recent failed logins. */
export async function isLockedOut(ip: string, email: string): Promise<boolean> {
  const db = supabaseAdmin();
  if (!db) return false;
  const since = sinceLockoutWindow();
  const count = async (column: 'ip' | 'email', value: string) => {
    const { count: n, error } = await db
      .from('admin_login_failures')
      .select('id', { count: 'exact', head: true })
      .eq(column, value)
      .gte('created_at', since);
    if (error) throw error; // fail closed: no login while the counter cannot be read
    return n || 0;
  };
  if ((await count('ip', ip)) >= LOGIN_MAX_FAILURES) return true;
  return !!email && (await count('email', email)) >= LOGIN_MAX_FAILURES_PER_EMAIL;
}

export async function recordLoginFailure(ip: string, email: string): Promise<void> {
  const db = supabaseAdmin();
  if (!db) return;
  const { error } = await db.from('admin_login_failures').insert({ ip, email: email || null });
  if (error) console.error('Could not record failed login:', error);
  // Housekeeping: drop entries older than a day
  await db.from('admin_login_failures').delete().lt('created_at', new Date(Date.now() - 864e5).toISOString());
}

export async function clearLoginFailures(ip: string, email: string): Promise<void> {
  const db = supabaseAdmin();
  if (!db) return;
  await db.from('admin_login_failures').delete().eq('ip', ip);
  if (email) await db.from('admin_login_failures').delete().eq('email', email);
}

export const dbMissing = () =>
  Response.json({ success: false, error: 'Database is not configured on this server. Set SUPABASE_SECRET_KEY.' }, { status: 503 });

/**
 * Checks the request's admin token. Returns the signed-in admin, or an error response to send back.
 */
export async function requireAdmin(req: Request): Promise<{ admin: AdminUser } | { denied: Response }> {
  if (!process.env.SUPABASE_SECRET_KEY) return { denied: dbMissing() };
  const header = req.headers.get('authorization') || '';
  const userId = verifyToken(header.startsWith('Bearer ') ? header.slice(7).trim() : '');
  let admin: AdminUser | null = null;
  try {
    admin = userId ? await findActiveAdmin(userId) : null;
  } catch (err) {
    console.error(err);
    return { denied: Response.json({ success: false, error: 'Could not reach the database. Please try again in a moment.' }, { status: 503 }) };
  }
  if (!admin) {
    return { denied: Response.json({ success: false, error: 'Unauthorized. Please log in.' }, { status: 401 }) };
  }
  return { admin };
}
