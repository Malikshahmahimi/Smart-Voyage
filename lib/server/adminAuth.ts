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
const LOGIN_LOCKOUT_MS = 15 * 60 * 1000;
const loginFailures = new Map<string, { count: number; firstAt: number }>();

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
  const { data } = await db
    .from('admin_users')
    .select('user_id, email, full_name, role')
    .eq('user_id', userId)
    .eq('active', true)
    .maybeSingle();
  return (data as AdminUser) || null;
}

export function clientIp(req: Request): string {
  return req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
}

export function isLockedOut(ip: string): boolean {
  const entry = loginFailures.get(ip);
  if (!entry) return false;
  if (Date.now() - entry.firstAt > LOGIN_LOCKOUT_MS) {
    loginFailures.delete(ip);
    return false;
  }
  return entry.count >= LOGIN_MAX_FAILURES;
}

export function recordLoginFailure(ip: string): void {
  const entry = loginFailures.get(ip);
  if (!entry || Date.now() - entry.firstAt > LOGIN_LOCKOUT_MS) {
    loginFailures.set(ip, { count: 1, firstAt: Date.now() });
  } else {
    entry.count++;
  }
}

export function clearLoginFailures(ip: string): void {
  loginFailures.delete(ip);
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
  const admin = userId ? await findActiveAdmin(userId) : null;
  if (!admin) {
    return { denied: Response.json({ success: false, error: 'Unauthorized. Please log in.' }, { status: 401 }) };
  }
  return { admin };
}
