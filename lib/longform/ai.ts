import type { Longform } from '../service-longform-types';
import { serviceHref } from '../site-data';
import { BUILD_STEPS } from './shared';

const AI_POINTS: [string, string][] = [
  ['You stay in charge', 'Agents act only within limits you set, and ask before anything touches money, prices or customers.'],
  ['Built on your data', 'Agents read your Shopify, ads and support data, so their work is about your store, not generic advice.'],
  ['One team', 'The people who build your store also set up and tune your agents.'],
];

export const AI: Record<string, Longform> = {
  'ai-agents': {
    crumb: 'Automate',
    h1: ['An AI agent team', 'for your Shopify store.'],
    lede: 'Agents that watch your sales, stock, ads and support around the clock. They handle the routine, flag what matters and ask you before anything important.',
    cta: 'Meet my agent team',
    hero: {
      title: 'Agent team',
      sub: 'Working on your store',
      badge: '4 agents',
      rows: [
        ['Stock watcher', 'Purchase order drafted', 'Ask'],
        ['Ad watcher', 'Weak ad set found', 'Ask'],
        ['Support agent', '38 replies today', 'Done'],
        ['Morning report', 'Sending at 8 am', 'Next'],
      ],
      card: { label: 'Needs you', items: ['Approve purchase order', 'Pause one ad set', 'Read the morning report'], pill: '2 minutes of your day' },
      chip: 'Running while you sleep',
    },
    overview: {
      eyebrow: 'WHAT IS AN AI AGENT',
      h: ['Software that does the work,', 'not just the talking.'],
      p: [
        'A chatbot answers questions. An agent takes actions: it reads your store data, decides what to do within rules you set, uses tools such as Shopify, your ad accounts or WhatsApp, and reports back.',
        'We set up a small team of agents, each with one job, clear limits and a human approval step for anything that matters. They run every day, so problems are caught early and routine work gets done without your team.',
      ],
      facts: [
        ['24/7', 'watching sales, stock, ads and support'],
        ['Your rules', 'limits and approvals you set'],
        ['Every action', 'logged so you can review it'],
        ['Your tools', 'Shopify, ads, email and WhatsApp'],
      ],
    },
    benefits: {
      h: ['What an agent team', 'takes off your plate.'],
      items: [
        { t: 'Catch problems early', d: 'Stock running out, ads overspending or a broken checkout get flagged within hours, not weeks.' },
        { t: 'Faster customer replies', d: 'Order status, delivery and product questions answered instantly from your data.' },
        { t: 'Less manual work', d: 'Reports, reorders, tagging and follow-ups happen on their own.' },
        { t: 'Better decisions', d: 'A short daily summary of what changed and what to do about it.' },
      ],
    },
    why: { h: ['Agents that know', 'Shopify stores.'], p: 'We build stores and grow them, so our agents are designed around the jobs that actually matter for an online brand.', points: AI_POINTS },
    services: {
      h: ['Agents we set up', 'for Shopify brands.'],
      note: 'Start with one agent, see the value, then add more.',
      items: [
        { t: 'Stock and reorder agent', d: 'Forecasts stock-outs, drafts purchase orders and waits for your approval.' },
        { t: 'Ad watcher', d: 'Checks Meta and Google results daily and recommends budget changes.', href: serviceHref('performance-marketing') },
        { t: 'Support agent', d: 'Answers order, delivery and product questions on WhatsApp, chat and email, and hands over to a person when needed.' },
        { t: 'Reporting agent', d: 'Daily and weekly summaries of sales, traffic, ads and stock.' },
        { t: 'Conversion agent', d: 'Watches product pages and checkout for drops and suggests tests.', href: serviceHref('conversion-optimisation') },
        { t: 'Catalogue agent', d: 'Writes and checks product descriptions, tags and SEO fields for your review.', href: serviceHref('ai-commerce') },
        { t: 'Store health agent', d: 'Monitors speed, broken links and errors, and opens a ticket when something breaks.', href: serviceHref('store-maintenance') },
        { t: 'Custom agents', d: 'For the job your team does by hand every week.' },
      ],
    },
    lead: { t: 'Which agent would help most?', d: 'Tell us where your team loses time. A Claraverse lead suggests the first agent to set up and what it would do.', cta: 'Find my first agent' },
    projects: ['indian-supplement-brand', 'weavers2buyers'],
    tool: { key: 'agent-run', cta: 'Watch an agent work', eyebrow: 'EXAMPLE RUN', h: ['Watch an agent', 'do its job.'], p: 'Pick an agent to see an example run, including the moment it asks for your approval.' },
    guide: {
      h: ['The AI agents', 'guide for Shopify.'],
      intro: 'AI agents are useful when they have a clear job, good data and firm limits. Here is how to set them up so they save time without creating risk.',
      sections: [
        { h: 'Agents, chatbots and automations', table: { head: ['', 'What it does', 'Example'], rows: [['Automation', 'Runs fixed rules', 'Tag customers who spend over ₹10,000'], ['Chatbot', 'Answers questions', 'Replies to “where is my order?”'], ['Agent', 'Decides and acts within limits', 'Notices low stock, drafts a reorder, asks you'] ] } },
        { h: 'Start with one clear job', p: ['The best first agent does a job your team already does by hand, every week, with clear inputs and outputs: a daily report, stock checks or order questions. Once it works, add the next one.'] },
        { h: 'Setting limits and approvals', list: ['Read-only first: agents start by watching and reporting', 'Small actions: tagging, drafting and replying from your data', 'Approval required: anything involving money, prices, refunds or customers', 'Full log: every action recorded and reversible where possible'] },
        { h: 'Data and privacy', p: ['Agents use only the access you grant, through official APIs. You can see and remove that access at any time. Customer data stays within the tools you already use, and we don’t use it for anything else.'] },
      ],
    },
    steps: { h: ['From first agent', 'to a full team.'], items: BUILD_STEPS },
    faqTitle: ['AI agent questions,', 'answered.'],
    faqs: [
      { q: 'Will agents replace my team?', a: 'No. They take the repetitive work, so your team can focus on customers, products and decisions.' },
      { q: 'What does an agent cost to run?', a: 'A set-up fee and a monthly fee that covers the AI usage, monitoring and improvements. We quote after we know which agents you need.' },
    ],
    audit: { label: 'AI agent', bullets: ['Where your team loses the most time', 'The first agent to set up', 'The limits and approvals it needs', 'A fixed quote and timeline'], challenges: ['Too much manual work', 'Slow support replies', 'Stock-outs', 'No time for reports'] },
  },

  'ai-commerce': {
    crumb: 'Automate',
    h1: ['Get found in ChatGPT', 'and AI search.'],
    lede: 'Shoppers now ask AI assistants what to buy. We make your Shopify catalogue clear, complete and trusted, so AI channels can find your products, understand them and recommend them.',
    cta: 'Get AI-ready',
    hero: {
      title: 'AI readiness',
      sub: 'Your Shopify catalogue',
      badge: 'Example',
      rows: [
        ['Product data', 'Sizes, materials, ingredients', 'Complete'],
        ['Policies', 'Delivery, returns, COD', 'Complete'],
        ['Reviews and proof', 'Linked and structured', 'Complete'],
        ['AI channels', 'Agentic storefronts', 'Setting up'],
      ],
      card: { label: 'Answers AI can give', items: ['Price and sizes', 'Who it suits', 'Delivery date'], pill: 'From your own data' },
      chip: 'Recommended in an AI answer',
    },
    overview: {
      eyebrow: 'WHAT IS AI COMMERCE',
      h: ['The new shop window', 'is a conversation.'],
      p: [
        'Shoppers ask ChatGPT, Gemini, Copilot and Perplexity for product advice. These assistants recommend products they can read, understand and trust, and increasingly let people buy without leaving the chat.',
        'Shopify connects stores to these channels. In January 2026 it announced agentic storefronts, managed from Shopify admin, and the Universal Commerce Protocol, an open standard built with Google for AI agents to shop with any merchant. The work for brands is making their data ready.',
      ],
      facts: [
        ['Complete data', 'is what AI assistants recommend'],
        ['One admin', 'agentic channels managed in Shopify'],
        ['UCP', 'open standard for AI agents to buy'],
        ['Works for SEO', 'the same data helps search'],
      ],
      note: 'From Shopify’s announcement, January 2026.',
    },
    benefits: {
      h: ['Why it matters', 'now.'],
      items: [
        { t: 'Be in the answer', d: 'When an assistant suggests two or three products, you want one of them to be yours.' },
        { t: 'Fewer wrong buys', d: 'Clear data means shoppers get the right size and product, so fewer returns.' },
        { t: 'Better search too', d: 'The same structured data and content help Google and on-site search.' },
        { t: 'Early-mover advantage', d: 'Most catalogues aren’t ready yet. Brands that fix theirs now get recommended first.' },
      ],
    },
    why: { h: ['Product data is', 'where we start.'], p: 'AI channels reward clear, complete and honest product information. We fix the data first, then connect the channels.', points: AI_POINTS },
    services: {
      h: ['Everything in', 'AI commerce.'],
      note: 'Most of the work happens inside Shopify, so it also improves your store and SEO.',
      items: [
        { t: 'Catalogue audit', d: 'We check every product for missing sizes, materials, ingredients, care and use cases.' },
        { t: 'Product data clean-up', d: 'Metafields, variants, titles and descriptions made complete and consistent.' },
        { t: 'Policies and trust', d: 'Delivery, returns, COD and warranty written clearly so assistants can quote them.' },
        { t: 'Structured data', d: 'Product, offer, review and FAQ markup so machines understand your pages.', href: serviceHref('shopify-seo') },
        { t: 'Agentic channels', d: 'Setting up and managing Shopify’s AI channel connections as they roll out.' },
        { t: 'Answer content', d: 'Buying guides and FAQs that answer what shoppers actually ask.' },
        { t: 'On-site AI shopping', d: 'An assistant on your store that answers from your own catalogue.', href: serviceHref('ai-agents') },
        { t: 'Tracking AI traffic', d: 'Reporting on visits and sales that come from AI assistants.' },
      ],
    },
    lead: { t: 'What do AI assistants say about you?', d: 'We ask the assistants about your category and show you where you appear, and where you don’t.', cta: 'Check my brand' },
    projects: ['indian-supplement-brand', 'imperial-knots'],
    tool: { key: 'ask-store', cta: 'Ask an assistant', eyebrow: 'TRY IT', h: ['Same question,', 'different data.'], p: 'Pick a question and switch between basic and complete product data to see how the answer changes.' },
    guide: {
      h: ['The AI commerce', 'guide for Shopify.'],
      intro: 'AI shopping is new, but the rules for getting recommended are familiar: be clear, be complete and be trustworthy. Here is what that means for a Shopify store.',
      sections: [
        { h: 'How AI assistants choose products', p: ['Assistants match a shopper’s question to products whose data answers it: price, size, material, ingredients, who it suits and how fast it arrives. They also look for trust signals: reviews, clear policies and consistent information across the web.'] },
        { h: 'What complete product data looks like', list: ['Specific titles: what it is, for whom, key variant', 'Structured details: size, material, ingredients and care as metafields', 'Use cases: who it is for and when to use it', 'Policies: delivery times, returns and COD stated plainly', 'Proof: reviews, certificates and lab reports linked on the page'] },
        { h: 'Shopify’s agentic tools', p: ['Shopify’s agentic storefronts let merchants manage how their products appear in AI channels from Shopify admin. The Universal Commerce Protocol, co-developed with Google, gives AI agents a standard way to browse and buy from merchants. Availability varies by channel and country, and we set them up as they reach your market.'] },
        { h: 'Measuring AI traffic', p: ['AI assistants already send visits to stores, and some of those visits are tagged so you can see them in analytics. We set up reports so you can see which assistants send traffic and what it buys.'] },
      ],
    },
    steps: { h: ['From audit', 'to recommended.'], items: BUILD_STEPS },
    faqTitle: ['AI commerce questions,', 'answered.'],
    faqs: [
      { q: 'Can I pay to be recommended in ChatGPT?', a: 'Organic recommendations aren’t something you can buy. They come from clear data, good content and trust. Paid placements in AI channels may grow, and we’ll tell you when they make sense.' },
      { q: 'Does this work for Indian shoppers?', a: 'Yes. Indian shoppers use AI assistants too, and the data work also improves Google search and your on-site experience. Some AI buying features arrive in India later than the US; we set them up as they become available.' },
    ],
    audit: { label: 'AI commerce', bullets: ['How AI assistants describe your brand today', 'Gaps in your product data', 'Quick wins for policies and trust', 'A fixed quote and timeline'], challenges: ['Not showing in AI answers', 'Thin product data', 'Messy catalogue', 'Want to sell in AI chats'] },
  },
};
