import assert from 'node:assert/strict';
import { readFile, mkdir, writeFile } from 'node:fs/promises';

const base = process.argv[2] || 'http://127.0.0.1:3005';
const routes = [
  ['/', 'Ivan George'], ['/about', 'Curiosity.'], ['/projects', 'MedRAG'],
  ['/leadership', 'ARC'], ['/contact', 'Good things start'],
  ['/ventures/arc', 'ARC'], ['/ventures/carbonctrl', 'CarbonCTRL'],
  ['/projects/medrag', 'MedRAG'], ['/projects/cadence-pii-guard', 'Cadence PII Guard'],
  ['/projects/pii-privacy-engine', 'PII Privacy Engine'],
  ['/projects/promptshield', 'PromptShield'], ['/projects/orvio', 'Orvio'],
  ['/projects/ai-interview-assistant', 'AI Interview Assistant'],
  ['/projects/structural-health-monitoring', 'Structural Health Monitoring'],
];
const results = [];
const pages = new Map();
for (const [route, expected] of routes) {
  const response = await fetch(new URL(route, base));
  assert.equal(response.status, 200, route);
  const html = await response.text();
  assert(html.includes(expected), `${route} content`);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${route} needs exactly one h1`);
  assert(html.includes('Skip to content'), `${route} skip navigation`);
  assert(html.includes('application/ld+json'), `${route} structured metadata`);
  assert(!html.includes('lorem ipsum'), `${route} no placeholder copy`);
  assert(!html.includes('NEXT_HTTP_ERROR_FALLBACK;500'), `${route} no server error`);
  for (const image of html.matchAll(/<img\b[^>]*>/g)) {
    assert(/\balt="[^"]*"/.test(image[0]), `${route} image alternative text`);
  }
  for (const reference of html.matchAll(/aria-(?:controls|labelledby)="([^"]+)"/g)) {
    for (const id of reference[1].split(' ')) assert(html.includes(`id="${id}"`), `${route} missing ARIA target ${id}`);
  }
  pages.set(route, html);
  results.push({ route, status: response.status, bytes: Buffer.byteLength(html), h1: 1 });
}
const selection = ['medrag', 'cadence-pii-guard', 'promptshield', 'orvio', 'ai-interview-assistant'];
for (const route of ['/', '/projects']) {
  const rows = [...pages.get(route).matchAll(/<a\b[^>]*>/g)]
    .map(match => match[0])
    .filter(tag => /class="[^"]*\bproject-row\b/.test(tag));
  assert.deepEqual(rows.map(tag => tag.match(/href="\/projects\/([^"/]+)\/?"/)?.[1]), route === '/' ? selection.slice(0, 3) : selection, `${route} selected work order`);
  if (route === '/') continue;
  const filterGroup = pages.get(route).split('aria-label="Filter projects"')[1].split('</div>')[0];
  const filterLabels = [...filterGroup.matchAll(/<button\b[^>]*aria-pressed="(?:true|false)"[^>]*>([\s\S]*?)<\/button>/g)]
    .map(match => match[1].replace(/<[^>]+>/g, '').replaceAll('&amp;', '&'));
  assert.deepEqual(filterLabels, ['All work05', 'AI & security04', 'Applications01'], `${route} filter counts`);
  for (const row of rows) assert(row.includes('data-transition'), `${route} project transition hook`);
  const index = pages.get(route).split('class="project-list"')[1]?.split('</section>')[0];
  assert(index && !index.includes('structural-health-monitoring'), `${route} archived work excluded`);
}
for (const [index, slug] of selection.entries()) {
  const next = selection[(index + 1) % selection.length];
  const nextPanel = pages.get(`/projects/${slug}`).split('class="shell next-work"')[1]?.split('</div>')[0];
  assert(new RegExp(`href="/projects/${next}/?"`).test(nextPanel || ''), `${slug} next selected project`);
}
assert(!pages.get('/projects/pii-privacy-engine').includes('class="shell architecture-section"'), 'Do not invent an Optiv implementation diagram');
for (const route of ['/', '/leadership', '/ventures/arc']) {
  const html = pages.get(route);
  assert(html.includes('arc-reveal.mp4') && html.includes('arc-film.webp'), route);
  assert(html.includes('arc-film.vtt') && html.includes('preload="none"'), route);
}
const allLinks = new Set();
for (const [route, html] of pages) {
  for (const match of html.matchAll(/href="([^"<>]+)"/g)) {
    const href = match[1].replaceAll('&amp;', '&');
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const url = new URL(href, new URL(route, base));
    if (url.pathname.startsWith('/_next/')) continue;
    const pagePath = url.pathname.replace(/\/$/, '') || '/';
    if (url.hash && pages.has(pagePath)) {
      const target = decodeURIComponent(url.hash.slice(1));
      assert(pages.get(pagePath).includes(`id="${target}"`), `Missing anchor: ${route} → ${href}`);
    }
    allLinks.add(url.pathname);
  }
}
for (const path of allLinks) {
  assert.equal((await fetch(new URL(path, base))).status, 200, `Broken internal link: ${path}`);
}
for (const path of ['/robots.txt', '/sitemap.xml', '/opengraph-image.png', '/icon.svg', '/images/portrait.webp', '/images/hackclub.webp', '/images/candid.webp']) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  const body = await response.arrayBuffer();
  assert(body.byteLength > 0, `${path} empty`);
}
assert(!pages.get('/').includes('/_next/image?'), 'Static images must not depend on a Next.js server');
const assets = new Set([...pages.values()].flatMap(html => [...html.matchAll(/(?:src|href)="(\/_next\/[^"<>]+)"/g)].map(match => match[1].replaceAll('&amp;', '&'))));
for (const asset of assets) {
  const response = await fetch(new URL(asset, base));
  assert.equal(response.status, 200, asset);
  assert(!response.headers.get('content-type')?.includes('text/html'), `${asset} must not return an HTML fallback`);
}
const vcard = await fetch(new URL('/Ivan_George.vcf', base));
assert.equal(vcard.status, 200, 'Contact file');
assert((await vcard.text()).startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n'), 'vCard 3.0 download');
assert(pages.get('/').includes('download="Ivan_George.vcf"'), 'Contact download filename');
for (const filename of ['Ivan_George_Engineering.pdf', 'Ivan_George_Operations.pdf']) {
  const downloaded = Buffer.from(await (await fetch(new URL('/documents/' + filename, base))).arrayBuffer());
  assert.deepEqual(downloaded, await readFile('public/documents/' + filename), filename);
}
assert.equal((await fetch(new URL('/projects/does-not-exist', base))).status, 404, 'Unknown project');
assert.equal((await fetch(new URL('/does-not-exist', base))).status, 404, 'Unknown page');
const report = { checkedAt: new Date().toISOString(), base, pages: results, internalLinks: allLinks.size, assets: 'passed', staticImageDelivery: 'passed', vcard: 'passed', resumeIntegrity: 'passed', notFoundRoutes: 'passed', browserVisualQA: 'See V2_VISUAL_REVIEW.md and DEPLOYMENT.md for browser test scope; this script performs HTTP checks only.' };
await mkdir('qa', { recursive: true });
await writeFile('qa/smoke-results.json', JSON.stringify(report, null, 2));
console.log(`PASS: ${routes.length} pages, ${allLinks.size} internal destinations, ${assets.size} scripts/styles/fonts, static images, vCard, exact resume download, and two 404 routes.`);
