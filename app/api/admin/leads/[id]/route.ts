import { requireAdmin } from '@/lib/server/adminAuth';
import { BOOKING_STATUSES, toClientBooking, type BookingRow } from '@/lib/server/bookings';
import { readJsonBody } from '@/lib/server/store';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

/** Updates a lead's status, notes or tier, and records who changed what. Admin login required. */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;
  const { admin } = auth;
  const db = supabaseAdmin()!;

  try {
    const leadId = decodeURIComponent((await params).id).trim().toUpperCase().slice(0, 20);
    const body = await readJsonBody(req, 50_000);

    if (body.status !== undefined && !(BOOKING_STATUSES as readonly string[]).includes(body.status as string)) {
      return Response.json({ success: false, error: `Invalid status. Allowed: ${BOOKING_STATUSES.join(', ')}` }, { status: 400 });
    }

    const { data: found, error: findError } = await db.from('bookings').select('*').eq('pnr', leadId).maybeSingle();
    if (findError) throw findError;
    if (!found) {
      return Response.json({ success: false, error: `Lead with ID ${leadId} not found.` }, { status: 404 });
    }
    const lead = found as BookingRow;

    const update: Partial<BookingRow> = {};
    const changes: Record<string, { from: unknown; to: unknown }> = {};
    const now = new Date().toISOString();

    if (body.status && body.status !== lead.status) {
      update.status = body.status as string;
      changes.status = { from: lead.status, to: body.status };
      if (body.status === 'quoted' && !lead.quote_sent_at) update.quote_sent_at = now;
      if (body.status === 'ticketed' && !lead.ticketed_at) update.ticketed_at = now;
    }
    if (body.notes !== undefined) {
      const notes = String(body.notes).slice(0, 5000);
      if (notes !== lead.notes) {
        update.notes = notes;
        changes.notes = { from: lead.notes, to: notes };
      }
    }
    if (body.tier && lead.flight) {
      const tier = String(body.tier).slice(0, 100);
      if (tier !== lead.flight.tier) {
        update.flight = { ...lead.flight, tier };
        changes.tier = { from: lead.flight.tier ?? null, to: tier };
      }
    }

    if (!Object.keys(update).length) {
      return Response.json({ success: true, message: 'Nothing to change', lead: toClientBooking(lead) });
    }

    const { data: saved, error: saveError } = await db.from('bookings').update(update).eq('id', lead.id).select().single();
    if (saveError) throw saveError;

    const { error: logError } = await db.from('booking_events').insert({
      booking_id: lead.id,
      admin_id: admin.user_id,
      admin_email: admin.email,
      action: changes.status ? 'status_changed' : 'updated',
      changes,
    });
    if (logError) console.error('Booking history write failed:', logError);

    return Response.json({ success: true, message: 'Lead updated successfully', lead: toClientBooking(saved as BookingRow) });
  } catch (err) {
    console.error('Lead update error:', err);
    return Response.json({ success: false, error: 'Failed to update lead' }, { status: 500 });
  }
}
