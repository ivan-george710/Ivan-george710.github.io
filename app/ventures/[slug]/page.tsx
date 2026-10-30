import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { notFound } from 'next/navigation';
import { ventures } from '@/data/portfolio';
import { WorkDetail } from '@/components/work-detail';
export const dynamicParams = false;
export function generateStaticParams() { return ventures.map(work => ({ slug: work.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const work = ventures.find(p => p.slug === slug); return pageMetadata(`/ventures/${slug}/`, work?.title || 'Venture not found', work?.summary); }
export default async function VenturePage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const index = ventures.findIndex(p => p.slug === slug); if (index === -1) notFound(); return <WorkDetail work={ventures[index]} next={ventures[(index + 1) % ventures.length]} venture />; }
