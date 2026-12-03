// Small request helpers shared by the API routes.

/** Reads a JSON body; returns {} for an empty or invalid body (same as the old server). */
export async function readJsonBody(req: Request, limit = 2e6): Promise<Record<string, unknown>> {
  const text = await req.text();
  if (text.length > limit) throw new Error('Payload too large');
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    return {};
  }
}
