import type { Longform } from '../service-longform-types';
import { serviceHref } from '../site-data';
import { BUILD_STEPS, WHY_POINTS } from './shared';

export const BUILD: Record<string, Longform> = {
  'store-design': {
    crumb: 'Build',
    h1: ['Shopify store design,', 'made for your brand.'],
    lede: 'A store that looks like your brand, not a template. We design and build custom Shopify themes that are fast, convert on mobile and that your team can edit without a developer.',
    cta: 'Start my design',
    hero: {
      title: 'Theme build',
      sub: 'Custom Online Store 2.0 theme',
      badge: '24 sections',
      rows: [
        ['Homepage', 'Story-first layout', 'Approved'],
        ['Product page', 'Size guide, reviews, bundles', 'Approved'],
        ['Collection page', 'Filters and quick add', 'Approved'],
        ['Mobile checkout flow', 'Tested on real phones', 'Testing'],
      ],
      card: { label: 'Your team can edit', items: ['Every section', 'Colours and fonts', 'Banners and campaigns'], pill: 'No developer needed' },
      chip: 'Theme editor ready',
    },
    overview: {
      eyebrow: 'WHAT IS A CUSTOM THEME',
      h: ['Your brand, built into', 'every page of the store.'],
      p: [
        'A Shopify theme controls how your store looks and feels: the homepage, collections, product pages, cart and every section in between. Off-the-shelf themes are a good start, but they look like thousands of other stores and carry code you don’t use.',
        'A custom theme is designed around your products and customers, built with Shopify’s Online Store 2.0 sections, and kept lean so it loads fast. Your team gets the freedom to build new pages without asking a developer.',
      ],
      facts: [
        ['Mobile first', 'designed and tested on phones before desktop'],
        ['Every section', 'editable in the Shopify theme editor'],
        ['Fast', 'only the code your store needs'],
        ['You own it', 'the theme and design files are yours'],
      ],
    },
    benefits: {
      h: ['Why invest', 'in design.'],
      items: [
        { t: 'Stand out', d: 'A store that looks like your brand earns trust in the first few seconds, before anyone reads a word.' },
        { t: 'Sell more on mobile', d: 'Most shoppers browse on phones. Thumb-friendly layouts, sticky add to cart and fast images make the difference.' },
        { t: 'Faster pages', d: 'A lean theme without unused features loads faster, which helps conversion and SEO.' },
        { t: 'Freedom for your team', d: 'Flexible sections let marketing launch campaigns and landing pages on their own.' },
      ],
    },
    why: { h: ['Designers and developers', 'in the same room.'], p: 'Our designers know Shopify’s limits and our developers care about details, so what you approve in design is what ships.', points: WHY_POINTS },
    services: {
      h: ['Everything in a', 'store design project.'],
      note: 'Choose a full custom theme or a refresh of the theme you already have.',
      items: [
        { t: 'Research and UX', d: 'We study your customers, analytics and competitors to find what the store needs to do better.' },
        { t: 'Brand and visual design', d: 'Typography, colour, photography direction and components that feel like your brand.' },
        { t: 'Custom theme development', d: 'A theme built on Online Store 2.0, with sections and blocks for every layout you need.' },
        { t: 'Theme refresh', d: 'Keep your theme and fix what holds it back: speed, mobile layout, product pages and checkout flow.' },
        { t: 'Product page design', d: 'Galleries, size guides, bundles, reviews and delivery info arranged to answer questions before they’re asked.', href: serviceHref('conversion-optimisation') },
        { t: '3D and interactive', d: '3D viewers, configurators and AR for products shoppers want to see from every angle.', href: serviceHref('3d-shopify-stores') },
        { t: 'Speed and accessibility', d: 'Lean code, optimised images and accessible markup from the start.', href: serviceHref('speed-optimisation') },
        { t: 'Training and handover', d: 'A walkthrough of the theme editor and a guide for your team.' },
      ],
    },
    lead: { t: 'Redesign or refresh?', d: 'Send us your store. A Claraverse lead tells you whether a refresh will do or a new theme is worth it.', cta: 'Get a design review' },
    projects: ['imperial-knots', 'weavers2buyers'],
    tool: { key: 'theme-tuner', cta: 'Try the theme tuner', eyebrow: 'THEME TUNER', h: ['One theme,', 'many looks.'], p: 'Change the mood, layout and sections to see how a custom theme adapts. Your team gets the same controls in the theme editor.' },
    guide: {
      h: ['The Shopify store', 'design guide.'],
      intro: 'Good store design is less about decoration and more about answering a shopper’s questions in the right order. Here is how we approach it.',
      sections: [
        { h: 'Custom theme or premium theme?', p: ['A premium theme from the Shopify Theme Store is a good choice for new brands: it is affordable, tested and quick to launch. A custom theme makes sense when your brand, products or content need layouts a template can’t do, or when your theme is slowed down by features and apps you don’t use.'] },
        {
          h: 'What every product page needs',
          list: ['Clear photos and video: several angles, scale and close-ups', 'Price and offers: visible without scrolling, including any discount', 'Delivery and returns: dates, costs and policy near the button', 'Size and fit: guides, model details or a fit finder', 'Reviews: ratings near the title, full reviews below', 'Trust: payment options, COD and secure checkout'],
        },
        { h: 'Designing for mobile first', p: ['Most Indian D2C traffic comes from phones. We design every page at phone width first: thumb-friendly buttons, a sticky add to cart, short forms and images sized for mobile data. Desktop gets more room, not more features.'] },
        { h: 'Keeping it fast', p: ['Every section, font and app adds weight. We use system-friendly fonts, size images for each screen, load scripts only where they are used and replace heavy apps with theme code when it’s simpler.'] },
        { h: 'Making it easy to edit', p: ['Online Store 2.0 lets you build pages from sections and blocks. We design a library of sections for your brand, so your team can launch a campaign page in an afternoon, in your style, without a developer.'] },
      ],
    },
    steps: { h: ['From first sketch', 'to a live store.'], items: BUILD_STEPS },
    faqTitle: ['Store design questions,', 'answered.'],
    faqs: [
      { q: 'Will a new theme hurt my SEO?', a: 'Not if URLs, content and structured data stay in place. We check titles, headings and redirects before launch.' },
      { q: 'Can you design for my existing theme?', a: 'Yes. A refresh keeps your theme and improves the pages that matter most, usually at a lower cost than a new build.' },
    ],
    audit: { label: 'store design', bullets: ['What your store does well and what holds it back', 'Mobile issues on your key pages', 'Refresh or rebuild, with reasons', 'A fixed quote and timeline'], challenges: ['Looks like a template', 'Poor mobile experience', 'Slow theme', 'Hard to edit'] },
  },

  'custom-apps': {
    crumb: 'Build',
    h1: ['Custom Shopify apps,', 'built for your workflow.'],
    lede: 'When no app does exactly what you need, we build one: Shopify Functions, checkout extensions, admin tools and integrations that fit your workflow and that you own.',
    cta: 'Scope my app',
    hero: {
      title: 'Your custom app',
      sub: 'Private app · Shopify',
      badge: 'You own it',
      rows: [
        ['Bundle discount', 'Shopify Function', 'Live'],
        ['Gift note at checkout', 'Checkout UI extension', 'Live'],
        ['Reorder screen', 'Admin app', 'Live'],
        ['Courier sync', 'Webhooks and API', 'Building'],
      ],
      card: { label: 'Built to last', items: ['Upgrade-safe', 'Loads only where used', 'Alerts if a sync fails'], pill: 'Your code, your app' },
      chip: 'Deployed to your store',
    },
    overview: {
      eyebrow: 'WHAT IS A CUSTOM APP',
      h: ['Software for the part of', 'your business that is unique.'],
      p: [
        'The Shopify App Store covers most needs. But every growing brand has a few things no public app does quite right: a pricing rule, a checkout step, a back-office task or a connection to an internal system.',
        'A custom app is built only for your store. It uses Shopify’s official building blocks, such as Functions, checkout and theme extensions, and the Admin API, so it keeps working as Shopify updates.',
      ],
      facts: [
        ['Functions', 'for discounts, delivery and payment rules'],
        ['Extensions', 'for checkout, theme and admin'],
        ['APIs', 'to connect any system with Shopify'],
        ['You own it', 'the code belongs to your business'],
      ],
    },
    benefits: {
      h: ['Why build', 'instead of buy.'],
      items: [
        { t: 'Exactly what you need', d: 'No workarounds, no paying for features you don’t use.' },
        { t: 'Fewer apps', d: 'One custom app can replace several paid apps and the scripts they add to your store.' },
        { t: 'Faster store', d: 'Code loads only where it is used, so pages stay quick.' },
        { t: 'An edge competitors can’t install', d: 'Your best ideas stay yours instead of sitting in a public app anyone can buy.' },
      ],
    },
    why: { h: ['Developers who think', 'about the business first.'], p: 'We start with the problem, not the code. If an existing app does the job, we tell you. If it doesn’t, we build the smallest thing that does.', points: WHY_POINTS },
    services: {
      h: ['What we build', 'on Shopify.'],
      note: 'Every build includes documentation, monitoring and a handover, so it never becomes a black box.',
      items: [
        { t: 'Shopify Functions', d: 'Custom discounts, bundles, delivery and payment rules, and cart and checkout validation.' },
        { t: 'Checkout UI extensions', d: 'Fields, messages, upsells and gift options inside Shopify’s checkout.', href: serviceHref('shopify-plus') },
        { t: 'Theme app extensions', d: 'App blocks your team can place on any page in the theme editor.' },
        { t: 'Admin apps', d: 'Screens and actions inside Shopify admin for tasks your team does by hand today.' },
        { t: 'Integrations', d: 'Connections to ERP, warehouse, courier, CRM and internal tools.', href: serviceHref('erp-integration') },
        { t: 'Configurators and calculators', d: 'Product builders, size finders and quote tools on the storefront.', href: serviceHref('3d-shopify-stores') },
        { t: 'Scripts to Functions', d: 'Shopify Scripts stopped running on 30 June 2026. We rebuild their logic as Functions.' },
        { t: 'App maintenance', d: 'We keep your app updated with each Shopify API version.', href: serviceHref('store-maintenance') },
      ],
    },
    lead: { t: 'Not sure if you need a custom app?', d: 'Describe the problem. A Claraverse lead tells you if an existing app can do it, or what we would build.', cta: 'Describe my problem' },
    projects: ['indian-supplement-brand', 'weavers2buyers'],
    tool: { key: 'build-picker', cta: 'Find my build', eyebrow: 'BUILD PICKER', h: ['Which kind of app', 'do you need?'], p: 'Answer three questions to see which Shopify building block fits your idea.' },
    guide: {
      h: ['The custom Shopify', 'app guide.'],
      intro: 'Shopify gives developers several ways to extend a store. Picking the right one decides how fast, safe and future-proof your feature will be.',
      sections: [
        {
          h: 'Public apps, custom apps and extensions',
          table: {
            head: ['Type', 'What it is', 'Best for'],
            rows: [
              ['Public app', 'An app from the Shopify App Store', 'Common needs, quick to install'],
              ['Custom app', 'An app built for one store or organisation', 'Unique workflows and integrations'],
              ['Shopify Function', 'Your logic inside Shopify’s backend', 'Discounts, delivery, payments, validation'],
              ['Checkout UI extension', 'Your UI inside checkout', 'Fields, messages, upsells'],
              ['Theme app extension', 'Blocks your team places in the theme', 'Storefront features'],
            ],
          },
        },
        { h: 'Moving from Shopify Scripts to Functions', p: ['Shopify Scripts, which Plus stores used for custom discounts, shipping and payment rules, could not be created or edited after 15 April 2026 and stopped running on 30 June 2026. Shopify Functions replace them. If your checkout behaves differently since then, a Script was probably doing the work. We rebuild that logic as Functions.'] },
        {
          h: 'How we keep apps reliable',
          list: ['Versioned APIs: updated before each Shopify API version is retired', 'Monitoring: alerts when a webhook or sync fails', 'Retries: failed jobs try again before anyone is woken up', 'Documentation: so any developer can take over'],
        },
        { h: 'What a custom app costs to run', p: ['Most custom apps run on low-cost cloud hosting, and Functions run on Shopify itself. You pay for the build, a small hosting bill and maintenance as Shopify’s APIs change, usually less than the monthly fees of the apps it replaces.'] },
      ],
    },
    steps: { h: ['From idea', 'to a working app.'], items: BUILD_STEPS },
    faqTitle: ['Custom app questions,', 'answered.'],
    faqs: [
      { q: 'Do I need Shopify Plus for a custom app?', a: 'No. Custom apps and most Functions work on every plan. Some checkout customisations, such as checkout UI extensions inside the checkout steps, need Shopify Plus.' },
      { q: 'Can you take over an app another agency built?', a: 'Yes. We review the code, document it and tell you what needs fixing before we take responsibility for it.' },
    ],
    audit: { label: 'custom app', bullets: ['Whether an existing app can do the job', 'The right Shopify building block for your idea', 'Apps you could replace', 'A fixed quote and timeline'], challenges: ['No app does it', 'Too many apps', 'Scripts stopped working', 'Manual work in admin'] },
  },

  'headless-hydrogen': {
    crumb: 'Build',
    h1: ['Headless Shopify,', 'built with Hydrogen.'],
    lede: 'For brands that need total design freedom, rich content and app-like speed. We build headless storefronts with Hydrogen and Oxygen, with Shopify still running products, checkout and orders.',
    cta: 'Talk about headless',
    hero: {
      title: 'Headless storefront',
      sub: 'Hydrogen on Oxygen',
      badge: 'React Router',
      rows: [
        ['Storefront', 'Custom React front end', 'Live'],
        ['Content', 'Sanity or Contentful', 'Connected'],
        ['Commerce', 'Shopify Storefront API', 'Connected'],
        ['Checkout', 'Shopify Checkout', 'Connected'],
      ],
      card: { label: 'Still in Shopify', items: ['Products and stock', 'Orders and customers', 'Checkout and payments'], pill: 'One admin for your team' },
      chip: 'Deployed at the edge',
    },
    overview: {
      eyebrow: 'WHAT IS HEADLESS',
      h: ['A custom front end,', 'with Shopify behind it.'],
      p: [
        'In a normal Shopify store, the theme and the commerce engine come together. Headless separates them: Shopify still runs products, stock, checkout and orders, while the storefront is a custom app that talks to Shopify through its APIs.',
        'Hydrogen is Shopify’s framework for headless storefronts, built on React Router. Oxygen is Shopify’s global hosting for Hydrogen, included at no extra charge on paid plans.',
      ],
      facts: [
        ['Hydrogen', 'Shopify’s React framework for storefronts'],
        ['Oxygen', 'hosting included on paid Shopify plans'],
        ['Any CMS', 'Sanity, Contentful or Shopify metaobjects'],
        ['Shopify Checkout', 'kept for speed and trust'],
      ],
      note: 'Hydrogen and Oxygen details from shopify.dev, 2026.',
    },
    benefits: {
      h: ['When headless', 'pays off.'],
      items: [
        { t: 'Total design freedom', d: 'Any layout, animation or interaction, without working around theme limits.' },
        { t: 'Rich content', d: 'Editorial, lookbooks and guides from a CMS built for content teams.' },
        { t: 'App-like speed', d: 'Server rendering at the edge and smart caching make pages feel instant.' },
        { t: 'One back end, many fronts', d: 'Web, apps, kiosks and new brands all run on the same Shopify store.' },
      ],
    },
    why: { h: ['Honest about', 'when not to go headless.'], p: 'Headless costs more to build and to run. We recommend it only when the gain is clear, and we tell you when a great theme will do the job.', points: WHY_POINTS },
    services: {
      h: ['Everything in a', 'headless build.'],
      note: 'We plan the architecture first, so the store stays fast and your team can still run it day to day.',
      items: [
        { t: 'Architecture and CMS choice', d: 'Hydrogen, hosting, CMS and search planned around your content and team.' },
        { t: 'Hydrogen storefront', d: 'A custom React storefront using Shopify’s Storefront API and Hydrogen components.' },
        { t: 'CMS integration', d: 'Sanity, Contentful or Shopify metaobjects, so editors publish without developers.' },
        { t: 'Search and filtering', d: 'Fast product search and filters with Shopify’s APIs or a dedicated search service.' },
        { t: 'Shopify Checkout', d: 'Customers check out on Shopify’s checkout, with your branding and extensions.', href: serviceHref('shopify-plus') },
        { t: 'Analytics and tracking', d: 'Shopify analytics and consent-aware tracking set up from day one.' },
        { t: 'Performance', d: 'Caching, streaming and image optimisation tuned for Core Web Vitals.', href: serviceHref('speed-optimisation') },
        { t: 'Support after launch', d: 'Hydrogen updates, new features and monitoring.', href: serviceHref('store-maintenance') },
      ],
    },
    lead: { t: 'Theme or headless?', d: 'Tell us what you want the store to do. A Claraverse lead gives you an honest recommendation, and the cost of each path.', cta: 'Get an honest answer' },
    projects: ['imperial-knots', 'indian-supplement-brand'],
    tool: { key: 'headless-score', cta: 'Do I need headless?', eyebrow: 'HEADLESS CHECK', h: ['Do you really', 'need headless?'], p: 'Tick what sounds like your brand. Our answer updates as you go.' },
    guide: {
      h: ['The headless Shopify', 'guide.'],
      intro: 'Headless is a powerful option and an expensive one. This guide covers what it is, when it is worth it and how a Hydrogen build works.',
      sections: [
        {
          h: 'Theme or headless: the trade-offs',
          table: {
            head: ['', 'Theme (Online Store 2.0)', 'Headless (Hydrogen)'],
            rows: [
              ['Design freedom', 'High, within sections', 'Total'],
              ['Editing', 'Theme editor', 'Your CMS'],
              ['Apps', 'Most work out of the box', 'Need API-based setup'],
              ['Build cost', 'Lower', 'Higher'],
              ['Running cost', 'Lower', 'Developers needed to maintain'],
              ['Best for', 'Most brands', 'Content-rich or multi-front brands'],
            ],
          },
        },
        { h: 'What Hydrogen and Oxygen are', p: ['Hydrogen is Shopify’s set of components, utilities and patterns for building storefronts with React Router. Oxygen is Shopify’s serverless hosting for Hydrogen, running close to shoppers worldwide. Oxygen is available at no extra charge on paid Shopify plans.'] },
        { h: 'Choosing a CMS', p: ['Shopify metaobjects are enough for many stores and keep everything in one admin. Sanity and Contentful suit teams that publish a lot of editorial content, need workflows and previews, or run content across several sites.'] },
        {
          h: 'What changes for apps',
          p: ['Theme apps inject code into your theme, which a headless store doesn’t have. Apps with APIs, such as reviews, subscriptions and loyalty, work through those APIs instead. Check each app you rely on before you commit to headless.'],
        },
        { h: 'Is headless faster?', p: ['It can be, but it isn’t automatic. A well-built Hydrogen store with caching and streaming feels instant. A poorly built one can be slower than a good theme. Speed comes from the build, not the label.'] },
      ],
    },
    steps: { h: ['From architecture', 'to launch.'], items: BUILD_STEPS },
    compare: {
      eyebrow: 'COMPARE',
      h: ['Hydrogen or another', 'headless framework?'],
      p: 'Shopify works with any front end. Hydrogen is the shortest path for Shopify-first brands.',
      cols: ['Hydrogen + Oxygen', 'Next.js or another framework'],
      rows: [
        ['Shopify features', 'Built-in components and cart helpers', 'Built by your team'],
        ['Hosting', 'Oxygen, included on paid plans', 'Your hosting provider, billed separately'],
        ['Flexibility', 'High', 'Highest'],
        ['Best for', 'Shopify-first brands', 'Sites where commerce is one part of many'],
      ],
    },
    faqTitle: ['Headless questions,', 'answered.'],
    faqs: [
      { q: 'Do I need Shopify Plus for headless?', a: 'No. Hydrogen and Oxygen work on paid Shopify plans. Shopify Plus adds things like more headless storefronts and higher API limits, which large brands often need.' },
      { q: 'Can we go headless for part of the store?', a: 'Yes. Some brands run a headless content or campaign area alongside a normal theme. It can be a good first step.' },
    ],
    audit: { label: 'headless', bullets: ['Whether headless is worth it for you', 'The right CMS and architecture', 'Apps that would need changes', 'A fixed quote and timeline'], challenges: ['Theme limits our design', 'Lots of content', 'Several brands or apps', 'Speed'] },
  },
};
