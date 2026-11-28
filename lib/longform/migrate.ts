import type { Longform } from '../service-longform-types';
import { serviceHref } from '../site-data';
import { MIGRATE_STEPS, WHY_POINTS } from './shared';

export const MIGRATE: Record<string, Longform> = {
  'woocommerce-to-shopify': {
    crumb: 'Migrate',
    h1: ['WooCommerce to Shopify,', 'nothing left behind.'],
    lede: 'Leave plugins, hosting bills and update anxiety behind. We move your products, customers, orders, content and SEO to Shopify, test everything on a copy, and switch over in one planned window.',
    cta: 'Plan my migration',
    hero: {
      title: 'Migration plan',
      sub: 'WooCommerce → Shopify',
      badge: 'Test store',
      rows: [
        ['Products and variations', 'Options, metafields, images', 'Moved'],
        ['Customers and orders', 'History kept, invites ready', 'Moved'],
        ['Blog posts and pages', 'Shortcodes cleaned up', 'Moved'],
        ['301 redirects', 'Every old URL mapped', 'Checking'],
      ],
      card: { label: 'Launch day', items: ['Payments tested', 'Domain switched', 'Search Console updated'], pill: 'No downtime' },
      chip: 'Old store still selling',
    },
    overview: {
      eyebrow: 'WHY BRANDS MOVE',
      h: ['WooCommerce got you started.', 'Shopify keeps you growing.'],
      p: [
        'WooCommerce is flexible, but every store depends on a stack of plugins, a hosting plan and someone to keep WordPress, PHP and every extension up to date. Each update can break checkout, and each new feature means another plugin.',
        'Shopify runs the hosting, security, checkout and updates for you. Your team works in one admin, apps install without touching the server, and the money you spent on upkeep goes into growth instead.',
      ],
      facts: [
        ['One admin', 'for products, orders, payments and content'],
        ['No servers', 'hosting, SSL and updates are included'],
        ['Every URL', 'mapped to a permanent 301 redirect'],
        ['Fixed price', 'agreed before we start'],
      ],
    },
    benefits: {
      h: ['What you gain', 'when you move.'],
      items: [
        { t: 'No more plugin conflicts', d: 'Checkout, payments, shipping and tax are built in, so one update can’t take your store down on a sale day.' },
        { t: 'A faster store', d: 'Shopify’s global hosting and a clean theme usually load faster than a plugin-heavy WordPress site.' },
        { t: 'Payments that convert', d: 'Shopify Checkout with UPI, cards, wallets and COD through your payment provider, built for mobile.' },
        { t: 'Less time on upkeep', d: 'Security, backups of the platform and updates are Shopify’s job, not your developer’s.' },
        { t: 'An app for everything', d: 'Reviews, subscriptions, loyalty and WhatsApp tools install in minutes, without touching code.' },
        { t: 'Ready for what’s next', d: 'Markets, B2B, POS and AI shopping channels are there when you need them.' },
      ],
    },
    why: { h: ['A migration team that', 'also grows stores.'], p: 'We don’t hand over a copied store and leave. We rebuild what made your WooCommerce store work, improve what didn’t, and stay for the first months after launch.', points: WHY_POINTS },
    services: {
      h: ['Everything in a', 'WooCommerce migration.'],
      note: 'One team covers the data, the design and the launch, so nothing gets lost between agencies.',
      items: [
        { t: 'Discovery and migration plan', d: 'We map your plugins, data, integrations and URLs, and agree what moves, what gets rebuilt and what gets dropped.' },
        { t: 'Data migration', d: 'Products, variations, customers, orders, reviews, coupons, gift cards, pages and blog posts, checked on a test store.' },
        { t: 'Theme design or rebuild', d: 'Keep your look on a fast Shopify theme, or use the move to redesign the store.', href: serviceHref('store-design') },
        { t: 'Plugin replacement', d: 'Each WooCommerce plugin gets a Shopify app, a built-in feature or a small custom app.', href: serviceHref('custom-apps') },
        { t: 'SEO protection', d: '301 redirects for every old URL, titles, descriptions, alt text and structured data carried over.', href: serviceHref('shopify-seo') },
        { t: 'Integrations', d: 'Accounting, ERP, courier, CRM and marketing tools reconnected to Shopify.', href: serviceHref('erp-integration') },
        { t: 'Launch and switch-over', d: 'Final data sync, domain switch, payments tested and Search Console updated, in a planned window.' },
        { t: 'Aftercare', d: 'We watch traffic, rankings and orders closely for the weeks after launch and fix anything that comes up.', href: serviceHref('store-maintenance') },
      ],
    },
    lead: { t: 'Not sure what moves and what doesn’t?', d: 'Send us your store URL. A Claraverse lead lists your plugins and data, and tells you what a move involves before you commit.', cta: 'Get a migration review' },
    projects: ['weavers2buyers', 'imperial-knots'],
    tool: { key: 'woo-map', cta: 'See what moves', eyebrow: 'WHAT MOVES', h: ['Every part of your store,', 'and where it lands.'], p: 'Pick a part of your WooCommerce store to see where it goes in Shopify and how we move it.' },
    guide: {
      h: ['The WooCommerce to Shopify', 'migration guide.'],
      intro: 'A migration is the one moment you can lose rankings, orders or customer trust, or come out with a better store. Here is how to plan it so you get the second outcome.',
      sections: [
        {
          h: 'When it is time to leave WooCommerce',
          list: [
            'Updates break things: a WordPress, PHP or plugin update has taken down checkout or a key feature.',
            'Hosting costs keep rising: you pay for bigger servers to handle sale days.',
            'Your team waits on a developer: simple changes need code or a plugin.',
            'Too many plugins: you run a long list of extensions and nobody knows which ones still matter.',
            'You want to grow: new markets, B2B, POS or AI shopping channels feel like big projects.',
          ],
        },
        {
          h: 'What you can migrate',
          p: ['Almost everything your customers and team rely on moves across. Two things work differently by design: passwords and plugin logic.'],
          table: {
            head: ['Data', 'Moves to Shopify?', 'Notes'],
            rows: [
              ['Products, variations, images', 'Yes', 'Up to three options per product; extra attributes become metafields'],
              ['Categories and tags', 'Yes', 'Become collections and tags'],
              ['Customers and addresses', 'Yes', 'Customers set a new password on first sign-in'],
              ['Order history', 'Yes', 'Imported as historical orders, no emails sent'],
              ['Reviews', 'Yes', 'Imported into your chosen review app'],
              ['Coupons and gift cards', 'Yes', 'Rebuilt as Shopify discounts and gift cards'],
              ['Pages and blog posts', 'Yes', 'Shortcodes cleaned up'],
              ['Plugin features', 'Rebuilt', 'With a Shopify app, a built-in feature or a custom app'],
            ],
          },
        },
        {
          h: 'How to protect your SEO',
          p: [
            'Rankings drop after a migration when old URLs break. WooCommerce and Shopify use different URL patterns, so every product, category, page and post needs a permanent 301 redirect to its new address.',
            'We also carry across SEO titles, meta descriptions and image alt text, keep your structured data, submit the new sitemap and watch Search Console daily after launch. Small dips in the first weeks are normal; a planned migration recovers them.',
          ],
        },
        {
          h: 'Can I do it myself with an app?',
          p: [
            'Shopify’s free Store Migration app and third-party tools can import products and customers from WooCommerce, and they are fine for a small catalogue. They don’t plan your redirects, rebuild plugin features, clean up content or test the result.',
            'For a store that already has rankings, repeat customers and integrations, a planned migration costs less than fixing a rushed one.',
          ],
        },
        {
          h: 'The launch window',
          p: ['Your WooCommerce store keeps selling while we build. On launch day we run a final sync of new orders and customers, switch the domain, test real payments and turn on redirects. Most switch-overs are planned for a quiet hour, and you can roll back if a check fails.'],
        },
      ],
    },
    steps: { h: ['From first call', 'to live on Shopify.'], items: MIGRATE_STEPS },
    compare: {
      eyebrow: 'COMPARE',
      h: ['WooCommerce or', 'Shopify?'],
      p: 'Both run good stores. The difference is how much of the platform you have to run yourself.',
      cols: ['Shopify', 'WooCommerce'],
      rows: [
        ['Hosting and security', 'Included and managed by Shopify', 'Your hosting plan, your responsibility'],
        ['Updates', 'Automatic, no downtime', 'WordPress, PHP and plugin updates you test yourself'],
        ['Checkout', 'Shopify Checkout, built for mobile', 'Depends on your theme and plugins'],
        ['Features', 'Built in, plus apps', 'Mostly plugins'],
        ['Running cost', 'Monthly plan plus apps', 'Hosting, plugins and developer time'],
        ['Best for', 'Brands that want to focus on selling', 'Content-led sites with in-house WordPress skills'],
      ],
    },
    faqTitle: ['WooCommerce questions,', 'answered.'],
    faqs: [
      { q: 'Can I keep my domain?', a: 'Yes. Your domain points to Shopify on launch day, and every old URL redirects to its new page.' },
      { q: 'Do my plugins move across?', a: 'Plugins don’t move, but what they do does. We replace each one with a Shopify feature, an app or a small custom app, and drop the ones you no longer need.' },
      { q: 'What does a WooCommerce migration cost?', a: 'It depends on catalogue size, plugins, integrations and whether you redesign. You get a fixed price after a short review of your store.' },
    ],
    audit: { label: 'WooCommerce migration', bullets: ['What moves, what gets rebuilt and what to drop', 'Your plugin list mapped to Shopify apps or features', 'An SEO and redirect plan', 'A fixed quote and timeline'], challenges: ['Plugins keep breaking', 'Hosting costs', 'Slow store', 'Want to redesign'] },
  },

  'magento-to-shopify': {
    crumb: 'Migrate',
    h1: ['Magento to Shopify,', 'minus the upgrades.'],
    lede: 'Move large catalogues, complex pricing, B2B and multiple stores from Magento or Adobe Commerce to Shopify or Shopify Plus, with your data, rankings and integrations intact.',
    cta: 'Plan my migration',
    hero: {
      title: 'Replatforming plan',
      sub: 'Magento 2 → Shopify Plus',
      badge: '3 stores',
      rows: [
        ['Catalogue', 'Configurable products, attributes', 'Mapped'],
        ['Customer groups and pricing', 'B2B catalogs and price lists', 'Mapped'],
        ['Store views', 'Markets and expansion stores', 'Mapped'],
        ['ERP and PIM', 'Connector rebuilt', 'Building'],
      ],
      card: { label: 'Cutover', items: ['Final delta sync', '301 redirects live', 'Monitoring for 30 days'], pill: 'Rankings protected' },
      chip: 'Magento still live',
    },
    overview: {
      eyebrow: 'WHY BRANDS MOVE',
      h: ['Magento is powerful.', 'Keeping it running is expensive.'],
      p: [
        'Magento and Adobe Commerce can do almost anything, but they ask a lot in return: hosting and scaling, security patches, version upgrades, extension conflicts and a specialist team to keep it all together.',
        'Shopify and Shopify Plus take the platform work off your plate. Updates are continuous and included, checkout is built for high volume, and your developers spend their time on features that grow sales.',
      ],
      facts: [
        ['No upgrades', 'Shopify updates continuously, at no extra cost'],
        ['Plus', 'for B2B, many stores and custom checkout'],
        ['Every URL', 'mapped to a permanent 301 redirect'],
        ['Fixed price', 'agreed after discovery'],
      ],
    },
    benefits: {
      h: ['What changes', 'after Magento.'],
      items: [
        { t: 'Lower running costs', d: 'No servers, no upgrade projects and fewer extensions to license and maintain.' },
        { t: 'Faster releases', d: 'Your team ships changes in the theme editor or with apps, not through long development cycles.' },
        { t: 'Reliable peaks', d: 'Shopify’s infrastructure and checkout handle sale days without you scaling servers.' },
        { t: 'Simpler B2B', d: 'Company accounts, catalogs, price lists and payment terms on the same store as D2C.' },
        { t: 'Many stores, one team', d: 'Store views become Markets or expansion stores, managed from one place.' },
        { t: 'Developers on growth', d: 'Engineering time moves from patching the platform to building what sells.' },
      ],
    },
    why: { h: ['Replatforming is systems work,', 'not a data export.'], p: 'A Magento store is connected to ERP, PIM, warehouses and marketplaces. We plan the whole system, not just the catalogue, so the business keeps running on launch day.', points: WHY_POINTS },
    services: {
      h: ['Everything in a', 'Magento migration.'],
      note: 'From the discovery workshop to the weeks after launch, one team owns the plan.',
      items: [
        { t: 'Discovery workshop', d: 'We review your Magento setup, extensions, customisations, integrations and data, and produce a roadmap and fixed quote.' },
        { t: 'Choosing the right plan', d: 'Shopify or Shopify Plus, Markets or expansion stores, based on your volume and complexity.', href: serviceHref('shopify-plus') },
        { t: 'Full data migration', d: 'Products, attributes, customers, groups, orders, CMS pages, promotions and reviews, with test runs before the final move.' },
        { t: 'Rebuilding custom features', d: 'Custom Magento modules rebuilt as Shopify Functions, apps or theme features, or replaced when an app does it better.', href: serviceHref('custom-apps') },
        { t: 'New storefront', d: 'A custom Shopify theme, or headless with Hydrogen when the design needs it.', href: serviceHref('store-design') },
        { t: 'Integrations', d: 'ERP, PIM, warehouse, POS and marketplaces reconnected, with retries and alerts.', href: serviceHref('erp-integration') },
        { t: 'SEO and cutover', d: 'Full URL map, 301 redirects, metadata and structured data, and a staged switch-over with monitoring.', href: serviceHref('shopify-seo') },
        { t: 'Ongoing support', d: 'A team on hand after launch for fixes, new features and growth.', href: serviceHref('store-maintenance') },
      ],
    },
    lead: { t: 'Weighing an upgrade against a move?', d: 'Tell us your Magento version, extensions and integrations. A Claraverse lead compares both paths with you, honestly.', cta: 'Compare my options' },
    projects: ['imperial-knots', 'indian-supplement-brand'],
    tool: { key: 'magento-check', cta: 'Check my version', eyebrow: 'VERSION CHECK', h: ['Is your Magento', 'still supported?'], p: 'Pick your edition and version to see where it stands on security patches and support.' },
    guide: {
      h: ['The Magento to Shopify', 'migration guide.'],
      intro: 'Moving off Magento is less about the catalogue and more about everything connected to it. Here is what to plan, and in what order.',
      sections: [
        {
          h: 'Why mature brands move off Magento',
          list: [
            'Total cost of ownership: hosting, licences, extensions, security and a specialist team add up every year.',
            'Version deadlines: each Magento 2.4 release has an end of support date, and upgrades are projects in their own right.',
            'Slow releases: simple changes go through development, testing and deployment.',
            'Maintenance load: extension conflicts and patches take time away from growth work.',
          ],
          after: 'Shopify Plus shifts that spend from keeping the platform alive to growing the business.',
        },
        {
          h: 'What moves from Magento to Shopify',
          table: {
            head: ['Magento', 'Shopify', 'How'],
            rows: [
              ['Simple and configurable products', 'Products and variants', 'Options mapped, extra attributes become metafields'],
              ['Categories', 'Collections', 'Rule-based where possible'],
              ['Customers and groups', 'Customers, segments, B2B companies', 'Groups become tags, segments or B2B catalogs'],
              ['Orders', 'Historical orders', 'Imported with line items and totals'],
              ['Store views', 'Markets or expansion stores', 'Chosen by how different each store is'],
              ['Cart price rules', 'Discounts and Functions', 'Rebuilt rule by rule'],
              ['CMS pages and blocks', 'Pages, sections and metaobjects', 'Content moved, layouts rebuilt'],
            ],
          },
        },
        {
          h: 'Built for complex migrations',
          p: ['Most Magento stores sit in the middle of other systems. We plan each connection before we move any data.'],
          list: ['ERP: orders, stock, prices and invoices', 'PIM: product content and attributes', 'Warehouse and fulfilment: shipping and tracking', 'POS and retail: stock and customers across stores', 'Marketplaces: listings and orders', 'Custom middleware: anything that needs a bridge'],
        },
        {
          h: 'Zero-downtime cutover, rankings protected',
          p: [
            'Every URL gets a 301 redirect to its new address, metadata and structured data move across, and the new sitemap goes to Search Console on launch day.',
            'We stage the switch: the new store is built and tested in parallel, a final delta sync brings over the latest orders and customers, and we monitor traffic and rankings closely for the weeks after launch.',
          ],
        },
        {
          h: 'One platform, many markets',
          p: ['Magento store views often exist to serve different countries or brands. On Shopify, Markets handle currency, language, pricing and duties from one store, and Shopify Plus adds expansion stores when a region or brand needs its own catalogue or theme.'],
        },
      ],
    },
    steps: { h: ['From discovery', 'to live on Shopify.'], items: MIGRATE_STEPS },
    compare: {
      eyebrow: 'COMPARE',
      h: ['Upgrade Magento,', 'or move to Shopify?'],
      p: 'An upgrade keeps what you have. A move changes what you spend your time on.',
      cols: ['Move to Shopify Plus', 'Upgrade Magento'],
      rows: [
        ['Platform updates', 'Continuous and included', 'Upgrade projects for each version'],
        ['Hosting and scaling', 'Managed by Shopify', 'Your servers or cloud plan'],
        ['Security patches', 'Applied by Shopify', 'You test and apply them'],
        ['Custom features', 'Functions, apps and theme code', 'Custom modules you maintain'],
        ['Team you need', 'Shopify developers, a large talent pool', 'Specialist Magento developers'],
        ['Best for', 'Brands that want to spend on growth', 'Very custom builds with an in-house team'],
      ],
    },
    faqTitle: ['Magento questions,', 'answered.'],
    faqs: [
      { q: 'Can you migrate Adobe Commerce, not just Magento Open Source?', a: 'Yes. Both editions use the same data model, so we move Adobe Commerce stores the same way, including B2B features, customer groups and multiple store views.' },
      { q: 'What does a Magento to Shopify migration cost?', a: 'It depends on catalogue size, store views, custom modules and integrations. After the discovery workshop you get a fixed price.' },
      { q: 'Is Shopify as good as Magento for SEO?', a: 'Yes, for most stores. Rankings depend on content, speed and structure more than the platform. A careful redirect plan is what keeps them through the move.' },
      { q: 'Do customers need new passwords?', a: 'Yes. Passwords are encrypted and can’t be moved by anyone, so customers set a new one at first sign-in. We send an invite to make it easy.' },
    ],
    audit: { label: 'Magento migration', bullets: ['Your Magento setup, extensions and integrations reviewed', 'Upgrade versus move, compared honestly', 'A data and redirect plan', 'A fixed quote and timeline'], challenges: ['Version ending support', 'High running costs', 'Slow releases', 'Complex B2B'] },
  },

  'migrate-to-shopify': {
    crumb: 'Migrate',
    h1: ['Any store to Shopify,', 'from wherever you are.'],
    lede: 'BigCommerce, Wix, Squarespace, Shopware, a custom build or marketplaces only. We move your products, customers, orders and SEO to Shopify, and launch without a gap in sales.',
    cta: 'Plan my move',
    hero: {
      title: 'Your move',
      sub: 'Any platform → Shopify',
      badge: 'Fixed price',
      rows: [
        ['Data audit', 'What exists and where', 'Done'],
        ['Catalogue and customers', 'Cleaned, then imported', 'Done'],
        ['Design', 'New theme on Shopify', 'Done'],
        ['Redirects and launch', 'Planned window', 'Next'],
      ],
      card: { label: 'Moved across', items: ['Products and images', 'Customers and orders', 'Pages and redirects'], pill: 'Checked on a test store' },
      chip: 'Old store still selling',
    },
    overview: {
      eyebrow: 'WHY SHOPIFY',
      h: ['One platform for selling', 'everywhere, run for you.'],
      p: [
        'Every platform stores data its own way, so a good move starts with a clear map of what you have: products, customers, orders, content, URLs and the tools connected to them.',
        'Then we move it, rebuild what needs rebuilding and test it all on a copy, so you launch on Shopify with everything working on day one, and a store your team can run without a developer.',
      ],
      facts: [
        ['Any source', 'if your data can be exported, we can move it'],
        ['No downtime', 'your old store sells until switch-over'],
        ['Every URL', 'redirected to its new page'],
        ['Fixed price', 'after a short audit'],
      ],
    },
    benefits: {
      h: ['Why brands choose', 'Shopify.'],
      items: [
        { t: 'Everything in one place', d: 'Store, checkout, payments, shipping, POS and sales channels in one admin.' },
        { t: 'Easier to run', d: 'Your team edits pages, products and campaigns without code.' },
        { t: 'A checkout that converts', d: 'Shopify Checkout is fast, mobile-first and trusted by shoppers.' },
        { t: 'Ready to scale', d: 'Markets, B2B, Shopify Plus and AI shopping channels are there when you grow.' },
      ],
    },
    why: { h: ['We have moved stores', 'from all kinds of setups.'], p: 'From hosted builders to hand-coded sites, the job is the same: understand the data, protect the SEO, and launch without surprises.', points: WHY_POINTS },
    services: {
      h: ['Everything in', 'a platform move.'],
      note: 'Some platforms export cleanly, some need custom scripts. You don’t need to know which; that is our job.',
      items: [
        { t: 'Platform audit', d: 'We list your data, apps, integrations and URLs, and agree what moves and what gets rebuilt.' },
        { t: 'Data export and clean-up', d: 'Duplicates, broken images and messy variants fixed before they reach Shopify.' },
        { t: 'Data import', d: 'Products, customers, orders, reviews, gift cards and content, checked on a test store.' },
        { t: 'Store design', d: 'A new theme or a faithful rebuild of your current look.', href: serviceHref('store-design') },
        { t: 'Marketplace to D2C', d: 'For Amazon or Flipkart sellers: product pages, brand story and a D2C store that works alongside your listings.' },
        { t: 'Integrations', d: 'Accounting, ERP, courier and marketing tools reconnected.', href: serviceHref('crm-integration') },
        { t: 'SEO and redirects', d: 'Every old URL redirected, metadata carried across, sitemap submitted.', href: serviceHref('shopify-seo') },
        { t: 'Launch and aftercare', d: 'Planned switch-over, then close monitoring of orders and rankings.' },
      ],
    },
    lead: { t: 'On a platform we haven’t listed?', d: 'Send us your store. A Claraverse lead checks what can be exported and tells you how the move would work.', cta: 'Check my store' },
    projects: ['weavers2buyers', 'indian-supplement-brand'],
    tool: { key: 'platform-pick', cta: 'Pick my platform', eyebrow: 'YOUR PLATFORM', h: ['What moving looks like', 'from where you are.'], p: 'Pick the platform you run today to see what moves easily, what needs care and how complex it usually is.' },
    guide: {
      h: ['The platform', 'migration guide.'],
      intro: 'Whatever you move from, the same five questions decide whether a migration goes smoothly. Answer them before you pick a launch date.',
      sections: [
        { h: 'What data do you have, and can you export it?', p: ['Hosted builders such as Wix and Squarespace export products and customers but often not orders or blog content in a usable format. Platforms with an API, such as BigCommerce and Shopware, let us read nearly everything. Custom builds depend on access to the database.'] },
        { h: 'What does each app or plugin do today?', p: ['List every app, plugin and integration, and what it does for the business. Most have a Shopify equivalent; some are built in; a few need a small custom app. Some you no longer need at all.'] },
        { h: 'How will you protect your search traffic?', p: ['Each platform uses its own URL patterns. Every page that has traffic or links needs a 301 redirect to its new address, with titles, descriptions and alt text carried across. This is the step that rushed migrations skip.'] },
        {
          h: 'What does your team need to learn?',
          p: ['Shopify is easier to run than most platforms, but a short handover saves weeks of guesswork. We train your team on the admin, the theme editor and the apps you chose.'],
        },
        {
          h: 'What is the launch plan?',
          list: ['Freeze date: when product changes stop on the old store', 'Final sync: new orders and customers since the last import', 'Switch-over: domain, payments and redirects', 'Checks: test orders, emails, tracking and analytics', 'Rollback: how to switch back if a check fails'],
        },
      ],
    },
    steps: { h: ['From first call', 'to live on Shopify.'], items: MIGRATE_STEPS },
    faqTitle: ['Migration questions,', 'answered.'],
    faqs: [
      { q: 'Can I move from Amazon or Flipkart to my own store?', a: 'Yes. We use your listings as a starting point, then build proper product pages and a brand story for D2C. You keep selling on marketplaces too, and Shopify can sync stock across both.' },
      { q: 'Will customers need to reset their passwords?', a: 'Yes. Passwords are encrypted on every platform and can’t be moved, so customers set a new one at first sign-in. We send them an invite.' },
    ],
    audit: { label: 'platform migration', bullets: ['What can be exported from your platform', 'Apps and plugins mapped to Shopify', 'An SEO and redirect plan', 'A fixed quote and timeline'], challenges: ['Outgrowing my builder', 'Custom site is hard to change', 'Marketplace only', 'Want a redesign too'] },
  },
};
