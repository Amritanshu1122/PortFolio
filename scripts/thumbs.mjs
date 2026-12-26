// Saves a local image of every certificate (first page for PDFs). Run: npm run thumbs
import { readFile, writeFile, mkdir } from 'node:fs/promises';
const config = await readFile('src/config.ts', 'utf8');
const list = config.slice(config.indexOf('export const certificates'));
const ids = [...list.matchAll(/'([A-Za-z0-9_-]{25,})'/g)].map(m => m[1]);
await mkdir('public/certificates', { recursive: true });
let failed = 0;
for (const id of ids) {
  const res = await fetch(`https://drive.google.com/thumbnail?id=${id}&sz=w1600`);
  if (res.ok && res.headers.get('content-type')?.startsWith('image/')) {
    await writeFile(`public/certificates/${id}.jpg`, Buffer.from(await res.arrayBuffer()));
    console.log('saved', id);
  } else { failed++; console.log('FAILED', id, res.status); }
}
console.log(`${ids.length - failed} of ${ids.length} saved`);
