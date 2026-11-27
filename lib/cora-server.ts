import { createCoraClient, type Article } from '@heycora/sdk';
import { JOURNAL_CATEGORIES, journalArticles } from './journal';

/**
 * Build-time Cora reads. Uses the secret key from the environment (set by Cora on its build server, or in .env.local).
 * Every read is wrapped so a missing key, a switched-off resource or a network error gives an empty result, not a failed build.
 */
function client() {
  const key = process.env.CORA_SECRET_KEY;
  if (!key) return null;
  return createCoraClient({ key, baseUrl: process.env.CORA_API_URL || 'https://claraverse.in/wp-json/cora-sites/v1', retries: 2, timeoutMs: 20000 });
}

export type { Article };

async function coraArticles(): Promise<Article[]> {
  const c = client();
  if (!c) return [];
  try {
    return (await c.articles.all({ max: 200 })).filter((a) => a.slug && a.title);
  } catch {
    return [];
  }
}

/** Cora articles plus the journal articles written into the site; a Cora article with the same slug wins. */
export async function getArticles(): Promise<Article[]> {
  const fromCora = await coraArticles();
  const slugs = new Set(fromCora.map((a) => a.slug));
  return [...fromCora, ...journalArticles.filter((a) => !slugs.has(a.slug))].sort((a, b) => (b.published_at || '').localeCompare(a.published_at || ''));
}

export async function getArticle(slug: string): Promise<Article | null> {
  const c = client();
  if (c) {
    try {
      const a = await c.articles.get(slug);
      if (a) return a;
    } catch {
      /* fall through to the journal */
    }
  }
  return journalArticles.find((a) => a.slug === slug) || null;
}

export async function getCategoryNames(): Promise<Record<string, string>> {
  const c = client();
  if (!c) return { ...JOURNAL_CATEGORIES };
  try {
    const cats = await c.categories.all({ max: 100 });
    return { ...JOURNAL_CATEGORIES, ...Object.fromEntries(cats.map((x) => [x.slug, x.name || x.slug])) };
  } catch {
    return { ...JOURNAL_CATEGORIES };
  }
}
