import type { Article } from '@heycora/sdk';

/**
 * Journal articles written into the site. They are merged with any articles published in Cora;
 * a Cora article with the same slug wins, so these can be moved into Cora later without breaking links.
 */

export const JOURNAL_CATEGORIES: Record<string, string> = {
  conversion: 'Conversion',
  growth: 'Growth',
  'ai-agents': 'AI agents',
  operations: 'Operations',
};

type Entry = Pick<Article, 'slug' | 'title' | 'excerpt' | 'body' | 'published_at' | 'author' | 'category'>;

const ENTRIES: Entry[] = [
  {
    slug: 'why-indian-shoppers-leave-at-checkout',
    title: 'Why Indian shoppers leave at checkout, and the fixes that work',
    excerpt: 'Most lost orders on Indian D2C stores happen in the last two steps. Here is what we check first, and the fixes that usually bring people back.',
    category: 'conversion',
    author: 'Claraverse team',
    published_at: '2026-11-24T10:00:00+05:30',
    body: `
<p>When a store tells us sales are flat, the first place we look is checkout. People who reach it have already chosen a product and decided to pay. Losing them there is the most expensive leak a store can have, and it is usually the cheapest one to fix.</p>
<h2>Shipping cost that appears too late</h2>
<p>The most common reason people leave is a surprise. A shopper sees one price on the product page and a higher one at the last step, once shipping or a COD fee is added. Even a small difference feels like a trick.</p>
<ul>
<li>Show the delivery charge, or the free-delivery threshold, on the product page and in the cart.</li>
<li>If you charge for cash on delivery, say so before checkout, not during it.</li>
<li>Show the final price, including tax, as early as you can.</li>
</ul>
<h2>Payment options that don’t match how people pay</h2>
<p>Indian shoppers expect UPI, and many still want cash on delivery for a first order with a new brand. If either is missing, or hidden under a generic “other methods” link, people leave.</p>
<ul>
<li>Put UPI first, with the apps people recognise.</li>
<li>Keep COD for first orders if your returns allow it, and nudge repeat buyers towards prepaid with a small, clear benefit.</li>
<li>Test the full payment flow on a mid-range Android phone, not only on a laptop.</li>
</ul>
<h2>Too many fields, asked at the wrong time</h2>
<p>Every extra field is another moment to change your mind. Ask for the phone number first, autofill the city and state from the pincode, and drop anything you don’t need to deliver the order.</p>
<blockquote>A good checkout feels boring. Nothing should make the shopper stop and think.</blockquote>
<h2>No answer to “when will it arrive?”</h2>
<p>A delivery date sells better than “ships in 3–5 days”. If you can check the pincode on the product page and show an estimated date, do it. It answers the last question in the shopper’s head before they pay.</p>
<h2>Where to start this week</h2>
<p>Place a test order yourself on your phone, on mobile data, as a new customer. Write down every moment you hesitated. That list, fixed in order, is usually worth more than a redesign.</p>
`,
  },
  {
    slug: 'subscriptions-for-d2c-brands',
    title: 'Subscriptions for D2C brands: what to set up first',
    excerpt: 'Subscriptions turn a good product into a routine. Here is the order we set them up in, so they help customers instead of trapping them.',
    category: 'growth',
    author: 'Claraverse team',
    published_at: '2026-11-17T10:00:00+05:30',
    body: `
<p>If your product runs out, supplements, skincare, coffee, pet food, a subscription is the most natural way to keep a customer. Done badly, it feels like a trap. Done well, it saves the customer a job.</p>
<h2>Start with the products people already reorder</h2>
<p>Look at your order history and find the products customers buy again on their own. Those are your first subscription products. Don’t offer subscriptions on everything on day one; it makes the choice harder.</p>
<h2>Make the benefit plain</h2>
<p>A shopper should understand the deal in one line: what they get, how often, and what they save. “Subscribe and save, delivered every 30 days, pause anytime” works better than a clever name for your plan.</p>
<ul>
<li>Offer a sensible default interval based on how long the product lasts.</li>
<li>Let people change the interval before they commit.</li>
<li>Keep the saving modest and consistent so your margin survives.</li>
</ul>
<h2>Make leaving easy</h2>
<p>This sounds backwards, but it is the most important step. Pausing, skipping or cancelling should take a few taps from the account page, with no phone call or email needed. Customers who know they can leave are far more willing to start.</p>
<blockquote>The best subscription is one the customer forgets is a subscription, because it simply arrives when they need it.</blockquote>
<h2>Remind before you charge</h2>
<p>Send a short reminder a few days before each renewal, by email or WhatsApp, with one-tap options to skip or change. It cuts complaints and failed payments, and it is a natural place to suggest an add-on.</p>
<h2>Bundles come next</h2>
<p>Once single-product subscriptions work, build a few bundles around a routine: a morning set, a starter kit. They make the first choice easier for new customers and raise the order value without a discount.</p>
`,
  },
  {
    slug: 'getting-products-recommended-by-chatgpt',
    title: 'Getting your products recommended by ChatGPT',
    excerpt: 'More shoppers now ask an AI assistant before they search. Here is what those assistants read on a store, and how to make your pages easy to quote.',
    category: 'ai-agents',
    author: 'Claraverse team',
    published_at: '2026-11-10T10:00:00+05:30',
    body: `
<p>Shoppers increasingly ask ChatGPT, Gemini or Claude “what’s a good rug for a small living room?” before they open a search engine. These assistants answer from what they can read on the web. If your store is hard to read, you won’t be in the answer.</p>
<h2>Write pages that answer real questions</h2>
<p>Assistants look for clear, specific answers. A product page that only says “premium quality, crafted with love” gives them nothing to quote. Say what it is made of, the sizes, how to care for it, who it suits and who it doesn’t.</p>
<ul>
<li>Add a short FAQ to each important product and collection page.</li>
<li>Use the words your customers use, not only your brand’s names for things.</li>
<li>Keep size guides and care instructions as text, not only as images.</li>
</ul>
<h2>Structure your product data</h2>
<p>Shopify already outputs basic product data. Make sure it is complete: price, availability, brand, reviews where you have them. Clean, consistent product information is easier for any machine to trust and repeat.</p>
<h2>Be consistent everywhere</h2>
<p>If your website, marketplace listings and social profiles describe the same product differently, assistants get mixed signals. Keep names, prices and key facts the same wherever the product appears.</p>
<blockquote>Write for a careful reader who will repeat exactly what you say. That reader is now often a machine.</blockquote>
<h2>Check what the assistants say today</h2>
<p>Ask a few assistants the questions your customers ask, and note whether your brand appears and what they get wrong. That list tells you which pages to fix first. Repeat it every month; the answers change as your pages improve.</p>
`,
  },
  {
    slug: 'what-we-check-when-a-store-stops-growing',
    title: 'What we check first when a store stops growing',
    excerpt: 'Before new ads or a redesign, we run the same short check on every store that has stalled. Here it is, in order.',
    category: 'conversion',
    author: 'Claraverse team',
    published_at: '2026-11-03T10:00:00+05:30',
    body: `
<p>When growth stalls, the instinct is to spend more on ads or start a redesign. Both are expensive ways to find out what was wrong. We start with a short check that usually points to the real problem within a day.</p>
<h2>Speed on a real phone</h2>
<p>Open the store on a mid-range Android phone on mobile data. If the first product image takes a long time to appear, everything else you do is working against that delay. Heavy apps, large images and video in the first screen are the usual causes.</p>
<h2>Where people drop off</h2>
<p>Look at the path from landing page to product page, to cart, to checkout, to order. One step almost always loses far more people than the others. That step is your priority, not the homepage.</p>
<h2>What people search for</h2>
<p>Your store’s search box is a list of things customers want and maybe can’t find. Read the top searches. Searches with no results are missing products, missing words or broken collections.</p>
<h2>The product pages that matter</h2>
<p>A handful of products bring most of the revenue. Check those pages carefully: photos, the first line of description, delivery information, reviews and the add-to-cart button on mobile.</p>
<ul>
<li>Is the main benefit clear without scrolling?</li>
<li>Is there a delivery estimate near the button?</li>
<li>Do the photos show scale, texture and use?</li>
</ul>
<h2>Who comes back</h2>
<p>Finally, look at repeat customers. If very few people order twice, the problem may not be the store at all. It may be the follow-up after the first order: emails, WhatsApp, a reason to return.</p>
<blockquote>Fix the leak before you pour in more water.</blockquote>
`,
  },
  {
    slug: 'cutting-cod-returns-on-shopify',
    title: 'COD without the pain: cutting returns on Shopify',
    excerpt: 'Cash on delivery wins first orders in India, but refused parcels eat margin. Here is how to keep COD and lose fewer orders on the way back.',
    category: 'operations',
    author: 'Claraverse team',
    published_at: '2026-10-27T10:00:00+05:30',
    body: `
<p>Cash on delivery is often the reason a first-time customer trusts a new brand. It is also the reason parcels come back unopened. Every return to origin costs you shipping twice and ties up stock. The answer is rarely to switch COD off; it is to make it smarter.</p>
<h2>Confirm COD orders quickly</h2>
<p>A short WhatsApp message soon after the order, asking the customer to confirm, catches mistakes, fake orders and second thoughts before the parcel leaves. Orders that aren’t confirmed can be held or called.</p>
<h2>Check the address before you ship</h2>
<p>Incomplete addresses are a quiet cause of failed deliveries. Validate the pincode at checkout, ask for a landmark, and flag addresses that look too short to deliver to.</p>
<h2>Give a reason to prepay</h2>
<p>A small, clear benefit for paying upfront, faster dispatch, a free sample, a modest discount, moves a share of customers to prepaid without taking COD away from those who need it.</p>
<ul>
<li>Say it on the product page, not only at checkout.</li>
<li>Keep the benefit simple enough to understand at a glance.</li>
</ul>
<h2>Watch the patterns</h2>
<p>Track returned COD orders by pincode, product and time of day. Patterns appear quickly. Some areas may need prepaid only; some products may need clearer photos or size guidance because people refuse them on arrival.</p>
<blockquote>Keep COD for the customers it helps, and add friction only where the returns are.</blockquote>
`,
  },
  {
    slug: 'product-pages-that-sell',
    title: 'Product pages that sell: a checklist for Indian D2C',
    excerpt: 'The product page does most of the selling on a Shopify store. This is the checklist we use before any page goes live.',
    category: 'conversion',
    author: 'Claraverse team',
    published_at: '2026-10-20T10:00:00+05:30',
    body: `
<p>Most shoppers land on a product page straight from an ad or a search. For them, the product page is the store. We run every important page through the same checklist before it goes live.</p>
<h2>The first screen on a phone</h2>
<p>Without scrolling, a shopper should see the product, what it is for, the price and a way to buy. If the first screen is mostly a banner or a carousel of lifestyle shots, the most important information is hidden.</p>
<h2>Photos that answer questions</h2>
<ul>
<li>Show the product in use, at real scale.</li>
<li>Show texture and detail up close, especially for fabric, food and skincare.</li>
<li>Include the back of the pack for anything people ingest or apply.</li>
</ul>
<h2>Words that help someone decide</h2>
<p>Lead with the benefit in one line, then the details people check before buying: ingredients or materials, sizes, how to use, who it is for. Keep it scannable with short paragraphs and bullet points.</p>
<h2>Trust, near the button</h2>
<p>Delivery estimate, return policy and payment options belong right next to the add-to-cart button, not in the footer. Reviews with photos from real customers do more than any badge.</p>
<blockquote>Every question a shopper has to leave the page to answer is a chance to lose them.</blockquote>
<h2>Test it like a customer</h2>
<p>Ask someone who has never seen the brand to buy the product on their phone while you watch. Don’t help. Where they pause is your next fix.</p>
`,
  },
  {
    slug: 'shopify-store-health-check',
    title: 'A practical Shopify store health check',
    excerpt: 'Before commissioning a redesign or installing another app, walk through the store you already have. These five checks turn a vague sense that something is wrong into a useful improvement queue.',
    category: 'operations',
    author: 'Claraverse team',
    published_at: '2026-10-14T10:00:00+05:30',
    body: `
<p>This is a manual review for your team, not an automated audit. Keep a short record of each issue: where it happens, how to reproduce it, the customer or team affected and who owns the next step. Start with a phone and your most important products; add other devices, markets and customer types that matter to the business.</p>
<h2>Can a customer find and understand the right product?</h2>
<p>Enter through a collection, a search result and a campaign landing page. Look for the information a new customer needs before deciding: product differences, price, available variants, size or compatibility, delivery expectations and returns. The answer should be close to the decision it supports.</p>
<ul><li>Use search terms a customer would use, including a misspelling or an alternative product name.</li><li>Apply filters, select a variant and return to the collection. Check whether useful context is preserved.</li><li>Try an unavailable variant. Confirm that its status and the next available action are clear.</li><li>Read the product page without relying on a large desktop image or information revealed only on hover.</li></ul>
<p>A confusing product choice may call for clearer content or better merchandising. It does not automatically require a new theme. Ask customer support which questions repeat, and compare those questions with what the page actually answers.</p>
<h2>Is the mobile experience usable while it loads?</h2>
<p>Do more than check whether the layout fits. Open navigation, dismiss overlays, select variants and add an item to the cart. Watch for buttons moving while images load, controls that are hard to touch and pop-ups that compete with the task.</p>
<p>Shopify’s web performance reporting covers loading, interaction and visual stability through Core Web Vitals. Use those signals alongside the actual journey; a single lab score cannot describe every shopper’s experience. <a href="https://help.shopify.com/en/manual/online-store/web-performance/overview" target="_blank" rel="noopener noreferrer">Read Shopify’s web performance overview</a>.</p>
<p>Record the page, device, connection and time of each check. Compare like with like when investigating an issue. Review large images, embedded media and app behavior, but measure before blaming a particular tool. A lighter page is useful when it makes the shopping task easier.</p>
<h2>Does the purchase path work in the states you actually sell?</h2>
<p>Test a normal cart and the relevant exceptions: a discount, a bundle, an unavailable item, a changed quantity, a delivery restriction or a returning customer. Confirm that the item, variant, total and delivery information remain consistent as the journey progresses.</p>
<ul><li>Check the payment and shipping options your merchant setup is eligible to offer in each relevant market.</li><li>Review validation and failure messages. The shopper should know what happened and how to continue.</li><li>Check the confirmation and order information, including the next action expected from the customer.</li><li>Use the store’s supported test setup for payment checks and coordinate any live order testing with the store owner.</li></ul>
<p>Separate storefront, cart and checkout requirements before planning a fix. UI extensions inside Shopify’s information, shipping and payment steps require Plus; other surfaces have different eligibility. <a href="https://shopify.dev/docs/apps/build/checkout/technologies" target="_blank" rel="noopener noreferrer">Shopify documents the available checkout technologies</a>.</p>
<h2>Where does the team still do repetitive work?</h2>
<p>Follow an order beyond the storefront. Where does stock come from? Who corrects a failed fulfillment update? How are returns handled? Which spreadsheet is still necessary because two systems disagree?</p>
<p>Choose one recurring workflow and write down its trigger, the data it needs, its owner and what happens when it fails. A simple automation may help, but first establish which system owns the record. Automating an unclear process can spread inconsistent data more quickly.</p>
<p>Review existing apps and connections before adding another one. If an issue spans Shopify and an external platform, identify an owner on each side and agree how missing or duplicated records will be reconciled.</p>
<h2>Can you tell whether an improvement helped?</h2>
<p>Choose a measure related to the problem. A product-discovery change might be assessed through relevant collection-to-product behavior; an operational change might be assessed through the time required for a task or the number of exceptions needing attention.</p>
<p>Before publishing, record the baseline, period, device or market context and any important tracking limitations. Note campaigns, prices, stock changes and other releases happening at the same time. A change in revenue alone cannot establish that the website caused it.</p>
<p>Where traffic and measurement support a controlled experiment, plan one. Where they do not, use usability evidence and careful observation, and keep the uncertainty visible. Also record who approves each release and how you will recover if it creates a regression.</p>
<h2>Turn the review into a short action list</h2>
<p>Group findings into purchase blockers, recurring operating friction and improvement opportunities. Rank them by impact, evidence, effort and dependencies. Fix a verified broken path before polishing an element that already works.</p>
<p>For example, a reproducible variant-selection defect can become a specific task: identify the affected template, define the expected state, build a fix in a preview and check the purchase path before release. That is an illustrative workflow, not a reported client result.</p>
<p>The review is useful when someone can act on it. Give the next few tasks an owner, acceptance criteria and a place in the release queue. Revisit the list after a release instead of starting a fresh audit every time.</p>
<h2>Continue with the part that needs attention</h2>
<p><a href="/services/shopify-management">Shopify management</a> helps keep an agreed backlog moving. <a href="/services/storefront-conversion">Storefront and conversion work</a> focuses on the buying journey. If apps and handoffs are the constraint, start with <a href="/blog/shopify-app-stack-review">the app-stack review</a>.</p>
`,
  },
  {
    slug: 'shopify-app-stack-review',
    title: 'How to review your Shopify app stack',
    excerpt: 'A good app stack makes the business easier to run. Review what each tool does, who depends on it and what it costs to maintain before deciding what to keep, replace or retire.',
    category: 'operations',
    author: 'Claraverse team',
    published_at: '2026-10-13T10:00:00+05:30',
    body: `
<p>App count is a poor starting point. A small stack can still have overlapping features and fragile connections; a larger one can be justified by clear requirements. The useful unit is the workflow, not the installation.</p>
<h2>Start with an inventory your team can use</h2>
<p>List the installed apps, sales channels and important custom connections. Add the people who know how each one is used. Shopify’s app management pages provide billing, permission, compatibility and other app details that can inform the inventory. <a href="https://help.shopify.com/en/manual/apps/managing-apps" target="_blank" rel="noopener noreferrer">See Shopify’s guide to managing apps</a>.</p>
<ul><li><strong>Purpose:</strong> the customer or operating problem the tool solves.</li><li><strong>Owner:</strong> the person who approves changes and knows whether it is still needed.</li><li><strong>Cost:</strong> fixed fees, usage charges, external billing and the team time needed to operate it.</li><li><strong>Placement:</strong> where it appears or runs, such as a product page, checkout, admin workflow or external system.</li><li><strong>Data and dependencies:</strong> what it reads, writes or passes to another tool.</li><li><strong>Evidence:</strong> the feature actually in use, a relevant measure and any recurring issues.</li></ul>
<p>If nobody can explain an app’s purpose, mark it for investigation. Do not interpret a missing owner as permission to remove it. A quiet connection may still be carrying orders, customer records or inventory.</p>
<h2>Review overlap by function</h2>
<p>Group tools around the jobs they perform: search, reviews, promotions, bundles, subscriptions, lifecycle messaging, fulfillment, reporting and consent. Look for duplicated widgets, competing promotion rules and more than one tool writing the same data.</p>
<p>Then ask which functions are actively used and whether a simpler configuration could meet the requirement. A tool with several features is not automatically a better replacement; migration effort, data continuity, merchant control and ongoing support all matter.</p>
<p>Write the options down as keep, reconfigure, investigate or replace. Give each recommendation a reason and an owner. “Reduce apps” is less useful than “one promotion owner, one set of eligibility rules, and a tested cart.”</p>
<h2>Check the effect on actual journeys</h2>
<p>Walk through the pages and workflows where an app is active. Does a review widget reserve its space while loading? Can a bundle handle an unavailable variant? Does a search tool return useful results? Does a stock update reach the system that needs it?</p>
<p>Use performance reporting, observed behavior and vendor information to investigate the issue. An app’s presence alone does not establish that it causes a slow page. Compare the same journey and device conditions before and after a controlled configuration change.</p>
<p>For a connection, review the failure path as well as a successful record transfer. Find out where delayed or rejected updates appear, who checks them and how they are safely reconciled. This can be more valuable than a new dashboard that only shows successful events.</p>
<h2>Compare configuration, automation and custom work</h2>
<p>Some repeated tasks can be handled by a tool you already use. Others may fit Shopify Flow or a scoped custom integration. Choose based on the behavior required, maintenance burden and the way failures are handled.</p>
<p>Shopify Flow is available on Basic, Grow, Advanced and Plus. Sending an HTTP request requires Grow or higher; tasks created by custom partner apps require Plus. Check the requirement before assuming an upgrade or promising a workflow. <a href="https://help.shopify.com/en/manual/shopify-flow" target="_blank" rel="noopener noreferrer">Review Shopify Flow’s plan requirements</a>.</p>
<p>A custom build also needs an owner after launch. Include hosting, permissions, platform changes, error handling and documentation in the decision. The initial development cost is only one part of the operating arrangement.</p>
<h2>Plan removal as a change, not a cleanup click</h2>
<p>Before retiring a tool, confirm who uses it and which features depend on it. Export needed data, review vendor instructions and identify any theme changes or external subscription that needs separate attention.</p>
<p>Shopify notes that some apps leave theme code behind, external charges may need separate cancellation, and dependent workflows stop working after uninstalling. Reinstalling does not necessarily restore prior data or settings. <a href="https://help.shopify.com/en/manual/apps/uninstalling-apps" target="_blank" rel="noopener noreferrer">Read Shopify’s uninstall considerations before acting</a>.</p>
<ol><li>Document the current behavior and the replacement, if there is one.</li><li>Confirm exports, ownership, vendor instructions and any operational dependency.</li><li>Prepare a suitable test or preview environment for the parts that can be checked there.</li><li>Agree the live change window and how to respond if the change causes a problem.</li><li>Check the affected shopping paths, records and external systems after the change.</li><li>Record what changed, which costs ended and what the team must continue monitoring.</li></ol>
<p>Do not assume that every app behaves identically in a theme preview. Admin automations, billing, checkout and external integrations can operate independently of the preview theme. Coordinate those checks with the store owner and the vendor.</p>
<h2>Keep the stack understandable</h2>
<p>Review the inventory when a new tool is proposed, a workflow changes or a recurring issue appears. Keep decision notes alongside the backlog so the next person understands why a tool exists and who owns it.</p>
<p>The aim is a stack with clear jobs, reliable data flow and manageable changes. Fewer tools may be a result, but the stronger outcome is less repeated work and a team that knows how the operation fits together.</p>
<p>For scoped connections and workflow work, explore <a href="/services/integrations-automation">integrations and automation</a>. For maintenance and releases across the store, see <a href="/services/shopify-management">Shopify management</a>.</p>
`,
  },
];

/** Articles from the site itself, shaped like Cora articles. */
export const journalArticles: Article[] = ENTRIES.map((e) => ({ ...e, cover: null }) as unknown as Article);
