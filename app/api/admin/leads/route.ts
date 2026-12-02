import { requireAdmin } from '@/lib/server/adminAuth';
import { toClientBooking, type BookingRow } from '@/lib/server/bookings';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

/** Bookings for the admin CRM (newest first), with KPI totals. Admin login required. */
export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const db = supabaseAdmin()!;

  const { data, error } = await db.from('bookings').select('*').order('created_at', { ascending: false }).limit(1000);
  if (error) {
    console.error('Leads load error:', error);
    return Response.json({ success: false, error: 'Could not load leads.' }, { status: 500 });
  }
  const bookings = (data as BookingRow[]).map(toClientBooking);

  let totalRevenue = 0;
  let totalSavings = 0;
  let pendingCount = 0;
  let ticketedCount = 0;
  let sedanScheduledCount = 0;

  bookings.forEach(b => {
    totalRevenue += Number(b.flight?.totalWholesale || b.flight?.pricePerPax || 0);
    totalSavings += Number(b.flight?.totalSavings || 0);
    if (b.status === 'new' || b.status === 'quoted') pendingCount++;
    if (b.status === 'ticketed' || b.status === 'sedan_dispatched') ticketedCount++;
    if (b.sedanTransfer?.required) sedanScheduledCount++;
  });

  return Response.json(
    {
      success: true,
      stats: {
        totalLeads: bookings.length,
        totalRevenue,
        totalSavingsGiven: totalSavings,
        pendingQuotes: pendingCount,
        ticketedBookings: ticketedCount,
        sedanTransfers: sedanScheduledCount,
      },
      leads: bookings,
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
