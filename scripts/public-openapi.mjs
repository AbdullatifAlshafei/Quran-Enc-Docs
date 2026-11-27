// Writes public/openapi.json: QuranEnc's own OpenAPI document, for the
// OpenAPI page's try-it client.
//
//   node scripts/public-openapi.mjs [https://quranenc.com/openapi.json]
//
// QuranEnc publishes the spec itself, so unlike the HadeethEnc docs nothing
// here is written by hand: `npm run build` fetches the live document first,
// and the file is not committed. One change: POST /translations/note is left
// out of the copy. It sends a note to the translation's human reviewers, so a
// "Send" button on a docs page is the wrong place for it; the Notes page
// documents it instead.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = process.argv[2] || 'https://quranenc.com/openapi.json';
const out = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'openapi.json');

// A named User-Agent, so QuranEnc's logs can tell these builds apart.
const res = await fetch(source, { headers: { 'User-Agent': 'quranenc-api-docs/1.0' } });
if (!res.ok) throw new Error(`${source} answered ${res.status}`);
const spec = await res.json();

const paths = {};
for (const [path, ops] of Object.entries(spec.paths)) {
  const kept = Object.fromEntries(Object.entries(ops).filter(([method]) => method !== 'post'));
  if (Object.keys(kept).length) paths[path] = kept;
}
spec.paths = paths;

// Drop tags and schemas that only the note endpoint used.
const used = new Set(Object.values(paths).flatMap((ops) => Object.values(ops).flatMap((op) => op.tags || [])));
if (spec.tags) spec.tags = spec.tags.filter((tag) => used.has(tag.name));
delete spec.components?.schemas?.NoteRequest;

await mkdir(dirname(out), { recursive: true });
await writeFile(out, JSON.stringify(spec, null, 2) + '\n', 'utf8');
console.log(`${Object.keys(paths).length} paths -> ${out}`);
