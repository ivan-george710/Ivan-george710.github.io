import { person } from '@/data/portfolio';
import { CONTACT_FILE_NAME, serializeVCard } from '@/lib/vcard';

// Prerender the contact at build time: no authentication, external API, or runtime service.
export const dynamic = 'force-static';

export function GET() {
  return new Response(serializeVCard(person), {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': `attachment; filename="${CONTACT_FILE_NAME}"`,
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
