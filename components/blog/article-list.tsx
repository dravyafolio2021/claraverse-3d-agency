'use client';

import { useState } from 'react';
import type { Article } from '@heycora/sdk';
import { categoryLabel } from '@/lib/blog';
import { cn } from '@/lib/utils';
import { ArticleCard } from './article-card';

const PER_PAGE = 9;

/** Latest articles with category filters and simple paging. */
export function ArticleList({ articles, categories }: { articles: Article[]; categories: Record<string, string> }) {
  const cats = [...new Set(articles.map((a) => a.category).filter(Boolean) as string[])];
  const [filter, setFilter] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();
  const shown = articles.filter(a => (!filter || a.category === filter) && (!query || [a.title, a.excerpt, categoryLabel(a.category,categories)].filter(Boolean).join(' ').toLowerCase().includes(query)));
  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  const slice = shown.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);
  const pick = (c: string | null) => {
    setFilter(c);
    setPage(0);
  };

  return (
    <div className="flex flex-col gap-[clamp(28px,4vw,48px)]">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="flex flex-col gap-4">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">MORE FROM THE JOURNAL</p>
          <h2 className="m-0 font-display text-[clamp(26px,3vw,40px)] leading-[1.05] font-semibold tracking-[-0.055em]">Explore all articles.</h2>
        </div>
        <label className="journal-search"><span className="sr-only">Search articles</span><input type="search" value={search} placeholder="Search articles…" onChange={e=>{setSearch(e.target.value);setPage(0);}}/></label>
        {cats.length > 1 ? (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
            {[null, ...cats].map((c) => (
              <button
                key={c || 'all'}
                type="button"
                aria-pressed={filter === c}
                onClick={() => pick(c)}
                className={cn('min-h-[42px] cursor-pointer rounded-chip border-[1.5px] px-4 text-sm font-semibold text-ink transition-colors', filter === c ? 'border-ink bg-lime' : 'border-line bg-surface hover:border-line-strong')}
              >
                {c ? categoryLabel(c, categories) : 'All'}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      {!shown.length ? <p role="status" className="text-muted">No articles match your search. Try another topic or keyword.</p> : null}
      <div className="bl-grid">
        {slice.map((a) => (
          <ArticleCard key={a.slug} a={a} categories={categories} />
        ))}
      </div>
      {pages > 1 ? (
        <nav aria-label="Pages" className="flex flex-wrap items-center gap-2">
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} type="button" aria-current={page === i ? 'page' : undefined} onClick={() => setPage(i)} className={cn('flex size-11 cursor-pointer items-center justify-center rounded-full border text-sm', page === i ? 'border-ink bg-ink text-paper' : 'border-line bg-surface text-ink')}>
              {i + 1}
            </button>
          ))}
          {page < pages - 1 ? (
            <button type="button" onClick={() => setPage(page + 1)} className="ml-1 min-h-11 cursor-pointer rounded-chip border border-line bg-surface px-5 text-sm font-semibold">
              Next
            </button>
          ) : null}
        </nav>
      ) : null}
    </div>
  );
}
