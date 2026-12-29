import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const origin = 'https://ivan-george710.github.io';
const routes = ['/', '/about/', '/contact/', '/leadership/', '/projects/',
  '/projects/medrag/', '/projects/cadence-pii-guard/', '/projects/pii-privacy-engine/', '/projects/promptshield/', '/projects/orvio/',
  '/projects/ai-interview-assistant/', '/projects/structural-health-monitoring/',
  '/ventures/arc/', '/ventures/carbonctrl/'];

for (const route of routes) {
  const html = await readFile(`out${route}index.html`, 'utf8');
  assert(html.includes(`<link rel="canonical" href="${origin}${route}"`), `${route} canonical`);
  assert(html.includes(`property="og:url" content="${origin}${route}"`), `${route} Open Graph URL`);
  assert(html.includes(`property="og:image" content="${origin}/opengraph-image.png"`), `${route} social image`);
  assert(html.includes('name="robots" content="index, follow"'), `${route} indexing enabled`);
  assert(!html.includes('127.0.0.1') && !html.includes('localhost'), `${route} no local origin`);
  assert(!html.includes('/_next/image?'), `${route} no server-dependent image endpoint`);
  for (const asset of html.matchAll(/(?:src|href)="(\/(?:_next|images|documents)\/[^"<>?]+)(?:\?[^"<>]*)?"/g)) {
    assert((await stat(`out${asset[1]}`)).isFile(), `${route} missing asset ${asset[1]}`);
  }
}
const robots = await readFile('out/robots.txt', 'utf8');
assert(robots.includes('Allow: /') && robots.includes(`${origin}/sitemap.xml`), 'Production robots');
const sitemap = await readFile('out/sitemap.xml', 'utf8');
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(locations.sort(), routes.filter(route => !route.includes('structural-health-monitoring') && !route.includes('pii-privacy-engine')).map(route => origin + route).sort(), 'All selected canonical routes in sitemap');
for (const file of ['documents/Ivan_George_Engineering.pdf', 'documents/Ivan_George_Operations.pdf', 'images/work/arc-reveal.mp4', 'images/work/arc-film.webp', 'images/work/arc-film.vtt']) {
  assert.deepEqual(await readFile('out/' + file), await readFile('public/' + file), file);
}
for (const name of ['portrait', 'hackclub', 'candid']) assert.deepEqual(await readFile(`out/images/${name}.webp`), await readFile(`public/images/${name}.webp`), `${name} photograph preserved`);
assert.deepEqual((await readFile('out/opengraph-image.png')).subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), 'PNG preview');
assert((await readFile('out/Ivan_George.vcf', 'utf8')).startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n'), 'Static contact file');
await stat('out/.nojekyll'); await stat('out/404.html');
// Windows segment files must also exist at the dotted URLs requested by Next.
for (const file of await readdir('out', { recursive: true, withFileTypes: true })) {
  if (!file.isFile() || !file.name.endsWith('.txt')) continue;
  const source = path.join(file.parentPath, file.name);
  const parts = path.relative('out', source).split(path.sep);
  const segmentStart = parts.findIndex(part => part.startsWith('__next.'));
  if (segmentStart < 0 || segmentStart === parts.length - 1) continue;
  const alias = path.join('out', ...parts.slice(0, segmentStart), parts.slice(segmentStart).join('.'));
  assert.deepEqual(await readFile(alias), await readFile(source), `Segment payload alias ${alias}`);
}
console.log(`PASS: ${routes.length} exported pages, canonical/OG/indexing metadata, sitemap, static assets, original photos/resume, PNG and vCard.`);
