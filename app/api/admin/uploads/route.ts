import { requireAdmin } from '@/lib/server/adminAuth';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const MAX_BYTES = 5 * 1024 * 1024;
const BUCKET = 'site-images';
const FOLDERS = ['destinations', 'offers'];

/** Recognises JPEG / PNG / WebP from the first bytes, so a renamed file cannot pass as an image. */
function imageType(b: Uint8Array): { ext: string; mime: string } | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: 'jpg', mime: 'image/jpeg' };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: 'png', mime: 'image/png' };
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) {
    return { ext: 'webp', mime: 'image/webp' };
  }
  return null;
}

/** Uploads a photo (form field "file", optional "folder") to Supabase Storage and returns its public address. */
export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if ('denied' in auth) return auth.denied;

  const length = Number(req.headers.get('content-length') || 0);
  if (length > MAX_BYTES + 100_000) return Response.json({ success: false, error: 'The photo is larger than 5 MB.' }, { status: 413 });

  let file: File | null = null;
  let folder = FOLDERS[0];
  try {
    const form = await req.formData();
    const f = form.get('file');
    file = f instanceof File ? f : null;
    folder = FOLDERS.find(x => x === form.get('folder')) || folder;
  } catch { /* handled below */ }
  if (!file) return Response.json({ success: false, error: 'Choose a photo to upload.' }, { status: 400 });
  if (file.size > MAX_BYTES) return Response.json({ success: false, error: 'The photo is larger than 5 MB.' }, { status: 413 });

  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = imageType(bytes);
  if (!type) return Response.json({ success: false, error: 'Only JPG, PNG or WebP photos can be uploaded.' }, { status: 400 });

  const path = `${folder}/${new Date().toISOString().slice(0, 10)}-${crypto.randomUUID()}.${type.ext}`;
  const storage = supabaseAdmin()!.storage.from(BUCKET);
  const { error } = await storage.upload(path, bytes, { contentType: type.mime, cacheControl: '31536000', upsert: false });
  if (error) {
    console.error('Upload error:', error);
    return Response.json({ success: false, error: 'Could not upload the photo.' }, { status: 500 });
  }
  return Response.json({ success: true, url: storage.getPublicUrl(path).data.publicUrl }, { status: 201 });
}
