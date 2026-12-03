import { clearLoginFailures, clientIp, dbMissing, findActiveAdmin, isLockedOut, issueToken, recordLoginFailure } from '@/lib/server/adminAuth';
import { readJsonBody } from '@/lib/server/store';
import { supabasePublicServer } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const WRONG = 'Incorrect email or password.';

/**
 * Admin login: checks the email and password with Supabase Auth, then that the person is an active
 * admin, and returns an 8-hour token. 5 wrong tries from one IP (or 10 for one email) lock it for 15 minutes.
 */
export async function POST(req: Request) {
  if (!process.env.SUPABASE_SECRET_KEY) return dbMissing();
  const ip = clientIp(req);

  let body: Record<string, unknown> = {};
  try { body = await readJsonBody(req, 10_000); } catch { /* treated as empty */ }
  const email = String(body.email || '').trim().toLowerCase().slice(0, 254);
  const password = String(body.password || '').slice(0, 200);

  try {
    if (await isLockedOut(ip, email)) {
      return Response.json({ success: false, error: 'Too many failed attempts. Try again in 15 minutes.' }, { status: 429 });
    }
  } catch (err) {
    console.error('Login lockout check failed:', err);
    return Response.json({ success: false, error: 'Login is temporarily unavailable. Please try again shortly.' }, { status: 503 });
  }

  const fail = async () => {
    await recordLoginFailure(ip, email);
    return Response.json({ success: false, error: WRONG }, { status: 401 });
  };
  if (!email || !password) return fail();

  const auth = supabasePublicServer().auth;
  const { data, error } = await auth.signInWithPassword({ email, password });
  if (error || !data.user) return fail();
  // Our own token is used from here on; end the Supabase session that the check created.
  await auth.signOut().catch(() => {});

  let admin;
  try {
    admin = await findActiveAdmin(data.user.id);
  } catch (err) {
    console.error(err);
    return Response.json({ success: false, error: 'Could not reach the database. Please try again in a moment.' }, { status: 503 });
  }
  if (!admin) return fail();

  await clearLoginFailures(ip, email);
  return Response.json({
    success: true,
    ...issueToken(admin.user_id),
    admin: { email: admin.email, name: admin.full_name, role: admin.role },
  });
}
