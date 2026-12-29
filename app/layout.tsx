import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { MotionSystem } from '@/components/animations/motion-system';
import { person } from '@/data/portfolio';
import { ContactCardProvider } from '@/components/contact/contact-card-provider';
import './globals.css';
import './contact-card.css';
import './midnight.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://127.0.0.1:3005';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Ivan George — Founder. Engineer. Builder.', template: '%s — Ivan George' },
  description: 'Ivan George builds security-conscious AI systems and early-stage ventures. Explore engineering decisions, retrieval experiments and product leadership at VIT Chennai.',
  alternates: { canonical: '/' },
  openGraph: { title: 'Ivan George — Founder. Engineer. Builder.', description: person.statement, url: '/', type: 'website', locale: 'en_IN', siteName: 'Ivan George', images: [{ url: '/opengraph-image.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', images: ['/opengraph-image.png'] },
  robots: process.env.NEXT_PUBLIC_SITE_URL ? { index: true, follow: true } : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#010218', colorScheme: 'light' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-type="service"><head>
    <link rel="preload" href="/images/silk-960.webp" as="image" media="(max-width: 700px)" fetchPriority="high" />
    <link rel="preload" href="/images/silk-1920.webp" as="image" media="(width > 700px)" fetchPriority="high" />
    {['instrument-serif', 'instrument-serif-italic', 'dm-sans'].map(font => <link key={font} rel="preload" href={`/fonts/${font}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />)}
  </head><body id="top"><ContactCardProvider><Header /><main id="main" tabIndex={-1}>{children}</main><Footer /><MotionSystem /></ContactCardProvider><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: person.name, description: 'Founder, software engineer, and Computer Science undergraduate at VIT Chennai.', email: person.email, sameAs: [person.github, person.linkedin], alumniOf: { '@type': 'EducationalOrganization', name: 'Sharjah Indian School' }, ...(process.env.NEXT_PUBLIC_SITE_URL ? { url: process.env.NEXT_PUBLIC_SITE_URL } : {}) }).replace(/</g, '\\u003c') }} /></body></html>;
}
