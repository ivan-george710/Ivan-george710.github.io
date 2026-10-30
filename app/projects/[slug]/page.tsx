import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { notFound } from 'next/navigation';
import { allProjects, projects } from '@/data/portfolio';
import { WorkDetail } from '@/components/work-detail';
export const dynamicParams = false;
export function generateStaticParams() { return allProjects.map(work => ({ slug: work.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const work = allProjects.find(p => p.slug === slug); return pageMetadata(`/projects/${slug}/`, work?.title || 'Project not found', work?.summary); }
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const work = allProjects.find(p => p.slug === slug); if (!work) notFound(); const index = projects.findIndex(p => p.slug === slug); return <WorkDetail work={work} next={projects[(index + 1) % projects.length]} />; }
