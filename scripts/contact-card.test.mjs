import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';

async function readTypeScript(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
}

const { person } = await readTypeScript('../data/portfolio.ts');
const { CONTACT_FILE_NAME, escapeVCardText, foldVCardLine, serializeVCard } = await readTypeScript('../lib/vcard.ts');
const unfold = card => card.replace(/\r\n[ \t]/g, '');

test('contact fields and labeled website URLs are generated from the central person data', () => {
  const card = unfold(serializeVCard(person));
  assert.equal(CONTACT_FILE_NAME, 'Ivan_George.vcf');
  assert(card.startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n'));
  assert(card.endsWith('END:VCARD\r\n'));
  const lines = card.split('\r\n');
  for (const expected of [
    'FN:Ivan George', 'N:George;Ivan;;;', 'TITLE:Founder / Engineer / Builder',
    'TEL;TYPE=CELL:+917907129175', 'EMAIL;TYPE=INTERNET:georgeivan554@gmail.com',
    `item1.URL:${person.github}`, 'item1.X-ABLabel:GitHub',
    `item2.URL:${person.linkedin}`, 'item2.X-ABLabel:LinkedIn',
  ]) assert(lines.includes(expected), expected);
  assert(!lines.some(line => line.startsWith('ORG:')), 'No invented company affiliation');
  assert.equal(lines.filter(line => /(?:^|\.)URL:/.test(line)).length, 2);
});

test('TEXT escaping prevents delimiters and embedded newlines from becoming fields', () => {
  assert.equal(escapeVCardText('George, Ivan; R&D\\AI\r\nBuilder\nFounder'), 'George\\, Ivan\\; R&D\\\\AI\\nBuilder\\nFounder');
  const contact = { ...person, firstName: 'Ivan;Test', lastName: 'George,Test', title: 'Builder\r\nORG:Unwanted' };
  const lines = unfold(serializeVCard(contact)).split('\r\n');
  assert(lines.includes('N:George\\,Test;Ivan\\;Test;;;'));
  assert(lines.includes('TITLE:Builder\\nORG:Unwanted'));
  assert(!lines.includes('ORG:Unwanted'));
  assert.throws(() => escapeVCardText('Invalid\u0000text'));
});

test('folding is lossless at 75 UTF-8 octets, including multibyte names and emoji', () => {
  const line = 'FN:' + 'É雷🙂'.repeat(40);
  const folded = foldVCardLine(line);
  assert.equal(unfold(folded), line);
  assert(!folded.includes('\ufffd'));
  for (const physicalLine of folded.split('\r\n')) assert(Buffer.byteLength(physicalLine, 'utf8') <= 75);
  assert.equal(foldVCardLine('x'.repeat(75)), 'x'.repeat(75));
  assert.equal(foldVCardLine('x'.repeat(76)), 'x'.repeat(75) + '\r\n x');
});

test('all records use CRLF and unsafe URI/phone inputs are rejected', () => {
  const result = serializeVCard(person);
  assert(!/(?<!\r)\n|\r(?!\n)/.test(result));
  assert.throws(() => serializeVCard({ ...person, github: 'https://example.com\r\nFN:Injected' }));
  assert.throws(() => serializeVCard({ ...person, linkedin: 'javascript:alert(1)' }));
  assert.throws(() => serializeVCard({ ...person, phone: '+91;ORG:Injected' }));
});

test('download transport serves the exact generated card, MIME and attachment filename', { skip: !process.env.CONTACT_TEST_BASE }, async () => {
  const response = await fetch(new URL(`/${CONTACT_FILE_NAME}`, process.env.CONTACT_TEST_BASE));
  assert.equal(response.status, 200);
  if (process.env.CONTACT_STATIC_HOST === '1') {
    // Static hosts own response headers; the same-origin download attribute supplies the filename.
    assert.match(response.headers.get('content-type') || '', /^(text\/(?:vcard|x-vcard|plain)|application\/octet-stream)(?:;|$)/);
  } else {
    assert.equal(response.headers.get('content-type'), 'text/vcard; charset=utf-8');
    assert.equal(response.headers.get('content-disposition'), 'attachment; filename="Ivan_George.vcf"');
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  }
  assert.equal(await response.text(), serializeVCard(person));
});
