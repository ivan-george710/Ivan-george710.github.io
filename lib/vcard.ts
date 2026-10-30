export const CONTACT_FILE_NAME = 'Ivan_George.vcf';

export interface ContactDetails {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  phone: string;
  email: string;
  github: string;
  linkedin: string;
}

/** vCard 3.0 TEXT escaping (RFC 2426), including structured-name components. */
export function escapeVCardText(value: string): string {
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value)) {
    throw new Error('Contact text contains an unsupported control character.');
  }
  return value.replace(/\\/g, '\\\\').replace(/\r\n|\r|\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
}

/** Fold at 75 UTF-8 octets, never inside a code point. Continuations include one space. */
export function foldVCardLine(line: string): string {
  const encoder = new TextEncoder();
  const lines: string[] = [];
  let current = '';
  let octets = 0;
  for (const character of line) {
    const length = encoder.encode(character).length;
    if (octets + length > 75) {
      lines.push(current);
      current = ' ';
      octets = 1;
    }
    current += character;
    octets += length;
  }
  lines.push(current);
  return lines.join('\r\n');
}

function website(value: string): string {
  if (/[\r\n]/.test(value)) throw new Error('Contact URLs cannot contain line breaks.');
  const url = new URL(value);
  if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Contact URLs must use HTTP(S).');
  return url.href;
}

export function serializeVCard(contact: ContactDetails): string {
  if (!/^\+?\d+$/.test(contact.phone)) throw new Error('Use a canonical phone number.');
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeVCardText(contact.lastName)};${escapeVCardText(contact.firstName)};;;`,
    `FN:${escapeVCardText(contact.name)}`,
    `TITLE:${escapeVCardText(contact.title)}`,
    `TEL;TYPE=CELL:${contact.phone}`,
    `EMAIL;TYPE=INTERNET:${escapeVCardText(contact.email)}`,
    `item1.URL:${website(contact.github)}`,
    'item1.X-ABLabel:GitHub',
    `item2.URL:${website(contact.linkedin)}`,
    'item2.X-ABLabel:LinkedIn',
    'END:VCARD',
  ];
  return lines.map(foldVCardLine).join('\r\n') + '\r\n';
}
