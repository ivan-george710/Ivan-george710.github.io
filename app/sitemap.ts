import type { MetadataRoute } from 'next';
export const dynamic = 'force-static';
import { projects, ventures } from '@/data/portfolio';
export default function sitemap(): MetadataRoute.Sitemap { const base = process.env.NEXT_PUBLIC_SITE_URL; if (!base) return []; return ['/', '/about', '/projects', '/leadership', '/contact', ...projects.map(p => `/projects/${p.slug}`), ...ventures.map(p => `/ventures/${p.slug}`)].map(path => ({ url: new URL(path === '/' ? path : `${path}/`, base).href, changeFrequency: 'monthly', priority: path === '/' ? 1 : .7 })); }
