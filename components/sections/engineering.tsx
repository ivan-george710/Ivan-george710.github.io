'use client';

import { useState } from 'react';
import Link from 'next/link';
import { projects, type Work } from '@/data/portfolio';
import { Arrow, SectionTitle, Tags } from '@/components/ui';

const filters = ['All work', 'AI & security', 'Applications'] as const;
type ProjectFilter = typeof filters[number];

function matchesFilter(project: Work, filter: ProjectFilter) {
  if (filter === 'All work') return true;
  if (filter === 'AI & security') return ['security', 'interview'].includes(project.kind);
  return project.kind === 'events';
}

export function Engineering({ full = false }: { full?: boolean }) {
  const [filter, setFilter] = useState<ProjectFilter>('All work');
  const filtered = projects.filter(project => matchesFilter(project, filter));

  return (
    <section id="engineering" className={`section shell engineering ${full ? 'engineering-full' : ''}`}>
      <SectionTitle title={<>Engineering<br /><em>from the problem outward.</em></>}>
        <p>Privacy, intelligent systems, and full-stack applications. Selected development work.</p>
        <a className="text-link" href="https://github.com/Ivan-george710" target="_blank" rel="noreferrer">Explore GitHub <Arrow /></a>
      </SectionTitle>
      <div className="project-filter" role="group" aria-label="Filter projects">
        {filters.map(label => <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}<span>{String(projects.filter(project => matchesFilter(project, label)).length).padStart(2, '0')}</span></button>)}
      </div>
      <div className="project-list" aria-live="polite">
        {filtered.map(project => (
          <Link key={project.slug} href={`/projects/${project.slug}`} className={`project-row project-${project.kind}`} data-transition>
            <div className="project-main">
              <h3>{project.title}</h3>
              <span className="eyebrow">{project.category}</span>
              <p>{project.summary}</p>
              {full && <Tags items={project.stack} />}
            </div>
            <div className="project-side"><span className="project-status">{project.status}</span><span className="round-arrow"><Arrow /></span></div>
          </Link>
        ))}
      </div>
      {full && <div className="explorations"><h3>Further explorations</h3><p>Cloud architecture, AWS networking, multilingual AI, RAG and agentic workflows, and hardware/software integration.</p></div>}
    </section>
  );
}
