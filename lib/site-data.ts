/** Shared content for the new site: navigation, services, industries, proof. One source of truth for menus, pages and footer. */

export type ServiceGroup = 'Migrate' | 'Build' | 'Automate' | 'Integrate' | 'Grow & care';
export type ServiceLink = { slug: string; name: string; group: ServiceGroup };

export const services: ServiceLink[] = [
  { slug: 'woocommerce-to-shopify', name: 'WooCommerce to Shopify', group: 'Migrate' },
  { slug: 'magento-to-shopify', name: 'Magento to Shopify', group: 'Migrate' },
  { slug: 'migrate-to-shopify', name: 'Any platform to Shopify', group: 'Migrate' },
  { slug: '3d-shopify-stores', name: '3D Shopify stores', group: 'Build' },
  { slug: 'shopify-plus', name: 'Shopify Plus development', group: 'Build' },
  { slug: 'store-design', name: 'Store design & custom theme', group: 'Build' },
  { slug: 'custom-apps', name: 'Custom apps', group: 'Build' },
  { slug: 'headless-hydrogen', name: 'Headless with Hydrogen', group: 'Build' },
  { slug: 'ai-agents', name: 'AI agent team', group: 'Automate' },
  { slug: 'ai-commerce', name: 'AI commerce (ChatGPT & Claude)', group: 'Automate' },
  { slug: 'erp-integration', name: 'ERP integration', group: 'Integrate' },
  { slug: 'crm-integration', name: 'CRM & marketing integration', group: 'Integrate' },
  { slug: 'shopify-consulting', name: 'Shopify consulting', group: 'Grow & care' },
  { slug: 'conversion-optimisation', name: 'Conversion optimisation', group: 'Grow & care' },
  { slug: 'shopify-seo', name: 'Shopify SEO', group: 'Grow & care' },
  { slug: 'speed-optimisation', name: 'Speed optimisation', group: 'Grow & care' },
  { slug: 'performance-marketing', name: 'Performance ads', group: 'Grow & care' },
  { slug: 'store-maintenance', name: 'Store maintenance', group: 'Grow & care' },
];

export const serviceHref = (slug: string) => `/services/${slug}`;
export const servicesIn = (...groups: ServiceGroup[]) => services.filter((s) => groups.includes(s.group));

export type Industry = { slug: string; name: string; line: string; gradient: string; art: 'form' | 'ritual' | 'tend' | 'fetch' };
export const industries: Industry[] = [
  { slug: 'fashion', name: 'Fashion', line: 'Lookbooks, fit tools and fast drops.', gradient: 'linear-gradient(160deg,#d8c6a9,#c2a984 60%,#b09370)', art: 'form' },
  { slug: 'beauty', name: 'Beauty', line: 'Routines, shade finders and refills.', gradient: 'linear-gradient(160deg,#d3c6b6,#b3a18c 60%,#9a8671)', art: 'ritual' },
  { slug: 'supplements', name: 'Supplements', line: 'Bundles and subscribe-and-save.', gradient: 'linear-gradient(160deg,#d3e0c4,#aac391 60%,#8fb078)', art: 'tend' },
  { slug: 'petcare', name: 'Petcare', line: 'Pet profiles and auto-reorder.', gradient: 'linear-gradient(160deg,#f6dd92,#efbd62 60%,#e4a64a)', art: 'fetch' },
];
export const industryHref = (slug: string) => `/industries/${slug}`;

export const industryFocus: Record<string, string[]> = {
  fashion: ['Lookbooks & drops', 'Size & fit tools'],
  beauty: ['Routine builders', 'Shade finders'],
  supplements: ['Subscribe & save', 'Bundle builders'],
  petcare: ['Pet profiles', 'Auto-reorder'],
};

export const resources = {
  learn: [
    { name: 'Journal', href: '/blog' },
    { name: 'Shopify guides', href: '/blog/shopify-store-health-check' },
  ],
  proof: [
    { name: 'Case studies', href: '/work' },
    { name: 'Client stories', href: '/work' },
  ],
  tools: [
    { name: 'Shopify plan calculator', href: '/tools/shopify-plan-calculator' },
    { name: 'Store health checklist', href: '/blog/shopify-store-health-check' },
  ],
};

export const clients = [
  { name: 'Lumiqour', style: 'font-display font-semibold text-[26px] tracking-[-0.06em]' },
  { name: 'IMPERIAL KNOTS', style: 'font-serif text-[21px] tracking-[0.14em]' },
  { name: 'Weavers2Buyers', style: 'font-bold italic text-[23px] tracking-[-0.04em]' },
  { name: 'Pet Stories', style: 'font-serif italic text-[27px] tracking-[-0.02em]' },
];

export const stats = [
  { value: '24', suffix: '+', label: 'Projects completed' },
  { value: '4', label: 'Industry specialisms' },
  { value: '92', suffix: '%', label: 'Client satisfaction' },
  { value: '4', label: 'Years of experience' },
];

/** Social profiles shown in the footer. Add a profile here once its URL is confirmed. */
export const socials: { label: string; href: string; icon: 'dribbble' | 'instagram' | 'x' | 'youtube' | 'behance' }[] = [
  { label: 'Dribbble', href: 'https://dribbble.com/dravyabansal', icon: 'dribbble' },
];

export const contact = {
  email: 'hello@claraverse.in',
  replyPromise: 'A Claraverse lead replies within one working day.',
};
