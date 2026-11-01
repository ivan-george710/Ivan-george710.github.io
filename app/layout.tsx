import type { Metadata, Viewport } from 'next';
import { entranceBootstrap } from '@/lib/entrance';
import { GeistSans } from 'geist/font/sans';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { EntranceExperience } from '@/components/animations/entrance-experience';
import { person } from '@/data/portfolio';
import { ContactCardProvider } from '@/components/contact/contact-card-provider';
import 'lenis/dist/lenis.css';
import './globals.css';
import './contact-card.css';
import './crimson-thread.css';
import './entrance.css';
import './editorial-photos.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://127.0.0.1:3005';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Ivan George — Founder. Engineer. Builder.', template: '%s — Ivan George' },
  description: 'Software, startups, and communities — built from the ground up. Explore the ventures, engineering, and leadership of Ivan George.',
  alternates: { canonical: '/' },
  openGraph: { title: 'Ivan George — Founder. Engineer. Builder.', description: person.statement, url: '/', type: 'website', locale: 'en_IN', siteName: 'Ivan George', images: [{ url: '/opengraph-image.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', images: ['/opengraph-image.png'] },
  robots: process.env.NEXT_PUBLIC_SITE_URL ? { index: true, follow: true } : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#050505', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={GeistSans.variable} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: entranceBootstrap }} /></head><body id="top"><EntranceExperience><ContactCardProvider><Header /><main id="main" tabIndex={-1}>{children}</main><Footer /></ContactCardProvider></EntranceExperience><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: person.name, description: 'Founder, software engineer, and Computer Science undergraduate at VIT Chennai.', email: person.email, sameAs: [person.github, person.linkedin], alumniOf: { '@type': 'EducationalOrganization', name: 'Sharjah Indian School' }, ...(process.env.NEXT_PUBLIC_SITE_URL ? { url: process.env.NEXT_PUBLIC_SITE_URL } : {}) }).replace(/</g, '\\u003c') }} /></body></html>;
}
