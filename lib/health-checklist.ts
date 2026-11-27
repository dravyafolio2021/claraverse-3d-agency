/**
 * Business health checklist for D2C brands. Items marked for one market only appear for that market.
 * General guidance, not legal or tax advice.
 */

export type Market = 'IN' | 'US';
export type Impact = 3 | 2 | 1;
export type Item = { id: string; title: string; why: string; impact: Impact; market?: Market };
export type Section = { id: string; title: string; blurb: string; icon: string; items: Item[] };

export const SECTIONS: Section[] = [
  {
    id: 'store',
    title: 'Store & products',
    blurb: 'Can a new visitor find, understand and trust what you sell?',
    icon: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 13h6',
    items: [
      { id: 'store-mobile', title: 'The store is fast and easy to use on a mid-range phone', why: 'Most of your traffic is on mobile, often on patchy data. Slow first screens lose people before they see a product.', impact: 3 },
      { id: 'store-pdp', title: 'Every top product page shows price, benefit, sizes and delivery info without scrolling', why: 'Shoppers landing from ads decide on the first screen.', impact: 3 },
      { id: 'store-photos', title: 'Product photos show scale, texture and the product in use', why: 'Photos answer questions that copy can’t, and cut returns from wrong expectations.', impact: 2 },
      { id: 'store-search', title: 'Site search returns useful results, including for misspellings', why: 'Searchers are high-intent; a no-results page is a lost sale.', impact: 2 },
      { id: 'store-reviews', title: 'Real customer reviews, ideally with photos, sit near the buy button', why: 'Social proof matters most right where the decision happens.', impact: 2 },
      { id: 'store-trust', title: 'Contact details, About page and policies are easy to find', why: 'A new brand has to earn trust; hidden contact details raise doubts.', impact: 1 },
    ],
  },
  {
    id: 'checkout',
    title: 'Checkout & payments',
    blurb: 'Does the last step feel quick, safe and familiar?',
    icon: 'M3 6h18v12H3zM3 10h18M7 15h3',
    items: [
      { id: 'pay-upi', title: 'UPI is offered prominently, with the apps people recognise', why: 'UPI is the default way many Indian shoppers pay online.', impact: 3, market: 'IN' },
      { id: 'pay-cod', title: 'Cash on delivery is available where it makes sense, with a clear rule for when it isn’t', why: 'COD wins first orders with a new brand; clear rules keep return costs in check.', impact: 3, market: 'IN' },
      { id: 'pay-wallets', title: 'Express wallets (Shop Pay, Apple Pay, Google Pay, PayPal) are switched on', why: 'One-tap checkout removes most form-filling on mobile.', impact: 3, market: 'US' },
      { id: 'pay-bnpl', title: 'A pay-later option is available for higher-priced products', why: 'Splitting payments can help shoppers commit to larger baskets.', impact: 1, market: 'US' },
      { id: 'pay-surprise', title: 'No surprise costs: shipping, COD fees and taxes are shown before checkout', why: 'Unexpected costs at the last step are one of the most common reasons people abandon.', impact: 3 },
      { id: 'pay-fields', title: 'Checkout asks only for what you need to deliver the order', why: 'Every extra field is another moment to change your mind.', impact: 2 },
      { id: 'pay-test', title: 'You place a real test order on a phone every month', why: 'Apps, themes and payment settings change; broken checkouts often go unnoticed for days.', impact: 2 },
    ],
  },
  {
    id: 'shipping',
    title: 'Shipping & returns',
    blurb: 'Do orders arrive when promised, and are returns painless?',
    icon: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M6.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM17.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
    items: [
      { id: 'ship-pincode', title: 'Shoppers can check delivery to their pincode on the product page', why: 'Serviceability and delivery time vary a lot across India; answering early avoids cancelled orders.', impact: 2, market: 'IN' },
      { id: 'ship-rto', title: 'You track returns to origin (RTO) by pincode and product, and act on the patterns', why: 'Refused COD parcels cost shipping twice and tie up stock.', impact: 3, market: 'IN' },
      { id: 'ship-confirm', title: 'COD orders are confirmed by WhatsApp or call before dispatch', why: 'A quick confirmation catches fake orders and second thoughts before they ship.', impact: 2, market: 'IN' },
      { id: 'ship-free', title: 'A free-shipping threshold is set and shown in the cart', why: 'A clear threshold nudges order value up and removes a common objection.', impact: 2, market: 'US' },
      { id: 'ship-date', title: 'Product pages show an estimated delivery date, not just “ships in 3–5 days”', why: 'A date answers the last question before purchase.', impact: 2 },
      { id: 'ship-tracking', title: 'Customers get tracking updates by email, SMS or WhatsApp', why: 'Proactive updates cut “where is my order?” tickets.', impact: 2 },
      { id: 'ship-returns', title: 'Returns and exchanges are easy to start from the account or a simple link', why: 'An easy return policy builds trust and turns returns into exchanges.', impact: 2 },
    ],
  },
  {
    id: 'growth',
    title: 'Marketing & retention',
    blurb: 'Are you bringing the right people in, and bringing them back?',
    icon: 'M4 18l6-6 4 4 6-8M14 8h6v6',
    items: [
      { id: 'mk-tracking', title: 'Meta and Google conversion tracking is set up and checked', why: 'Ad platforms optimise on the signals you send them; broken tracking means wasted spend.', impact: 3 },
      { id: 'mk-flows', title: 'Welcome, abandoned-cart and post-purchase flows are live', why: 'These run on autopilot and are usually the highest-return messages you send.', impact: 3 },
      { id: 'mk-whatsapp', title: 'WhatsApp is used for opted-in updates, reminders and support', why: 'Indian shoppers often respond faster on WhatsApp than on email.', impact: 2, market: 'IN' },
      { id: 'mk-sms', title: 'SMS is sent only to customers who have opted in, with easy opt-out', why: 'US rules on marketing texts are strict; consent records protect you.', impact: 2, market: 'US' },
      { id: 'mk-repeat', title: 'You know your repeat-purchase rate and have a reason for customers to come back', why: 'Acquiring a new customer usually costs far more than keeping one.', impact: 2 },
      { id: 'mk-creative', title: 'New ad creatives are tested every month', why: 'Ad fatigue sets in quickly; fresh creative keeps costs steady.', impact: 2 },
      { id: 'mk-seo', title: 'Product and collection pages are written for search and AI assistants', why: 'Organic and AI-assistant traffic compounds over time and costs nothing per click.', impact: 1 },
    ],
  },
  {
    id: 'support',
    title: 'Customer support',
    blurb: 'When something goes wrong, do customers feel looked after?',
    icon: 'M4 5h16v11H8l-4 4zM8 9h8M8 12h5',
    items: [
      { id: 'sup-channel', title: 'Customers can reach you on the channel they prefer, and get a reply within a day', why: 'Slow replies turn small issues into refunds and bad reviews.', impact: 3 },
      { id: 'sup-faq', title: 'Common questions are answered on product pages and an FAQ', why: 'Answering questions up front reduces tickets and lifts conversion.', impact: 2 },
      { id: 'sup-macros', title: 'Saved replies exist for the ten most common questions', why: 'Consistent, fast answers without rewriting the same message.', impact: 1 },
      { id: 'sup-review', title: 'You review support tickets monthly for patterns', why: 'Repeated complaints point to fixes on the store or in operations.', impact: 2 },
    ],
  },
  {
    id: 'ops',
    title: 'Operations & inventory',
    blurb: 'Does the business run without someone fixing it by hand every day?',
    icon: 'M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10',
    items: [
      { id: 'ops-stock', title: 'Stock levels are accurate across your store and other channels', why: 'Overselling leads to cancellations; marketplaces penalise them too.', impact: 3 },
      { id: 'ops-reorder', title: 'You get an alert before best-sellers run out', why: 'Stock-outs on top products cost sales and stall ad campaigns.', impact: 2 },
      { id: 'ops-apps', title: 'Every app has a clear job and an owner, and unused ones are removed', why: 'Overlapping apps slow the store and quietly add cost.', impact: 2 },
      { id: 'ops-manual', title: 'Repetitive manual tasks are written down, and the biggest one is automated', why: 'Manual work grows with orders; automation keeps the team focused.', impact: 1 },
      { id: 'ops-backup', title: 'Product data, theme and key settings are backed up', why: 'A bad app or edit can break the store; backups make recovery quick.', impact: 1 },
    ],
  },
  {
    id: 'legal',
    title: 'Legal & compliance',
    blurb: 'Are the basics in place for the market you sell in? (General guidance, not legal advice.)',
    icon: 'M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z',
    items: [
      { id: 'lg-gst', title: 'GST registration is in place and invoices show GST details correctly', why: 'Online sellers in India generally need GST registration and compliant invoices.', impact: 3, market: 'IN' },
      { id: 'lg-ecom', title: 'Seller details, a grievance contact and return and refund terms are published', why: 'India’s Consumer Protection (E-Commerce) Rules expect these to be clearly shown.', impact: 2, market: 'IN' },
      { id: 'lg-metrology', title: 'Packaged goods show MRP, net quantity, manufacturer and country of origin', why: 'Legal metrology rules apply to packaged goods sold online as well as offline.', impact: 2, market: 'IN' },
      { id: 'lg-dpdp', title: 'Your privacy policy covers how you collect and use personal data, with consent where needed', why: 'India’s Digital Personal Data Protection Act sets out consent and notice duties.', impact: 2, market: 'IN' },
      { id: 'lg-tax', title: 'Sales tax is collected in the states where you have nexus', why: 'Selling above a state’s threshold usually creates a duty to collect its sales tax.', impact: 3, market: 'US' },
      { id: 'lg-ada', title: 'The store meets common accessibility standards (WCAG)', why: 'Accessible stores serve more customers and reduce the risk of accessibility claims.', impact: 2, market: 'US' },
      { id: 'lg-privacy', title: 'Privacy policy and cookie consent meet state privacy laws such as California’s', why: 'Several US states give shoppers rights over their data and expect clear notices.', impact: 2, market: 'US' },
      { id: 'lg-email', title: 'Marketing emails include your address and a working unsubscribe link', why: 'US email rules require both in commercial messages.', impact: 1, market: 'US' },
      { id: 'lg-reviews', title: 'Reviews and testimonials are genuine, and paid partnerships are disclosed', why: 'Fake reviews and undisclosed promotions erode trust and attract regulators.', impact: 2 },
    ],
  },
  {
    id: 'numbers',
    title: 'Numbers & finance',
    blurb: 'Do you know which parts of the business make money?',
    icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    items: [
      { id: 'num-margin', title: 'You know your contribution margin per order after shipping, fees, returns and ads', why: 'Revenue can grow while every order loses money; margin tells you the truth.', impact: 3 },
      { id: 'num-cac', title: 'You track cost to acquire a customer against what they spend over time', why: 'This decides how much you can afford to spend on ads.', impact: 3 },
      { id: 'num-dashboard', title: 'One weekly view shows sales, orders, conversion and ad spend together', why: 'A shared weekly number keeps the team focused on what moved.', impact: 2 },
      { id: 'num-plan', title: 'Your Shopify plan and payment fees are right for your current revenue', why: 'At higher revenue a different plan can cost less overall.', impact: 1 },
      { id: 'num-cash', title: 'You forecast cash for the next three months, including stock purchases', why: 'Growing D2C brands often run short of cash before they run out of demand.', impact: 2 },
    ],
  },
];

export const LEVELS: { min: number; name: string; line: string }[] = [
  { min: 0, name: 'Getting started', line: 'Lots of easy wins ahead. Start with the top fixes.' },
  { min: 40, name: 'Building momentum', line: 'The foundations are forming. Close the high-impact gaps next.' },
  { min: 65, name: 'Solid', line: 'A well-run store. The remaining items are where growth hides.' },
  { min: 85, name: 'Best in class', line: 'Few stores get here. Keep reviewing every quarter.' },
];
