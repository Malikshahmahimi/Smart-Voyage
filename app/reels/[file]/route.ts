import { getCloudflareContext } from '@opennextjs/cloudflare';
import VIDEO_SIZES from '@/lib/server/videoSizes.json';

// Serves the Instagram videos (stored in public/videos) with support for partial ("Range") requests.
// iPhones and Safari only play a video when the server can send it in pieces; Cloudflare's static
// file serving answers every request with the whole file, so the videos go through this route.

const NAME = /^[A-Za-z0-9_-]{5,40}\.mp4$/;

type AssetsBinding = { fetch: (input: Request | URL | string, init?: RequestInit) => Promise<Response> };

async function assetsBinding(): Promise<AssetsBinding | null> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    return (env as unknown as { ASSETS?: AssetsBinding }).ASSETS ?? null;
  } catch {
    return null; // not running on Cloudflare
  }
}

/** The video file: from Cloudflare's file storage, or (local development) from the dev server. */
async function loadVideo(req: Request, file: string): Promise<Response> {
  const url = new URL(`/videos/${file}`, req.url);
  const assets = await assetsBinding();
  if (assets) {
    const res = await assets.fetch(url);
    if (res.ok) return res;
  }
  return fetch(url);
}

/** Passes through only bytes [start, end] of a stream. */
function sliceStream(body: ReadableStream<Uint8Array>, start: number, end: number) {
  let pos = 0;
  return body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, ctl) {
        const from = pos;
        pos += chunk.byteLength;
        if (pos <= start) return;
        if (from > end) { ctl.terminate(); return; }
        ctl.enqueue(chunk.subarray(Math.max(0, start - from), Math.min(chunk.byteLength, end - from + 1)));
        if (pos > end) ctl.terminate();
      },
    }),
  );
}

function parseRange(header: string | null, size: number): { start: number; end: number } | 'invalid' | null {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header || '');
  if (!m || (m[1] === '' && m[2] === '')) return null;
  let start: number, end: number;
  if (m[1] === '') {
    start = Math.max(0, size - Number(m[2])); // "bytes=-N": the last N bytes
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  return start >= size || start > end ? 'invalid' : { start, end };
}

export async function GET(req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!NAME.test(file)) return new Response('Not found', { status: 404 });

  const res = await loadVideo(req, file);
  if (!res.ok || !res.body) return new Response('Not found', { status: 404 });

  const headers = new Headers({
    'Content-Type': 'video/mp4',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=86400',
  });

  // File size: recorded at build time (scripts/video-sizes.mjs), else from the response, else by reading the file
  let size = (VIDEO_SIZES as Record<string, number>)[file] || Number(res.headers.get('content-length')) || 0;
  let whole: ArrayBuffer | null = null;
  if (!size) {
    whole = await res.arrayBuffer();
    size = whole.byteLength;
  }

  const range = parseRange(req.headers.get('range'), size);
  if (range === 'invalid') {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  }
  if (!range) {
    headers.set('Content-Length', String(size));
    return new Response(whole ?? res.body, { status: 200, headers });
  }

  const { start, end } = range;
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  const body = whole ? whole.slice(start, end + 1) : sliceStream(res.body, start, end);
  return new Response(body, { status: 206, headers });
}
