import type { Article } from '@heycora/sdk';

/** Presentation helpers for Cora articles. */

export const blogHref = (slug: string) => `/blog/${slug}`;

const TILES = [
  { bg: 'radial-gradient(120% 90% at 30% 10%, #3C6A2A 0%, #1B3A14 60%, #0C1A0F 100%)', ink: '#CBFF65' },
  { bg: 'linear-gradient(160deg,#EEF5E2,#D3E0C4)', ink: '#244A1A' },
  { bg: 'radial-gradient(80% 80% at 50% 40%,#1E3A16,#071009 80%)', ink: '#CBFF65' },
  { bg: 'linear-gradient(160deg,#F6DD92,#EFBD62)', ink: '#071009' },
  { bg: 'linear-gradient(160deg,#d3c6b6,#b3a18c)', ink: '#FFFFFF' },
];

/** A stable colour tile and short mark for articles without a cover image. */
export function articleTile(a: Pick<Article, 'slug' | 'category' | 'title'>) {
  const key = a.category || a.slug;
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const t = TILES[h % TILES.length];
  const words = (a.category || a.title || '').replace(/[-_]/g, ' ').split(/\s+/).filter(Boolean);
  const mark = words.length > 1 ? (words[0][0] + words[1][0]).toUpperCase() : (words[0] || 'C').slice(0, 2).toUpperCase();
  return { ...t, mark };
}

export function formatDate(iso?: string | null) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
}

export function readTime(a: Pick<Article, 'read_time' | 'body'>) {
  if (a.read_time) return /min/i.test(a.read_time) ? a.read_time : `${a.read_time} min read`;
  const words = (a.body || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return words ? `${Math.max(1, Math.round(words / 220))} min read` : '';
}

export const categoryLabel = (slug: string | undefined, names: Record<string, string>) => (slug ? names[slug] || slug.replace(/[-_]/g, ' ').replace(/^\w/, (c) => c.toUpperCase()) : '');

/** Adds ids to h2 headings and returns the table of contents. */
export function withToc(html: string) {
  const toc: { id: string; text: string }[] = [];
  const used = new Set<string>();
  const out = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (_m, attrs: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').trim();
    let id = (attrs.match(/id="([^"]+)"/)?.[1] || text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')) || 'section';
    while (used.has(id)) id += '-2';
    used.add(id);
    toc.push({ id, text });
    return `<h2${attrs.replace(/\sid="[^"]*"/, '')} id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}
