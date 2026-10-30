import type { Metadata } from 'next';

/** Route-specific SEO with one static, correctly typed social-preview image. */
export function pageMetadata(path: string, title: string, description?: string): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, type: 'website', siteName: 'Ivan George', locale: 'en_IN',
      images: [{ url: '/opengraph-image.png', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.png'] },
  };
}
