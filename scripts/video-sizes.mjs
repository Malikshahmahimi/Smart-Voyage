// Records the size of every video in public/videos (lib/server/videoSizes.json).
// The /reels route needs the size to stream partial ("Range") responses without reading the whole file.
// Runs automatically before every build (npm "prebuild").
import { readdirSync, statSync, writeFileSync } from 'node:fs';

const dir = new URL('../public/videos/', import.meta.url);
const sizes = {};
for (const name of readdirSync(dir).sort()) {
  if (name.endsWith('.mp4')) sizes[name] = statSync(new URL(name, dir)).size;
}
writeFileSync(new URL('../lib/server/videoSizes.json', import.meta.url), JSON.stringify(sizes, null, 2) + '\n');
console.log(`video sizes: ${Object.keys(sizes).length} files`);
