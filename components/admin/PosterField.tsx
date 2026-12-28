'use client';

import { useRef, useState } from 'react';
import { toast, uploadImage } from './adminUi';
import type { OfferPosterContent } from '@/lib/offers';

// Poster picker for the monthly offer: drop or choose a JPG / PNG / WebP, or paste a link.

const MAX_SIDE = 2400;
const MAX_SOURCE = 25 * 1024 * 1024;

/** Makes big posters lighter so the page stays fast on phones. Small files are uploaded untouched. */
async function lighten(file: File): Promise<File> {
  if (file.size <= 1024 * 1024) return file;
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * k);
    canvas.height = Math.round(bmp.height * k);
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#fff'; // see-through PNG areas become white
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    bmp.close();
    const blob = await new Promise<Blob | null>(done => canvas.toBlob(done, 'image/jpeg', 0.9));
    return blob && blob.size < file.size ? new File([blob], 'poster.jpg', { type: 'image/jpeg' }) : file;
  } catch {
    return file; // the server decides whether it is a usable image
  }
}

export default function PosterField({ value, onChange, onBusy }: {
  value: OfferPosterContent;
  onChange: (patch: Partial<OfferPosterContent>) => void;
  onBusy: (busy: boolean) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);

  async function upload(file: File | undefined) {
    if (!file || busy) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return toast('Please choose a JPG, PNG or WebP picture.', 'error');
    if (file.size > MAX_SOURCE) return toast('This picture is larger than 25 MB. Please use a smaller one.', 'error');
    setBusy(true);
    onBusy(true);
    try {
      const url = await uploadImage(await lighten(file), 'offers');
      onChange({ image: url, width: 0, height: 0 });
      toast('Poster uploaded. Press "Save offer" to keep it.');
    } catch (err) {
      toast((err as Error).message, 'error');
    } finally {
      setBusy(false);
      onBusy(false);
      if (input.current) input.current.value = '';
    }
  }

  return (
    <div className="poster-field">
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={e => upload(e.target.files?.[0])} />
      <button
        type="button"
        className={over ? 'poster-drop over' : 'poster-drop'}
        disabled={busy}
        onClick={() => input.current?.click()}
        onDragOver={e => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={e => { e.preventDefault(); setOver(false); upload(e.dataTransfer.files[0]); }}
      >
        {value.image && (
          <img
            src={value.image}
            alt="Chosen poster"
            onLoad={e => {
              // The real size decides the layout (tall or wide) and stops the page jumping while it loads
              const { naturalWidth: width, naturalHeight: height } = e.currentTarget;
              if (width !== value.width || height !== value.height) onChange({ width, height });
            }}
          />
        )}
        <span className="poster-drop-text">
          <strong>{busy ? 'Uploading…' : value.image ? 'Change poster' : 'Upload poster'}</strong>
          <span>{busy ? 'Please wait' : 'Click to choose, or drop a JPG, PNG or WebP here'}</span>
        </span>
      </button>
      <div className="form-group">
        <label className="form-label" htmlFor="poster-link">Or paste an image link</label>
        <input id="poster-link" type="text" className="form-input" placeholder="https://…" value={value.image} onChange={e => onChange({ image: e.target.value.trim(), width: 0, height: 0 })} />
      </div>
      {value.image && !busy && (
        <button type="button" className="btn btn-outline btn-sm" onClick={() => onChange({ image: '', width: 0, height: 0 })}>Remove poster</button>
      )}
    </div>
  );
}
