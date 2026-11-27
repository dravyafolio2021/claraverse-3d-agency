/**
 * Work and case studies. Client entries describe only what we do for the brand; numbers are added once a client signs off on them.
 * Concept entries are our own concept stores and say so.
 */

export type ProjectCategory = 'Fashion' | 'Beauty' | 'Supplements' | 'Petcare' | 'Home & decor';

export type Project = {
  slug: string;
  kind: 'client' | 'concept';
  category: ProjectCategory;
  /** Card */
  label: string;
  cardTitle: string;
  cardSummary: string;
  pill: string;
  background: string;
  /** Case study */
  headline: [string, string];
  intro: string;
  meta: { label: string; value: string }[];
  services: string[];
  challenge: { title: string; body: string[] };
  solution: { title: string; steps: { title: string; body: string }[] };
  result: { title: string; body: string[] };
  seo: { title: string; description: string };
};

export const projects: Project[] = [
  {
    slug: 'indian-supplement-brand',
    kind: 'client',
    category: 'Supplements',
    label: 'SUPPLEMENTS · CLIENT',
    cardTitle: 'Indian supplement brand: store and growth retainer',
    cardSummary: 'A calm, science-led supplement store with subscriptions and a full growth programme.',
    pill: 'Full retainer · Shopify',
    background: 'radial-gradient(120% 90% at 30% 10%, #3C6A2A 0%, #1B3A14 60%, #0C1A0F 100%)',
    headline: ['An Indian supplement brand,', 'built for repeat customers.'],
    intro: 'We run the brand’s Shopify store end to end: design, development, subscriptions and growth. The goal is simple, turn first orders into daily habits.',
    meta: [
      { label: 'INDUSTRY', value: 'Supplements' },
      { label: 'MARKET', value: 'India' },
      { label: 'ENGAGEMENT', value: 'Full retainer' },
      { label: 'PLATFORM', value: 'Shopify' },
    ],
    services: ['Store design & development', 'Subscriptions & bundles', 'Product page storytelling', 'Conversion optimisation', 'Performance marketing', 'Email & WhatsApp flows', 'Ongoing store management'],
    challenge: {
      title: 'Great products. A store that sold them once.',
      body: [
        'Supplements only work when people keep taking them, but the old store treated every order as a one-off. Product pages were thin, routines were hard to understand and there was no easy way to subscribe.',
        'The team was also spending hours every week on stock checks, order questions and campaign updates, time that should have gone into the brand.',
      ],
    },
    solution: {
      title: 'A store designed around the daily routine.',
      steps: [
        { title: 'Routine-first store design', body: 'Products grouped by morning, night and goal, with clear dosage and ingredient stories on every page.' },
        { title: 'Subscriptions and bundles', body: 'Subscribe-and-save on every product, plus bundles that make a full routine one click away.' },
        { title: 'Growth on autopilot', body: 'Email and WhatsApp flows for reorders and reminders, with performance ads tuned every week.' },
        { title: 'AI agents behind the scenes', body: 'Agents watch stock, answer common questions and flag what moved revenue, so the team can focus on product.' },
      ],
    },
    result: {
      title: 'From one-off orders to a routine customers keep.',
      body: [
        'Customers now understand what to take and when, and more of them come back on a subscription instead of reordering by chance.',
        'The brand has one partner for its store, growth and day-to-day running, and a store that keeps improving every month.',
      ],
    },
    seo: { title: 'Indian supplement brand on Shopify | Claraverse case study', description: 'How Claraverse runs a supplement brand’s Shopify store end to end: routine-first design, subscriptions, growth and AI agents.' },
  },
  {
    slug: 'weavers2buyers',
    kind: 'client',
    category: 'Fashion',
    label: 'FASHION · CLIENT',
    cardTitle: 'Weavers2Buyers: ethnic wear on Shopify',
    cardSummary: 'Handwoven ethnic wear sold direct, with lean, high-return ad campaigns.',
    pill: 'Shopify · Performance ads',
    background: 'radial-gradient(120% 90% at 70% 0%, #7A3E2A 0%, #3A1D14 60%, #1A0D09 100%)',
    headline: ['Weavers2Buyers,', 'handwoven wear sold direct.'],
    intro: 'Weavers2Buyers sells handwoven ethnic wear on Shopify. We look after the store and run its performance ads, with every rupee of spend working hard.',
    meta: [
      { label: 'INDUSTRY', value: 'Fashion' },
      { label: 'MARKET', value: 'India' },
      { label: 'ENGAGEMENT', value: 'Store & ads' },
      { label: 'PLATFORM', value: 'Shopify' },
    ],
    services: ['Store fixes & merchandising', 'Product page improvements', 'Meta sales campaigns', 'Audience & creative testing', 'Campaign reporting'],
    challenge: {
      title: 'Beautiful products. A tight ad budget.',
      body: [
        'Handwoven pieces need room to show their detail, and a small brand cannot afford ads that only buy clicks.',
        'Prices are set by the brand, so every gain had to come from the store experience and from smarter targeting.',
      ],
    },
    solution: {
      title: 'A cleaner store and focused campaigns.',
      steps: [
        { title: 'Store clean-up', body: 'Collections, product pages and checkout tidied so the path from ad to order is short and clear.' },
        { title: 'Focused targeting', body: 'Sales campaigns aimed at the shoppers most likely to buy, starting with best-selling styles such as kaftans.' },
        { title: 'Test, then scale', body: 'Small creative and audience tests first, with budget moved only to what earns its keep.' },
        { title: 'Plain reporting', body: 'Simple updates on spend, orders and next steps, so the brand always knows where its money goes.' },
      ],
    },
    result: {
      title: 'A store and ad setup built to grow with the brand.',
      body: [
        'The brand has a store that shows its craft properly and campaigns it can grow with confidence as results come in.',
      ],
    },
    seo: { title: 'Weavers2Buyers on Shopify | Claraverse case study', description: 'How Claraverse looks after Weavers2Buyers’ Shopify store and runs lean Meta sales campaigns for handwoven ethnic wear.' },
  },
  {
    slug: 'imperial-knots',
    kind: 'client',
    category: 'Home & decor',
    label: 'HOME & DECOR · CLIENT',
    cardTitle: 'Imperial Knots: rugs store and SEO',
    cardSummary: 'A long-running SEO programme for a handmade rug brand, with a new store in the works.',
    pill: 'SEO retainer · Store build',
    background: 'radial-gradient(120% 90% at 30% 0%, #5A4A36 0%, #2A2219 60%, #15110C 100%)',
    headline: ['Imperial Knots,', 'handmade rugs found by search.'],
    intro: 'We have worked with Imperial Knots for years, from their first Shopify build to an ongoing SEO programme. A new store is now in the works.',
    meta: [
      { label: 'INDUSTRY', value: 'Home & decor' },
      { label: 'PARTNERSHIP', value: 'Multi-year' },
      { label: 'ENGAGEMENT', value: 'SEO retainer & store build' },
      { label: 'PLATFORM', value: 'Shopify' },
    ],
    services: ['Shopify store build', 'SEO retainer', 'Product page optimisation for search and AI answers', 'Site speed work', 'Ongoing store fixes'],
    challenge: {
      title: 'Rugs people search for. Pages they never found.',
      body: [
        'Rug buyers research for weeks before they order, and most of that research starts on search. Product pages need to answer their questions and load fast.',
        'The brand wanted steady, compounding traffic rather than one-off campaigns.',
      ],
    },
    solution: {
      title: 'Search as an ongoing programme, not a project.',
      steps: [
        { title: 'Technical foundations', body: 'Site structure, indexing and speed checked and fixed across the store.' },
        { title: 'Pages that answer questions', body: 'Product and collection pages written around what buyers ask about size, material and care.' },
        { title: 'Ready for AI answers', body: 'Content structured so search engines and AI assistants can quote it accurately.' },
        { title: 'Monitor and improve', body: 'Rankings and traffic reviewed every month, with fixes made as they come up.' },
      ],
    },
    result: {
      title: 'A long-term partner for search and the next store.',
      body: [
        'Imperial Knots now has an SEO programme that keeps improving, and a new Shopify store being built on the same foundations.',
      ],
    },
    seo: { title: 'Imperial Knots rugs on Shopify | Claraverse case study', description: 'How Claraverse runs an ongoing SEO programme for Imperial Knots, a handmade rug brand on Shopify, with a new store in the works.' },
  },
  {
    slug: 'form',
    kind: 'concept',
    category: 'Fashion',
    label: 'FASHION · CONCEPT',
    cardTitle: 'form: an editorial take on everyday essentials',
    cardSummary: 'A quiet product grid with strong type and room for campaigns.',
    pill: 'Concept store · Fashion',
    background: 'linear-gradient(160deg,#d8c6a9,#c2a984 60%,#b09370)',
    headline: ['form,', 'everyday essentials, reimagined.'],
    intro: 'form is one of our concept stores: an editorial fashion shop where campaigns get room to breathe without burying the products.',
    meta: [
      { label: 'INDUSTRY', value: 'Fashion' },
      { label: 'TYPE', value: 'Concept store' },
      { label: 'FOCUS', value: 'Editorial design' },
      { label: 'PLATFORM', value: 'Shopify' },
    ],
    services: ['Editorial store design', 'Collection storytelling', 'Size and fit guidance', 'Fast drop pages'],
    challenge: {
      title: 'Campaign looks. Shop-first pages.',
      body: ['Fashion brands want their stores to feel like a lookbook, but shoppers still need to find their size and buy quickly.'],
    },
    solution: {
      title: 'A lookbook that sells.',
      steps: [
        { title: 'A quiet product grid', body: 'Strong type and generous space let the product photography lead.' },
        { title: 'Clear hierarchy', body: 'Size, colour and imagery sit in a clear relationship on every page.' },
        { title: 'Room for campaigns', body: 'Editorial blocks slot between products without pushing them down the page.' },
        { title: 'Drops made easy', body: 'Launch pages that are quick to build and quick to load on a busy release day.' },
      ],
    },
    result: {
      title: 'A pattern we bring to fashion builds.',
      body: ['The ideas tested in form shape the fashion stores we design for clients.'],
    },
    seo: { title: 'form concept store | Claraverse', description: 'form, a Claraverse concept store: an editorial Shopify fashion shop for everyday essentials.' },
  },
  {
    slug: 'ritual',
    kind: 'concept',
    category: 'Beauty',
    label: 'BEAUTY · CONCEPT',
    cardTitle: 'ritual: a calmer way to shop skincare',
    cardSummary: 'Routines built step by step, with refills where the decision happens.',
    pill: 'Concept store · Beauty',
    background: 'linear-gradient(160deg,#d3c6b6,#b3a18c 60%,#9a8671)',
    headline: ['ritual,', 'a calmer way to shop skincare.'],
    intro: 'ritual is one of our concept stores: a mobile-first skincare shop that slows the pace without slowing the sale.',
    meta: [
      { label: 'INDUSTRY', value: 'Beauty' },
      { label: 'TYPE', value: 'Concept store' },
      { label: 'FOCUS', value: 'Routine builder' },
      { label: 'PLATFORM', value: 'Shopify' },
    ],
    services: ['Mobile-first store design', 'Routine builder', 'Ingredient storytelling', 'Refills and subscriptions'],
    challenge: {
      title: 'Too many products. Not enough guidance.',
      body: ['Skincare shoppers want a routine, not a catalogue, and most of them shop on their phones.'],
    },
    solution: {
      title: 'Routines, step by step.',
      steps: [
        { title: 'Routine builder', body: 'Shoppers build a morning and evening routine one step at a time.' },
        { title: 'Ingredients explained', body: 'What each product does and how to use it, right where the choice is made.' },
        { title: 'Refills in reach', body: 'Refills and subscriptions offered at the moment a product runs low.' },
        { title: 'Made for phones', body: 'Every page designed for one-handed shopping first.' },
      ],
    },
    result: {
      title: 'A pattern we bring to beauty builds.',
      body: ['The ideas tested in ritual shape the beauty stores we design for clients.'],
    },
    seo: { title: 'ritual concept store | Claraverse', description: 'ritual, a Claraverse concept store: a calmer, routine-led way to shop skincare on Shopify.' },
  },
  {
    slug: 'tend',
    kind: 'concept',
    category: 'Supplements',
    label: 'SUPPLEMENTS · CONCEPT',
    cardTitle: 'tend: wellness that’s easy to keep',
    cardSummary: 'Bundles and subscribe-and-save in a warm, uncluttered shop.',
    pill: 'Concept store · Wellness',
    background: 'linear-gradient(160deg,#d3e0c4,#aac391 60%,#8fb078)',
    headline: ['tend,', 'wellness that’s easy to keep.'],
    intro: 'tend is one of our concept stores: a warm, uncluttered wellness shop where first-time buyers choose with confidence and regulars reorder in a tap.',
    meta: [
      { label: 'INDUSTRY', value: 'Supplements' },
      { label: 'TYPE', value: 'Concept store' },
      { label: 'FOCUS', value: 'Subscribe & save' },
      { label: 'PLATFORM', value: 'Shopify' },
    ],
    services: ['Store design', 'Bundles', 'Subscribe-and-save', 'Plain-language product guidance'],
    challenge: {
      title: 'Easy to start. Hard to keep going.',
      body: ['Wellness works when it becomes a habit, but most stores make every reorder feel like a fresh purchase.'],
    },
    solution: {
      title: 'Built for the second order.',
      steps: [
        { title: 'Plain-language guidance', body: 'Simple answers to what to take, when and why.' },
        { title: 'Bundles', body: 'Starter bundles that make the first choice easy.' },
        { title: 'Subscribe and save', body: 'Subscriptions on every product, easy to pause or change.' },
        { title: 'One-tap reorders', body: 'Returning customers reorder from their account in a tap.' },
      ],
    },
    result: {
      title: 'A pattern we bring to wellness builds.',
      body: ['The ideas tested in tend shape the supplement stores we design for clients.'],
    },
    seo: { title: 'tend concept store | Claraverse', description: 'tend, a Claraverse concept store: bundles and subscribe-and-save in a warm, uncluttered wellness shop.' },
  },
  {
    slug: 'fetch',
    kind: 'concept',
    category: 'Petcare',
    label: 'PETCARE · CONCEPT',
    cardTitle: 'fetch: everything pets love, on schedule',
    cardSummary: 'Pet profiles and reorder reminders keep the bowl full.',
    pill: 'Concept store · Petcare',
    background: 'linear-gradient(160deg,#f6dd92,#efbd62 60%,#e4a64a)',
    headline: ['fetch,', 'everything pets love, on schedule.'],
    intro: 'fetch is one of our concept stores: a petcare shop where each pet’s profile shapes what it recommends and when it reminds you to reorder.',
    meta: [
      { label: 'INDUSTRY', value: 'Petcare' },
      { label: 'TYPE', value: 'Concept store' },
      { label: 'FOCUS', value: 'Auto-reorder' },
      { label: 'PLATFORM', value: 'Shopify' },
    ],
    services: ['Store design', 'Pet profiles', 'Personalised recommendations', 'Reorder reminders'],
    challenge: {
      title: 'Every pet is different. Most stores aren’t.',
      body: ['Pet parents buy the same food and treats again and again, and they hate running out.'],
    },
    solution: {
      title: 'A store that knows the pet.',
      steps: [
        { title: 'Pet profiles', body: 'Breed, age and size saved once and used on every visit.' },
        { title: 'Recommendations that fit', body: 'Products filtered to what suits each pet.' },
        { title: 'Reorder reminders', body: 'A nudge before the bowl runs low, timed to each pet’s usage.' },
        { title: 'Auto-reorder', body: 'Regular items delivered on a schedule that is easy to change.' },
      ],
    },
    result: {
      title: 'A pattern we bring to petcare builds.',
      body: ['The ideas tested in fetch shape the petcare stores we design for clients.'],
    },
    seo: { title: 'fetch concept store | Claraverse', description: 'fetch, a Claraverse concept store: pet profiles and reorder reminders on Shopify.' },
  },
];

export const projectCategories: ProjectCategory[] = ['Fashion', 'Beauty', 'Supplements', 'Petcare', 'Home & decor'];
export const projectHref = (slug: string) => `/work/${slug}`;
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
