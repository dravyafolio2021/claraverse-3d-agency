import type { Article } from '@heycora/sdk';

/** Presentation helpers for Cora articles. */

export const blogHref = (slug: string) => `/blog/${slug}`;

const TILES = [
  { bg: 'radial-gradient(120% 100% at 85% 0%, #2E5A20 0%, #12260E 55%, #071009 100%)', ink: '#F7F8F4', accent: '#CBFF65', dark: true },
  { bg: 'linear-gradient(160deg,#EEF5E2,#D3E0C4)', ink: '#071009', accent: '#244A1A', dark: false },
  { bg: 'linear-gradient(160deg,#F6E3B0,#EBC77A)', ink: '#071009', accent: '#7A4E0A', dark: false },
  { bg: 'radial-gradient(120% 100% at 15% 0%, #3C6A2A 0%, #1B3A14 60%, #0C1A0F 100%)', ink: '#F7F8F4', accent: '#CBFF65', dark: true },
  { bg: 'linear-gradient(160deg,#E7DFD3,#CDBFAC)', ink: '#071009', accent: '#5B4630', dark: false },
];

/** A stable cover style for articles without a cover image, picked from the slug so neighbours differ. */
export function articleTile(a: Pick<Article, 'slug' | 'category' | 'title'>) {
  let h = 0;
  for (const ch of a.slug || a.title || 'c') h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return TILES[h % TILES.length];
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
