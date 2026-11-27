import { createCoraClient, type Article } from '@heycora/sdk';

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

export async function getArticles(): Promise<Article[]> {
  const c = client();
  if (!c) return [];
  try {
    const all = await c.articles.all({ max: 200 });
    return all.filter((a) => a.slug && a.title).sort((a, b) => (b.published_at || '').localeCompare(a.published_at || ''));
  } catch {
    return [];
  }
}

export async function getArticle(slug: string): Promise<Article | null> {
  const c = client();
  if (!c) return null;
  try {
    return await c.articles.get(slug);
  } catch {
    return null;
  }
}

export async function getCategoryNames(): Promise<Record<string, string>> {
  const c = client();
  if (!c) return {};
  try {
    const cats = await c.categories.all({ max: 100 });
    return Object.fromEntries(cats.map((x) => [x.slug, x.name || x.slug]));
  } catch {
    return {};
  }
}
