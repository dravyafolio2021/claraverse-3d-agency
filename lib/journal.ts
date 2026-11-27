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
<h2>1. Speed on a real phone</h2>
<p>Open the store on a mid-range Android phone on mobile data. If the first product image takes a long time to appear, everything else you do is working against that delay. Heavy apps, large images and video in the first screen are the usual causes.</p>
<h2>2. Where people drop off</h2>
<p>Look at the path from landing page to product page, to cart, to checkout, to order. One step almost always loses far more people than the others. That step is your priority, not the homepage.</p>
<h2>3. What people search for</h2>
<p>Your store’s search box is a list of things customers want and maybe can’t find. Read the top searches. Searches with no results are missing products, missing words or broken collections.</p>
<h2>4. The product pages that matter</h2>
<p>A handful of products bring most of the revenue. Check those pages carefully: photos, the first line of description, delivery information, reviews and the add-to-cart button on mobile.</p>
<ul>
<li>Is the main benefit clear without scrolling?</li>
<li>Is there a delivery estimate near the button?</li>
<li>Do the photos show scale, texture and use?</li>
</ul>
<h2>5. Who comes back</h2>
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
];

/** Articles from the site itself, shaped like Cora articles. */
export const journalArticles: Article[] = ENTRIES.map((e) => ({ ...e, cover: null }) as unknown as Article);
