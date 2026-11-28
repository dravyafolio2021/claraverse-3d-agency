import type { LFItem } from '../service-longform-types';

export const WHY_POINTS: [string, string][] = [
  ['End to end', 'Design, development, integrations and growth in one team, so nothing falls between agencies.'],
  ['Fixed price', 'Scope, timeline and price agreed before any work starts, with a weekly demo.'],
  ['AI built in', 'Agents for support, stock and reporting can run on your store from day one.'],
];

export const MIGRATE_STEPS: LFItem[] = [
  { t: 'Audit', d: 'We map your data, apps, integrations and URLs, and agree a fixed price.' },
  { t: 'Build', d: 'The new Shopify store is built and filled with your data while the old one keeps selling.' },
  { t: 'Test', d: 'You check products, orders, emails and redirects on the test store and sign off.' },
  { t: 'Launch', d: 'A final sync, the domain switch and close monitoring for the weeks after.' },
];

export const BUILD_STEPS: LFItem[] = [
  { t: 'Discover', d: 'A short workshop on goals, users and constraints, then a scoped, fixed-price plan.' },
  { t: 'Design', d: 'Wireframes and designs you review in the browser, on mobile first.' },
  { t: 'Build', d: 'Built in short cycles with a weekly demo on a preview store.' },
  { t: 'Launch and grow', d: 'Tested, launched and measured, with the next improvements planned.' },
];

export const GROW_STEPS: LFItem[] = [
  { t: 'Audit', d: 'We look at your store, data and tools to find the biggest opportunities.' },
  { t: 'Plan', d: 'A prioritised list of actions with expected impact and effort.' },
  { t: 'Ship', d: 'We make the changes, test them and measure the result.' },
  { t: 'Report', d: 'A monthly review of what worked, what didn’t and what comes next.' },
];
