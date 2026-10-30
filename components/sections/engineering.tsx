'use client';

import { useState } from 'react';
import Link from 'next/link';
import { projects } from '@/data/portfolio';
import { Arrow, SectionTitle, Tags } from '@/components/ui';

export function Engineering({ full = false }: { full?: boolean }) {
  const [filter, setFilter] = useState('All work');
  const matchesFilter = (kind: string, label: string) => label === 'All work' || (label === 'AI & security' ? ['security', 'interview'].includes(kind) : ['events', 'structure'].includes(kind));
  const filtered = projects.filter(p => matchesFilter(p.kind, filter));
  return <section id="engineering" className={`section shell engineering ${full ? 'engineering-full' : ''}`}><SectionTitle number="03" eyebrow="SELECTED ENGINEERING" title={<>Engineering<br />the ideas<span className="red">.</span></>}><p>From intelligent systems to real-world applications, I build across the stack.</p><a className="text-link" href="https://github.com/Ivan-george710" target="_blank" rel="noreferrer">Explore GitHub <Arrow /></a></SectionTitle><div className="project-filter" role="group" aria-label="Filter projects">{['All work', 'AI & security', 'Applications & IoT'].map(label => <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}<span>{String(projects.filter(p => matchesFilter(p.kind, label)).length).padStart(2, '0')}</span></button>)}</div><div className="project-list" aria-live="polite">{filtered.map(project => <Link key={project.slug} href={`/projects/${project.slug}`} className={`project-row project-${project.kind}`} data-transition data-cursor="View work ↗"><span className="project-number eyebrow">0{projects.indexOf(project) + 1}</span><div className="project-main"><span className="eyebrow">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p>{full && <Tags items={project.stack} />}</div><div className="project-side"><span className="project-status">{project.status}</span><span className="round-arrow"><Arrow /></span></div><div className="project-hover-art" aria-hidden><span>{project.kind === 'security' ? '◉' : project.kind === 'events' ? '⊞' : project.kind === 'interview' ? '⌘' : '⌁'}</span></div></Link>)}</div>{full && <div className="explorations" data-reveal><span className="eyebrow red">ON THE WORKBENCH</span><h3>Always another question.</h3><p>Further explorations span cloud architecture, AWS networking, multilingual AI, RAG and agentic workflows, and hardware/software integration. Specific implementation stories will be added as they are documented.</p></div>}</section>;
}
