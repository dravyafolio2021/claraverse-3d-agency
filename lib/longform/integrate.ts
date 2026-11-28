import type { Longform } from '../service-longform-types';
import { serviceHref } from '../site-data';
import { BUILD_STEPS, WHY_POINTS } from './shared';

export const INTEGRATE: Record<string, Longform> = {
  'erp-integration': {
    crumb: 'Integrate',
    h1: ['Shopify ERP integration,', 'one source of truth.'],
    lede: 'Connect Shopify to your ERP so stock, orders, prices and invoices stay in sync on their own. No spreadsheets, no copy-paste, no overselling.',
    cta: 'Connect my ERP',
    hero: {
      title: 'Sync status',
      sub: 'Shopify ↔ your ERP',
      badge: 'Live',
      rows: [
        ['Orders', 'Sales orders and invoices', 'Synced'],
        ['Stock', 'Every warehouse and store', 'Synced'],
        ['Prices', 'D2C and B2B price lists', 'Synced'],
        ['Refunds', 'Credit notes', 'Retrying'],
      ],
      card: { label: 'Today', items: ['Orders posted to ERP', 'Stock updated everywhere', 'Invoices created'], pill: 'No manual entry' },
      chip: 'Alert sent: 1 retry',
    },
    overview: {
      eyebrow: 'WHAT IS ERP INTEGRATION',
      h: ['Your store and your back office,', 'finally talking.'],
      p: [
        'An ERP runs the back office: stock, purchasing, finance and fulfilment. When it isn’t connected to Shopify, someone copies orders across, updates stock by hand and fixes the mistakes later.',
        'A Shopify ERP integration moves that data automatically, in real time or on a schedule. Orders flow into the ERP, stock and prices flow back to Shopify, and every team works from the same numbers.',
      ],
      facts: [
        ['Real time', 'or scheduled, to fit your volume'],
        ['Every location', 'stock synced across warehouses and stores'],
        ['Retries', 'and alerts when a system is down'],
        ['Any ERP', 'with an API, export or connector'],
      ],
    },
    benefits: {
      h: ['Why connect', 'your ERP.'],
      items: [
        { t: 'One set of prices', d: 'Change prices once in the ERP and they update on the store and in B2B catalogs.' },
        { t: 'Accurate data', d: 'No retyping means no typos, missing orders or wrong addresses.' },
        { t: 'Better customer experience', d: 'Correct stock, faster dispatch and accurate tracking.' },
        { t: 'Inventory you can trust', d: 'Stock across warehouses, stores and marketplaces in one view, with better forecasting.' },
        { t: 'Less manual work', d: 'Invoices, credit notes and stock updates happen on their own.' },
        { t: 'Ready to grow', d: 'More orders, channels and markets without more back-office staff.' },
      ],
    },
    why: { h: ['Integrations built', 'to survive bad days.'], p: 'Any integration works when everything is up. Ours are built for when something isn’t: retries, alerts and logs your team can read.', points: WHY_POINTS },
    services: {
      h: ['Everything in an', 'ERP integration.'],
      note: 'We work with the ERP you already have. You don’t need to change systems to connect them.',
      items: [
        { t: 'Data mapping workshop', d: 'Which system owns each piece of data, and how SKUs, tax, locations and customers match.' },
        { t: 'Order sync', d: 'Orders, payments, discounts and tax into the ERP as sales orders and invoices.' },
        { t: 'Inventory sync', d: 'Stock from every warehouse and store into Shopify locations.' },
        { t: 'Price and catalog sync', d: 'D2C prices and B2B price lists from the ERP.', href: serviceHref('shopify-plus') },
        { t: 'Fulfilment and tracking', d: 'Dispatch, tracking numbers and delivery status back to Shopify and the customer.' },
        { t: 'Returns and refunds', d: 'Credit notes and restocking handled in the right warehouse.' },
        { t: 'Monitoring and alerts', d: 'A dashboard of every sync, automatic retries and alerts to your team.' },
        { t: 'Marketplaces and POS', d: 'Amazon, Flipkart and in-store POS stock in the same flow.', href: serviceHref('custom-apps') },
      ],
    },
    lead: { t: 'Which ERP are you on?', d: 'Tell us your ERP and how you work today. A Claraverse lead suggests the right type of integration and what it would take.', cta: 'Map my integration' },
    projects: ['imperial-knots', 'indian-supplement-brand'],
    tool: { key: 'sync-flow', cta: 'Follow an order', eyebrow: 'FOLLOW THE DATA', h: ['One event,', 'every system.'], p: 'Pick an event to see how it moves between Shopify, the connector and your ERP.' },
    guide: {
      h: ['The Shopify ERP', 'integration guide.'],
      intro: 'An ERP integration is one of the highest-value projects a growing brand can do, and one of the easiest to get wrong. Here is how to plan it.',
      sections: [
        { h: 'What is an ERP?', p: ['ERP stands for enterprise resource planning: the system that runs stock, purchasing, finance, manufacturing and fulfilment. Indian brands often run Tally, Zoho Books or Zoho Inventory, SAP Business One or Microsoft Dynamics 365 Business Central; larger brands often run NetSuite or SAP.'] },
        {
          h: 'The types of ERP integration',
          table: {
            head: ['Type', 'How it works', 'Best for'],
            rows: [
              ['Native connector', 'A ready-made connector from the ERP or Shopify', 'Standard flows on popular ERPs'],
              ['Integration app', 'A third-party app that maps data between systems', 'Small to mid volumes, common ERPs'],
              ['iPaaS', 'A cloud integration platform, such as Celigo', 'Many systems, complex flows'],
              ['Custom integration', 'A connector built for your systems and rules', 'Unique processes, local ERPs such as Tally'],
            ],
          },
        },
        { h: 'Who needs an ERP integration?', list: ['Spreadsheets: you move orders or stock between systems by hand', 'Overselling: the store shows stock you don’t have', 'Slow dispatch: orders wait to be entered before they ship', 'Messy finance: invoices and refunds don’t match the store', 'Growth: more channels, warehouses or B2B customers are coming'] },
        { h: 'Common challenges, and how to avoid them', list: ['No data owner: decide which system owns each field before you build', 'Messy SKUs: clean and match product codes first', 'Edge cases: plan for partial refunds, exchanges, bundles and COD', 'Silent failures: insist on retries, logs and alerts', 'No long-term owner: agree who maintains it as systems change'] },
        { h: 'Real time or scheduled?', p: ['Stock and orders usually need to move within minutes. Prices, catalogue updates and finance data can often run every hour or overnight. We match each flow to how fast the business needs it, which keeps the integration reliable and costs down.'] },
      ],
    },
    steps: { h: ['From mapping', 'to live sync.'], items: BUILD_STEPS },
    faqTitle: ['ERP questions,', 'answered.'],
    faqs: [
      { q: 'Can you connect Tally to Shopify?', a: 'Yes. Tally doesn’t have a standard Shopify connector, so we use a proven integration tool or build a custom connector, depending on your version and volume.' },
      { q: 'Do I need a CRM as well as an ERP?', a: 'They do different jobs. The ERP runs stock and finance; the CRM runs customer relationships and marketing. Many brands connect both to Shopify.' },
    ],
    audit: { label: 'ERP integration', bullets: ['Your systems and data flows mapped', 'The right type of integration for your ERP', 'Edge cases to plan for', 'A fixed quote and timeline'], challenges: ['Manual order entry', 'Overselling', 'Finance mismatches', 'New warehouse or channel'] },
  },

  'crm-integration': {
    crumb: 'Integrate',
    h1: ['Shopify CRM integration,', 'every customer in view.'],
    lede: 'Connect Shopify to your CRM, email and WhatsApp tools, so every customer gets the right message at the right time, and your team sees the full story.',
    cta: 'Connect my CRM',
    hero: {
      title: 'Customer view',
      sub: 'Shopify + CRM + WhatsApp',
      badge: 'Unified',
      rows: [
        ['Orders and spend', 'From Shopify', 'Synced'],
        ['Email activity', 'Klaviyo flows', 'Synced'],
        ['WhatsApp chats', 'Interakt or WATI', 'Synced'],
        ['Support tickets', 'Helpdesk', 'Connecting'],
      ],
      card: { label: 'Automated', items: ['Welcome series', 'Cart recovery', 'Refill reminders'], pill: 'Right message, right time' },
      chip: 'Segment updated',
    },
    overview: {
      eyebrow: 'WHAT IS CRM INTEGRATION',
      h: ['Know every customer,', 'not just their last order.'],
      p: [
        'Your customer data is spread across Shopify, email, WhatsApp and support tools. Each one knows part of the story, so messages go out generic, and your team asks customers things you already know.',
        'A CRM integration brings it together: orders, browsing, messages and tickets on one profile. Segments update on their own, flows send at the right moment, and every team sees the same customer.',
      ],
      facts: [
        ['One profile', 'orders, messages and tickets together'],
        ['Live segments', 'that update as customers act'],
        ['Email + WhatsApp', 'flows in the channel each customer prefers'],
        ['Consent', 'respected across every channel'],
      ],
    },
    benefits: {
      h: ['Why connect', 'your CRM.'],
      items: [
        { t: 'More repeat orders', d: 'Reminders and offers based on what each customer bought and when.' },
        { t: 'Messages that feel personal', d: 'Content that matches the customer’s history, not a mass blast.' },
        { t: 'Better support', d: 'Agents see orders and past chats before they reply.' },
        { t: 'Clear reporting', d: 'See revenue from each flow, campaign and channel.' },
      ],
    },
    why: { h: ['Integration and marketing', 'in one team.'], p: 'We connect the tools and write the flows, so the integration actually turns into sales.', points: WHY_POINTS },
    services: {
      h: ['Everything in a', 'CRM integration.'],
      note: 'We work with Klaviyo, HubSpot, Zoho CRM, Salesforce, Interakt, WATI and more.',
      items: [
        { t: 'CRM selection', d: 'The right tool for your size, team and channels, if you don’t have one yet.' },
        { t: 'Data sync', d: 'Customers, orders, products and events synced from Shopify.' },
        { t: 'Segmentation', d: 'Segments by purchase, value, product and behaviour that update automatically.' },
        { t: 'Email flows', d: 'Welcome, browse and cart recovery, post-purchase, refill and win-back.' },
        { t: 'WhatsApp marketing', d: 'Order updates, cart recovery and broadcasts within WhatsApp’s rules.' },
        { t: 'Helpdesk integration', d: 'Orders and customer history inside your support tool.', href: serviceHref('ai-agents') },
        { t: 'B2B sales CRM', d: 'Leads, accounts and deals for wholesale teams, linked to Shopify B2B.', href: serviceHref('shopify-plus') },
        { t: 'Reporting', d: 'Revenue per flow and campaign, and customer lifetime value.', href: serviceHref('performance-marketing') },
      ],
    },
    lead: { t: 'Too many tools, not enough insight?', d: 'Tell us what you use today. A Claraverse lead maps how to connect it and the flows to start with.', cta: 'Map my tools' },
    projects: ['indian-supplement-brand', 'weavers2buyers'],
    tool: { key: 'one-customer', cta: 'Build a profile', eyebrow: 'ONE CUSTOMER', h: ['Connect a channel,', 'see more of the story.'], p: 'Switch on each source to see how the customer profile, segments and next message improve.' },
    guide: {
      h: ['The Shopify CRM', 'integration guide.'],
      intro: 'A CRM is only as useful as the data in it. Here is how to connect Shopify so your CRM drives repeat sales instead of collecting dust.',
      sections: [
        {
          h: 'Which CRM fits a Shopify brand?',
          table: {
            head: ['Tool', 'Best for', 'Channels'],
            rows: [
              ['Klaviyo', 'D2C email and SMS marketing', 'Email, SMS'],
              ['HubSpot', 'Brands with sales teams and content marketing', 'Email, sales pipeline'],
              ['Zoho CRM', 'Indian brands already on Zoho', 'Email, sales pipeline'],
              ['Interakt or WATI', 'WhatsApp-first marketing in India', 'WhatsApp'],
              ['Salesforce', 'Large teams with complex sales', 'Everything, at a cost'],
            ],
          },
        },
        { h: 'The flows to start with', list: ['Welcome: introduce the brand and the bestsellers', 'Cart and checkout recovery: on email and WhatsApp', 'Post-purchase: how to use it, then a review request', 'Refill or replenish: timed to when the product runs out', 'Win-back: for customers who haven’t ordered in a while'] },
        { h: 'WhatsApp, done properly', p: ['WhatsApp gets attention in India, which is why it needs care. Use approved templates, get clear opt-in, send fewer and more useful messages, and let customers stop easily. We set this up within WhatsApp Business rules.'] },
        { h: 'Consent and data', p: ['Every channel needs its own consent. We sync marketing preferences from Shopify, respect opt-outs across tools and keep only the data you need.'] },
      ],
    },
    steps: { h: ['From tools', 'to repeat orders.'], items: BUILD_STEPS },
    faqTitle: ['CRM questions,', 'answered.'],
    faqs: [
      { q: 'Can you migrate us from one email tool to another?', a: 'Yes. We move lists, consent, templates and flows, and warm up the new sending domain so emails keep landing in inboxes.' },
    ],
    audit: { label: 'CRM integration', bullets: ['Your tools and customer data mapped', 'Flows you’re missing', 'WhatsApp and email set-up checked', 'A fixed quote and timeline'], challenges: ['Low repeat orders', 'Data in too many tools', 'Starting WhatsApp', 'Choosing a CRM'] },
  },
};
