'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MedragExhibit, Pipeline, RetrievalResults } from '@/components/exhibits';
import { projects, type Work } from '@/data/portfolio';
import { Arrow, Tags } from '@/components/ui';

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
    <section id="engineering" className="night laboratory">
      <div className={`section shell engineering ${full ? 'engineering-full' : ''}`}>
        {full && (
          <>
            <h1 className="visually-hidden">Projects by Ivan George</h1>
            <div className="work-controls">
              <div className="project-filter" role="group" aria-label="Filter projects">
                {filters.map(label => (
                  <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
                    {label}<span>{String(projects.filter(project => matchesFilter(project, label)).length).padStart(2, '0')}</span>
                  </button>
                ))}
              </div>
              <a className="text-link" href="https://github.com/Ivan-george710">GitHub <Arrow /></a>
            </div>
          </>
        )}
        <div className="project-list" aria-live="polite">
          {(full ? filtered : projects.slice(0, 3)).map(project => (
            <article key={project.slug} className={`spread spread-${project.slug}`}>
              {project.slug === 'medrag' && <MedragExhibit />}
              <Link href={`/projects/${project.slug}`} className={`project-row project-${project.kind} ${project.slug === 'medrag' ? 'flagship' : ''}`} data-transition>
                <div className="project-main">
                  <h2>{project.title}</h2>
                  <p>{project.summary}</p>
                  {full && <Tags items={project.stack} />}
                </div>
                <div className="project-side">
                  <span className="project-status">{project.status}</span>
                  <span className="round-arrow"><Arrow /></span>
                </div>
              </Link>
              {project.slug === 'medrag' && <RetrievalResults />}
              {['cadence-pii-guard', 'promptshield'].includes(project.slug) && (
                <details className="preview" open>
                  <summary>Walk through {project.title}</summary>
                  <Pipeline document={project.slug === 'cadence-pii-guard'} />
                </details>
              )}
            </article>
          ))}
        </div>
        {full && <div className="explorations"><p>I also explore cloud architecture, AWS networking, multilingual AI and hardware integration.</p></div>}
      </div>
    </section>
  );
}
