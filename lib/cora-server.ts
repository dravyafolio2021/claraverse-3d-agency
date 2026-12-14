import 'server-only';
import { cache } from 'react';
import type { Article } from '@heycora/sdk';

export type { Article };
export type Guide = {
  id?: string; slug: string; title: string; summary?: string; kind?: string; topic?: string;
  cover?: {url?: string; alt?: string; width?: number; height?: number} | null;
  chapters?: {title?: string; label?: string; slug?: string; locked?: boolean}[];
  chapter_count?: number; read_time?: string; capture?: string; free_chapters?: number;
  reader_url?: string; published_at?: string;
};

type Envelope<T> = {data: T; meta?: {total?: number; next_cursor?: string | null}; code?: string; message?: string; error?: {code?: string; message?: string} | string};
class CoraReadError extends Error {
  constructor(public status: number, public code: string) { super('CORA website data: ' + status + ' ' + code); }
}

async function read<T>(path: string): Promise<Envelope<T>> {
  const key = process.env.CORA_SECRET_KEY;
  const site = process.env.CORA_SITE_ID;
  const base = process.env.CORA_API_URL;
  if (!key || !site || !base) throw new Error('CORA build configuration is missing; check Canvas build credentials.');
  const url = new URL(base.replace(/\/+$/, '') + path);
  if (url.protocol !== 'https:' && url.hostname !== 'localhost') throw new Error('CORA API must use HTTPS.');
  let last: unknown;
  for (let i = 0; i < 3; i++) {
    try {
      const response = await fetch(url, {headers: {Authorization: 'Bearer ' + key, 'X-Cora-Site': site, Accept: 'application/json'}, cache: 'force-cache', signal: AbortSignal.timeout(20000)});
      const body = await response.json() as Envelope<T>;
      if (!response.ok) {
        const code = typeof body.code === 'string' ? body.code : typeof body.error === 'object' && body.error !== null && typeof body.error.code === 'string' ? body.error.code : typeof body.error === 'string' ? body.error : 'request_failed';
        throw new CoraReadError(response.status, code);
      }
      if (!Object.prototype.hasOwnProperty.call(body, 'data')) throw new Error('Invalid CORA response envelope.');
      return body;
    } catch (e) {
      last = e;
      if (e instanceof CoraReadError && e.status < 500 && e.status !== 429) throw e;
      if (i < 2) await new Promise(resolve => setTimeout(resolve, 400 * (i + 1)));
    }
  }
  throw last;
}

async function list<T>(resource: string): Promise<T[]> {
  const records: T[] = [];
  const cursors = new Set<string>();
  let cursor = '';
  try {
    do {
      const query = new URLSearchParams({limit: '50'});
      if (cursor) query.set('cursor', cursor);
      const response = await read<T[]>('/r/' + resource + '?' + query);
      if (!Array.isArray(response.data)) throw new Error('Invalid CORA list response for ' + resource);
      records.push(...response.data);
      cursor = response.meta?.next_cursor || '';
      if (cursor && cursors.has(cursor)) throw new Error('Repeated CORA pagination cursor for ' + resource);
      if (cursor) cursors.add(cursor);
      if (cursors.size > 1000) throw new Error('CORA pagination safety limit reached.');
    } while (cursor);
    return records;
  } catch (e) {
    if (e instanceof CoraReadError && e.status === 403 && e.code === 'resource_disabled') return [];
    throw e;
  }
}

const validSlug = (s: unknown): s is string => typeof s === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(s);
export const getArticles = cache(async (): Promise<Article[]> => {
  const records = await list<Article>('post');
  return records.filter(a => validSlug(a.slug) && typeof a.title === 'string' && a.title.trim()).sort((a,b) => (b.published_at || '').localeCompare(a.published_at || ''));
});

// Resolve only from the same published list that generates the static routes; never fetch local/draft slugs.
export const getArticle = cache(async (slug: string): Promise<Article | null> => (await getArticles()).find(a => a.slug === slug) || null);

export const getCategoryNames = cache(async (): Promise<Record<string,string>> => Object.fromEntries((await list<{slug:string;name?:string}>('category')).filter(c=>validSlug(c.slug)).map(c=>[c.slug,c.name || c.slug])));

export const getGuides = cache(async (): Promise<Guide[]> => (await list<Guide>('guide')).filter(g=>validSlug(g.slug) && typeof g.title === 'string' && g.title.trim()).sort((a,b)=>(b.published_at || '').localeCompare(a.published_at || '')));

// The native reader owns consent, unlock sessions and chapter access. Never export chapter bodies.
export function guideReaderHref(g: Guide): string {
  const fallback = '/guide/' + encodeURIComponent(g.slug) + '/';
  if (!g.reader_url) return fallback;
  try {
    const u = new URL(g.reader_url, 'https://claraverse.in');
    if (u.protocol === 'https:' && u.hostname === 'claraverse.in' && u.pathname.startsWith('/guide/')) return u.pathname + u.search;
  } catch { /* invalid URL: use the known native route */ }
  return fallback;
}
