import type { NextConfig } from 'next';

// Canvas serves exported assets below the theme's uploads directory.
// Keep Turbopack's runtime chunk URLs identical to the scripts in the HTML
// so React can hydrate the original About scenes.
const assetPrefix =
  process.env.CORA_NEXT_ASSET_PREFIX ??
  'https://claraverse.in/wp-content/uploads/cora-nextjs-builds/theme_57/out';

const nextConfig: NextConfig = {
  ...(process.env.NODE_ENV === 'production' ? { assetPrefix, experimental: { workerThreads: true } } : {}),
};

export default nextConfig;
