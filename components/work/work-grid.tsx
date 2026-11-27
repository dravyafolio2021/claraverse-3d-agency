'use client';

import Link from 'next/link';
import { useState } from 'react';
import { projectCategories, projectHref, projects, type ProjectCategory } from '@/lib/projects';
import { PROJECT_MOCKS } from './project-mocks';

/** Filterable grid of client projects and concept stores. */
export function WorkGrid() {
  const [filter, setFilter] = useState<ProjectCategory | 'All projects'>('All projects');
  const filters: (ProjectCategory | 'All projects')[] = ['All projects', ...projectCategories];
  const shown = filter === 'All projects' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
        <span className="mr-1.5 text-[13px] font-semibold text-sage">Filter</span>
        {filters.map((f) => {
          const on = f === filter;
          const count = f === 'All projects' ? projects.length : projects.filter((p) => p.category === f).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f)}
              className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-chip border-[1.5px] px-4 text-sm font-semibold text-ink transition-colors ${on ? 'border-ink bg-lime' : 'border-line bg-surface hover:border-line-strong'}`}
            >
              {f}
              <span className={`text-[12px] ${on ? 'text-forest' : 'text-sage'}`}>{count}</span>
            </button>
          );
        })}
      </div>
      <div className="wk-grid">
        {shown.map((p) => (
          <Link key={p.slug} href={projectHref(p.slug)} className="wk-card" data-reveal>
            <div className="wk-img" style={{ background: p.background }}>
              {PROJECT_MOCKS[p.slug]}
              <span className="wk-read">
                <span className="size-2.5 rounded-full bg-lime" />
                READ CASE STUDY
              </span>
              <span className="wk-pill">{p.pill}</span>
            </div>
            <div className="flex flex-col gap-2 px-1">
              <span className="text-[12px] font-semibold tracking-[0.1em] text-forest">{p.label}</span>
              <span className="font-display text-[clamp(19px,1.8vw,24px)] leading-[1.15] font-semibold tracking-[-0.045em]">{p.cardTitle}</span>
              <span className="text-[15px] leading-[1.55] text-muted">{p.cardSummary}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
