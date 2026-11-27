'use client';

import { createCoraClient, type CoraClient } from '@heycora/sdk';

/**
 * Browser-side Cora client. Uses the publishable key (pk_live_…), which only works from the site's
 * allowed domains, so it is safe to ship. Env vars override the defaults.
 */
const PUBLIC_KEY = process.env.NEXT_PUBLIC_CORA_KEY || 'pk_live_sotHjJkuuAe6uNN2ZTivvekENChB';
const API_URL = process.env.NEXT_PUBLIC_CORA_API_URL || 'https://claraverse.in/wp-json/cora-sites/v1';

let client: CoraClient | null = null;
export function coraBrowser(): CoraClient {
  if (!client) client = createCoraClient({ key: PUBLIC_KEY, baseUrl: API_URL, retries: 1, timeoutMs: 15000 });
  return client;
}
