/** Service page content, one entry per service in lib/site-data.ts. */

export type ServicePage = {
  slug: string;
  title: string;
  intro: string;
  eyebrow: string;
  heading: string;
  body: string[];
  benefits: { title: string; body: string }[];
  included: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

export const servicePages: ServicePage[] = [
  {
    "slug": "3d-shopify-stores",
    "title": "3D Shopify stores",
    "intro": "Products shoppers can spin, zoom and place in their room. We design and build Shopify stores with interactive 3D that loads fast on any phone.",
    "eyebrow": "3D SHOPIFY STORES",
    "heading": "Show the product the way a shop would.",
    "body": [
      "Photos flatten a product. 3D lets shoppers turn it, zoom into the detail and see it at real scale, which builds the confidence to buy.",
      "We create the 3D models, build them into your Shopify theme and keep pages fast, so the experience helps sales instead of slowing them."
    ],
    "benefits": [
      {
        "title": "More confident buyers",
        "body": "Shoppers understand size, finish and detail before buying."
      },
      {
        "title": "Fewer returns",
        "body": "What arrives matches what they saw."
      },
      {
        "title": "A store people remember",
        "body": "An experience competitors can’t copy with a template."
      },
      {
        "title": "Fast on mobile",
        "body": "Optimised models that load quickly on any phone."
      }
    ],
    "included": [
      {
        "title": "3D modelling",
        "body": "Product models created from photos, CAD or samples."
      },
      {
        "title": "3D product viewer",
        "body": "Spin, zoom and colour changes on product pages."
      },
      {
        "title": "AR view in your room",
        "body": "Place the product at real scale on a phone."
      },
      {
        "title": "3D configurator",
        "body": "Build-your-own colours, materials and bundles."
      },
      {
        "title": "Immersive storefront",
        "body": "Hero scenes and launches that feel premium."
      }
    ],
    "faqs": [
      {
        "q": "Does 3D slow the store down?",
        "a": "Not when it’s done right. We compress models and load them only when needed, so pages stay fast."
      },
      {
        "q": "Which products work best in 3D?",
        "a": "Anything where shape, texture or size matters: furniture, rugs, beauty packaging, jewellery, footwear and more."
      },
      {
        "q": "Do you create the 3D models?",
        "a": "Yes. We can model from photos, CAD files or physical samples."
      }
    ]
  },
  {
    "slug": "ai-commerce",
    "title": "Get found in ChatGPT and Claude",
    "intro": "Shoppers now ask AI assistants what to buy. We make your Shopify catalogue ready for AI shopping, so your products get recommended.",
    "eyebrow": "AI COMMERCE (CHATGPT & CLAUDE)",
    "heading": "Be the answer when shoppers ask AI.",
    "body": [
      "When someone asks an AI assistant for the best product for their need, it recommends products it can understand and trust.",
      "We fix your product data, content and policies so assistants can read your store clearly, and we track how often you show up."
    ],
    "benefits": [
      {
        "title": "A new sales channel",
        "body": "Reach shoppers who start with a question."
      },
      {
        "title": "Better product data",
        "body": "Clearer listings help every channel, not just AI."
      },
      {
        "title": "Measured visibility",
        "body": "Regular checks on where your products appear."
      }
    ],
    "included": [
      {
        "title": "AI visibility audit",
        "body": "How assistants see your store today."
      },
      {
        "title": "Product data cleanup",
        "body": "Titles, attributes and descriptions fixed at scale."
      },
      {
        "title": "Policy and trust pages",
        "body": "Clear returns, delivery and payment info."
      },
      {
        "title": "Structured data",
        "body": "Machine-readable product information."
      },
      {
        "title": "Monthly tracking",
        "body": "Where you show up, and what to fix next."
      }
    ],
    "faqs": [
      {
        "q": "Do I need special software?",
        "a": "No. It’s mostly about clear, complete product data and content, which we fix in Shopify."
      },
      {
        "q": "How fast will I see results?",
        "a": "Product data fixes can show up within weeks; visibility builds over time."
      },
      {
        "q": "Does this help SEO too?",
        "a": "Yes. The same clean data and content help search engines and AI assistants alike."
      }
    ]
  },
  {
    "slug": "performance-marketing",
    "title": "Performance marketing for Shopify",
    "intro": "Meta and Google ads that pay for themselves. We plan, launch and optimise campaigns around your margins, not just clicks.",
    "eyebrow": "PERFORMANCE ADS",
    "heading": "Ads judged on profit, not likes.",
    "body": [
      "Ad platforms are good at spending money. The skill is spending it where it returns more than it costs.",
      "We set up tracking properly, build campaigns around your best products and margins, and report what really drives revenue."
    ],
    "benefits": [
      {
        "title": "Profitable growth",
        "body": "Campaigns measured on return, not reach."
      },
      {
        "title": "Clean tracking",
        "body": "Accurate data from ad to order."
      },
      {
        "title": "Creative that sells",
        "body": "Ads tested and refreshed regularly."
      }
    ],
    "included": [
      {
        "title": "Tracking setup",
        "body": "Pixels, conversions API and analytics."
      },
      {
        "title": "Meta ads",
        "body": "Prospecting and retargeting on Instagram and Facebook."
      },
      {
        "title": "Google Shopping and Search",
        "body": "Capture buyers with intent."
      },
      {
        "title": "Creative testing",
        "body": "New ad angles every month."
      },
      {
        "title": "Weekly reporting",
        "body": "Spend, ROAS and next steps."
      }
    ],
    "faqs": [
      {
        "q": "What budget do I need?",
        "a": "It depends on your goals and margins. We’ll recommend a starting budget after reviewing your store."
      },
      {
        "q": "Do you create the ads?",
        "a": "Yes. We plan and produce ad creative, including UGC-style videos."
      },
      {
        "q": "How do you report results?",
        "a": "Weekly updates and a monthly review against agreed targets."
      }
    ]
  },
  {
    "slug": "ai-agents",
    "title": "AI agents for your Shopify store",
    "intro": "An AI team that watches your store around the clock: sales, stock, ads and support. It fixes what it can and asks you before anything important.",
    "eyebrow": "AI AGENT TEAM",
    "heading": "Like a CFO, CMO and COO that never sleep.",
    "body": [
      "Running a store means hundreds of small decisions every day. Most of them are repetitive, and most get missed when the team is busy.",
      "Our AI agents watch your numbers, act on routine work and send you only the decisions that need you, with our team supervising every step."
    ],
    "benefits": [
      {
        "title": "Always watching",
        "body": "Sales, stock, ads and support, monitored 24/7."
      },
      {
        "title": "Hours saved every week",
        "body": "Routine tasks handled without your team."
      },
      {
        "title": "Faster decisions",
        "body": "Clear daily briefs and alerts when something changes."
      },
      {
        "title": "You stay in control",
        "body": "Big calls always wait for your approval."
      }
    ],
    "included": [
      {
        "title": "Catalogue agent",
        "body": "Writes and tags listings, keeps product data clean."
      },
      {
        "title": "Marketing agent",
        "body": "Watches ads and pauses what isn’t working."
      },
      {
        "title": "Inventory agent",
        "body": "Forecasts demand and drafts reorders."
      },
      {
        "title": "Support agent",
        "body": "Answers order questions on WhatsApp and email."
      },
      {
        "title": "Finance briefs",
        "body": "Daily revenue, margin and cash summaries."
      }
    ],
    "faqs": [
      {
        "q": "Will the AI make changes without asking?",
        "a": "Only small, agreed tasks. Anything that affects money, prices or customers waits for your approval."
      },
      {
        "q": "Which tools do the agents work with?",
        "a": "Shopify, your ad accounts, email and WhatsApp tools, and your inventory system."
      },
      {
        "q": "Is my data safe?",
        "a": "Agents use the access you grant, and you can review or remove it at any time."
      }
    ]
  },
  {
    "slug": "custom-apps",
    "title": "Custom Shopify app development",
    "intro": "When no app does exactly what you need, we build one. Private apps, checkout extensions and integrations made for your workflow.",
    "eyebrow": "CUSTOM APPS",
    "heading": "Features built for how you work.",
    "body": [
      "Off-the-shelf apps cover the basics, but growing brands often need something specific: a custom bundle builder, a B2B portal or a link to an in-house system.",
      "We build private Shopify apps that do exactly that, securely and without slowing your store."
    ],
    "benefits": [
      {
        "title": "Exactly what you need",
        "body": "No compromises from generic apps."
      },
      {
        "title": "Fewer monthly app fees",
        "body": "Replace several apps with one."
      },
      {
        "title": "Secure and supported",
        "body": "Built on Shopify’s official APIs."
      }
    ],
    "included": [
      {
        "title": "Private apps",
        "body": "Custom admin tools and automations."
      },
      {
        "title": "Checkout extensions",
        "body": "Custom fields, upsells and rules at checkout."
      },
      {
        "title": "Bundle and subscription logic",
        "body": "Pricing and bundles built your way."
      },
      {
        "title": "System integrations",
        "body": "Connections to your ERP, CRM or warehouse."
      },
      {
        "title": "Maintenance",
        "body": "Updates as Shopify’s APIs change."
      }
    ],
    "faqs": [
      {
        "q": "Will a custom app slow my store?",
        "a": "No. We build apps that run in the background or load only where needed."
      },
      {
        "q": "Who owns the app?",
        "a": "You do. The code and the app belong to your business."
      },
      {
        "q": "How long does it take?",
        "a": "Small apps take two to four weeks; larger builds are scoped individually."
      }
    ]
  },
  {
    "slug": "crm-integration",
    "title": "Shopify CRM and marketing integration",
    "intro": "Connect Shopify to your CRM, email and WhatsApp tools, so every customer gets the right message at the right time.",
    "eyebrow": "CRM & MARKETING INTEGRATION",
    "heading": "Know every customer, talk to them properly.",
    "body": [
      "Customer data scattered across tools means generic messages and missed sales.",
      "We connect Shopify to your CRM and marketing stack so segments, flows and reports all use the same, up-to-date data."
    ],
    "benefits": [
      {
        "title": "Better segments",
        "body": "Target by what customers actually buy."
      },
      {
        "title": "Automated flows",
        "body": "Welcome, abandoned cart and reorder flows."
      },
      {
        "title": "One customer view",
        "body": "Orders, messages and support in one place."
      }
    ],
    "included": [
      {
        "title": "Stack review",
        "body": "Which tools you have and what’s missing."
      },
      {
        "title": "Integration setup",
        "body": "Klaviyo, HubSpot, Zoho and WhatsApp tools."
      },
      {
        "title": "Core flows",
        "body": "Welcome, cart, browse and reorder."
      },
      {
        "title": "Segments and data",
        "body": "Clean customer data and useful segments."
      },
      {
        "title": "Reporting",
        "body": "Revenue by channel and flow."
      }
    ],
    "faqs": [
      {
        "q": "Which tools do you work with?",
        "a": "Klaviyo, HubSpot, Zoho CRM, Salesforce, Interakt, WATI and more."
      },
      {
        "q": "Can you set up WhatsApp marketing?",
        "a": "Yes, including order updates, cart recovery and broadcasts within WhatsApp’s rules."
      },
      {
        "q": "Do you write the emails too?",
        "a": "Yes. Our growth team can write and design flows and campaigns."
      }
    ]
  },
  {
    "slug": "conversion-optimisation",
    "title": "Shopify conversion rate optimisation",
    "intro": "Turn more of your visitors into customers. We find where shoppers drop off, test fixes and keep what works.",
    "eyebrow": "CONVERSION OPTIMISATION",
    "heading": "More sales from the traffic you already have.",
    "body": [
      "Most stores spend on ads to get visitors, then lose most of them on a slow page or a confusing checkout.",
      "We use data and testing to fix the leaks one by one, so every rupee or dollar of traffic works harder."
    ],
    "benefits": [
      {
        "title": "Higher conversion rate",
        "body": "More orders from the same traffic."
      },
      {
        "title": "Bigger baskets",
        "body": "Smarter bundles and cross-sells."
      },
      {
        "title": "Decisions on data",
        "body": "Every change tested, not guessed."
      }
    ],
    "included": [
      {
        "title": "Funnel and analytics audit",
        "body": "Where and why visitors leave."
      },
      {
        "title": "UX research",
        "body": "Session recordings, heatmaps and surveys."
      },
      {
        "title": "A/B testing",
        "body": "Ideas tested on real traffic."
      },
      {
        "title": "Product page optimisation",
        "body": "Content, reviews and layout that sell."
      },
      {
        "title": "Checkout fixes",
        "body": "Fewer drop-offs at the last step."
      }
    ],
    "faqs": [
      {
        "q": "How much traffic do I need for testing?",
        "a": "A few thousand sessions a month is enough to start. With less, we focus on proven best practices."
      },
      {
        "q": "How soon will I see results?",
        "a": "Most stores see the first wins within the first month."
      },
      {
        "q": "Do you work with AI agents on CRO?",
        "a": "Yes. Our conversion agent keeps testing and reports winners for your approval."
      }
    ]
  },
  {
    "slug": "shopify-consulting",
    "title": "Shopify consulting",
    "intro": "An experienced second opinion on your store, stack and growth plan. Clear advice you can act on, with or without us building it.",
    "eyebrow": "SHOPIFY CONSULTING",
    "heading": "Clear answers to big store decisions.",
    "body": [
      "Plus or not? Headless or theme? Which apps to keep? Where’s revenue leaking? These decisions are costly to get wrong.",
      "We audit your store and numbers, then give you a prioritised plan with the reasoning behind every recommendation."
    ],
    "benefits": [
      {
        "title": "Avoid costly mistakes",
        "body": "Get it right before you spend."
      },
      {
        "title": "A clear roadmap",
        "body": "Prioritised by impact and effort."
      },
      {
        "title": "Independent advice",
        "body": "We’ll tell you when you don’t need something."
      }
    ],
    "included": [
      {
        "title": "Store and stack audit",
        "body": "Theme, apps, speed and integrations."
      },
      {
        "title": "Funnel analysis",
        "body": "Where visitors drop off, and why."
      },
      {
        "title": "Platform advice",
        "body": "Plan, apps and architecture choices."
      },
      {
        "title": "Growth roadmap",
        "body": "What to fix first, second and third."
      },
      {
        "title": "Workshop",
        "body": "A working session with your team."
      }
    ],
    "faqs": [
      {
        "q": "What do I get at the end?",
        "a": "A written audit and a prioritised roadmap, walked through in a call."
      },
      {
        "q": "Do I have to build with you afterwards?",
        "a": "No. The plan is yours to use with any team."
      },
      {
        "q": "How long does an audit take?",
        "a": "About one week."
      }
    ]
  },
  {
    "slug": "store-design",
    "title": "Shopify store design and custom themes",
    "intro": "A store that looks like your brand, not a template. We design and build custom Shopify themes that are fast, flexible and easy for your team to edit.",
    "eyebrow": "STORE DESIGN & CUSTOM THEME",
    "heading": "Design that sells, built to last.",
    "body": [
      "Templates get you live, but they rarely tell your story or convert as well as they could.",
      "We design around your customers and products, then build a custom theme with sections your team can rearrange without a developer."
    ],
    "benefits": [
      {
        "title": "Brand-first design",
        "body": "A store that feels like your brand at every step."
      },
      {
        "title": "Built to convert",
        "body": "Layouts shaped by data and testing, not guesswork."
      },
      {
        "title": "Easy to edit",
        "body": "Flexible sections your team can rearrange."
      },
      {
        "title": "Fast everywhere",
        "body": "Lean code that scores well on Core Web Vitals."
      }
    ],
    "included": [
      {
        "title": "UX and design",
        "body": "Wireframes, design system and full page designs."
      },
      {
        "title": "Custom theme build",
        "body": "Online Store 2.0 theme with flexible sections."
      },
      {
        "title": "Product pages that sell",
        "body": "Storytelling, reviews and cross-sells in the right places."
      },
      {
        "title": "3D-ready",
        "body": "Space for 3D viewers and immersive scenes."
      },
      {
        "title": "Handover and training",
        "body": "Your team learns to run the theme."
      }
    ],
    "faqs": [
      {
        "q": "Do you redesign existing stores?",
        "a": "Yes. We can refresh your current theme or design a new one from scratch."
      },
      {
        "q": "How long does a custom theme take?",
        "a": "Usually six to eight weeks from design to launch."
      },
      {
        "q": "Can my team edit the store afterwards?",
        "a": "Yes. Every section is editable in the Shopify theme editor."
      }
    ]
  },
  {
    "slug": "erp-integration",
    "title": "Shopify ERP integration",
    "intro": "Connect Shopify to your ERP so stock, orders, prices and invoices stay in sync, without spreadsheets or manual entry.",
    "eyebrow": "ERP INTEGRATION",
    "heading": "One source of truth for stock and orders.",
    "body": [
      "When Shopify and your ERP don’t talk, someone copies data by hand, and mistakes creep in: overselling, wrong prices and late invoices.",
      "We connect them properly, so data flows automatically in both directions."
    ],
    "benefits": [
      {
        "title": "Accurate stock",
        "body": "No overselling or phantom stock."
      },
      {
        "title": "Hours saved",
        "body": "No manual order entry."
      },
      {
        "title": "Clean finances",
        "body": "Invoices and tax records in the right place."
      }
    ],
    "included": [
      {
        "title": "Integration plan",
        "body": "Which data flows where, and how often."
      },
      {
        "title": "Connector or custom build",
        "body": "Off-the-shelf where it works, custom where it doesn’t."
      },
      {
        "title": "Stock and order sync",
        "body": "Real-time or scheduled updates."
      },
      {
        "title": "Price lists and B2B",
        "body": "Customer-specific prices from your ERP."
      },
      {
        "title": "Monitoring",
        "body": "Alerts if a sync fails."
      }
    ],
    "faqs": [
      {
        "q": "Which ERPs do you integrate?",
        "a": "Tally, Zoho, SAP Business One, NetSuite, Microsoft Dynamics and others."
      },
      {
        "q": "Real-time or scheduled sync?",
        "a": "Either. We pick what fits your volume and systems."
      },
      {
        "q": "What if a sync fails?",
        "a": "We set up alerts and retries so problems are caught early."
      }
    ]
  },
  {
    "slug": "headless-hydrogen",
    "title": "Headless Shopify with Hydrogen",
    "intro": "For brands that need total design freedom and top speed. We build headless Shopify storefronts with Hydrogen, with Shopify still running everything behind.",
    "eyebrow": "HEADLESS WITH HYDROGEN",
    "heading": "Full freedom on the front, Shopify behind.",
    "body": [
      "A headless store separates the storefront from Shopify’s back end, so you can design anything and make it extremely fast.",
      "It’s not for everyone, so we’ll tell you honestly whether it pays off for your business before we build."
    ],
    "benefits": [
      {
        "title": "Total design freedom",
        "body": "Any layout, any interaction, any 3D scene."
      },
      {
        "title": "Very fast pages",
        "body": "Server-rendered pages that load instantly."
      },
      {
        "title": "Content and commerce together",
        "body": "Mix rich content and products seamlessly."
      }
    ],
    "included": [
      {
        "title": "Headless readiness check",
        "body": "Whether headless is worth it for you."
      },
      {
        "title": "Hydrogen storefront",
        "body": "Built with Shopify’s own headless framework."
      },
      {
        "title": "CMS integration",
        "body": "Content managed in a headless CMS."
      },
      {
        "title": "Performance tuning",
        "body": "Speed budgets and monitoring."
      },
      {
        "title": "Ongoing support",
        "body": "A team for updates and new features."
      }
    ],
    "faqs": [
      {
        "q": "Do I need a headless store?",
        "a": "Most brands don’t. It pays off when you need unique experiences or have heavy content. We’ll advise honestly."
      },
      {
        "q": "Is headless more expensive?",
        "a": "Yes, to build and maintain. We’ll show you the trade-off before you commit."
      },
      {
        "q": "Can my team still use Shopify admin?",
        "a": "Yes. Products, orders and customers stay in Shopify as normal."
      }
    ]
  },
  {
    "slug": "magento-to-shopify",
    "title": "Magento to Shopify migration",
    "intro": "Leave expensive Magento upkeep behind. We move large catalogues, complex pricing and multiple stores to Shopify or Shopify Plus.",
    "eyebrow": "MAGENTO TO SHOPIFY",
    "heading": "Enterprise power, without the enterprise upkeep.",
    "body": [
      "Magento stores tend to need a dedicated team just to stay online. Upgrades, extensions and hosting add up fast.",
      "Shopify Plus gives you the same scale with far less overhead, and we handle the migration end to end, from data to integrations."
    ],
    "benefits": [
      {
        "title": "Lower running costs",
        "body": "No servers, no patching, no expensive upgrade projects."
      },
      {
        "title": "Faster launches",
        "body": "Ship campaigns and new markets in days, not months."
      },
      {
        "title": "Enterprise features",
        "body": "B2B, multiple storefronts and custom checkout on Plus."
      },
      {
        "title": "Safe migration",
        "body": "Data, SEO and integrations moved with a tested plan."
      }
    ],
    "included": [
      {
        "title": "Platform audit",
        "body": "Extensions, custom code and integrations reviewed and mapped."
      },
      {
        "title": "Data migration",
        "body": "Products, customer groups, orders and content moved across."
      },
      {
        "title": "Plus setup",
        "body": "Markets, B2B and checkout configured for your business."
      },
      {
        "title": "Integrations",
        "body": "ERP, CRM and warehouse systems reconnected."
      },
      {
        "title": "Launch and support",
        "body": "Go-live plan, monitoring and post-launch fixes."
      }
    ],
    "faqs": [
      {
        "q": "Is Shopify Plus powerful enough after Magento?",
        "a": "For most D2C and B2B brands, yes. Plus handles large catalogues, high traffic and multiple markets."
      },
      {
        "q": "What happens to custom Magento features?",
        "a": "We rebuild what you need with Shopify apps or custom apps, and drop what you don’t."
      },
      {
        "q": "How long does it take?",
        "a": "Typically eight to sixteen weeks, depending on complexity."
      }
    ]
  },
  {
    "slug": "store-maintenance",
    "title": "Shopify store maintenance and support",
    "intro": "A team on hand for your store every month. Fixes, updates, small features and checks, so nothing breaks while you grow.",
    "eyebrow": "STORE MAINTENANCE",
    "heading": "Your store, looked after every month.",
    "body": [
      "Stores need constant small changes: new banners, app updates, fixes after a theme update, a quick landing page for a sale.",
      "We give you a dedicated team for all of it, with clear response times and a monthly report."
    ],
    "benefits": [
      {
        "title": "Fast fixes",
        "body": "Problems sorted quickly by people who know your store."
      },
      {
        "title": "Always up to date",
        "body": "Apps, theme and integrations kept current."
      },
      {
        "title": "Predictable cost",
        "body": "A monthly plan instead of surprise invoices."
      }
    ],
    "included": [
      {
        "title": "Monthly support hours",
        "body": "Changes and fixes when you need them."
      },
      {
        "title": "Health checks",
        "body": "Speed, errors and broken links."
      },
      {
        "title": "App and theme updates",
        "body": "Tested before they go live."
      },
      {
        "title": "Sale-day support",
        "body": "Extra cover for big launches."
      },
      {
        "title": "Monthly report",
        "body": "What was done and what’s next."
      }
    ],
    "faqs": [
      {
        "q": "How quickly do you respond?",
        "a": "Urgent issues get a same-day response during working hours."
      },
      {
        "q": "What if I need more hours?",
        "a": "You can add hours any month or move up a plan."
      },
      {
        "q": "Can AI agents help with maintenance?",
        "a": "Yes. Agents monitor the store and flag problems before customers notice."
      }
    ]
  },
  {
    "slug": "shopify-plus",
    "title": "Shopify Plus development",
    "intro": "Enterprise Shopify for brands that have outgrown the basics. Custom checkout, B2B, multiple markets and automation, built properly.",
    "eyebrow": "SHOPIFY PLUS DEVELOPMENT",
    "heading": "Shopify’s enterprise plan, used to its full potential.",
    "body": [
      "Shopify Plus gives high-growth brands more control: a customisable checkout, B2B selling, multiple storefronts and powerful automation.",
      "We set it up around how your business actually runs, then keep improving it as you grow."
    ],
    "benefits": [
      {
        "title": "Custom checkout",
        "body": "Branded, optimised checkout with your own rules."
      },
      {
        "title": "B2B and wholesale",
        "body": "Price lists, company accounts and net terms."
      },
      {
        "title": "Many markets",
        "body": "Separate storefronts, currencies and languages."
      },
      {
        "title": "Automation",
        "body": "Shopify Flow and AI agents that cut manual work."
      }
    ],
    "included": [
      {
        "title": "Plus setup and configuration",
        "body": "Markets, checkout, B2B and roles."
      },
      {
        "title": "Custom theme development",
        "body": "A fast, flexible theme your team can edit."
      },
      {
        "title": "Custom apps",
        "body": "Features built for your exact workflow."
      },
      {
        "title": "Integrations",
        "body": "ERP, CRM, warehouse and marketplaces."
      },
      {
        "title": "Ongoing development",
        "body": "A team on hand for new features and fixes."
      }
    ],
    "faqs": [
      {
        "q": "When should I move to Shopify Plus?",
        "a": "Usually when you need B2B, multiple markets, a custom checkout or are selling at high volume. Our plan calculator helps compare costs."
      },
      {
        "q": "What does Shopify Plus cost?",
        "a": "In the US, Shopify lists Plus from $2,300 a month on a 3-year term, or $2,500 a month on a 1-year term. Prices differ by region, higher-volume brands may pay a variable platform fee, and using a payment provider other than Shopify Payments adds 0.20% per transaction."
      },
      {
        "q": "Can you upgrade my existing store?",
        "a": "Yes. Upgrading keeps your current store, products, orders and customers live, and adds Plus features on top."
      },
      {
        "q": "What happens to our Shopify Scripts?",
        "a": "Shopify Scripts stopped running on 30 June 2026 and have been replaced by Shopify Functions. If your discounts, shipping or payment rules relied on Scripts, we rebuild that logic as Functions."
      },
      {
        "q": "Do I need Plus for B2B?",
        "a": "Not always. Since April 2026 core B2B tools are on every Shopify plan. Plus adds unlimited catalogs for customer-specific pricing, direct catalog assignment, and partial payments and deposits."
      },
      {
        "q": "How long does a Plus project take?",
        "a": "An upgrade with checkout and B2B setup often takes a few weeks. A migration from another platform or a headless build takes longer. You get a fixed timeline and price after the review."
      }
    ]
  },
  {
    "slug": "migrate-to-shopify",
    "title": "Move any store to Shopify",
    "intro": "On BigCommerce, Wix, a custom build or a marketplace-only setup? We move your store to Shopify cleanly, whatever you’re on today.",
    "eyebrow": "ANY PLATFORM TO SHOPIFY",
    "heading": "One clear plan for any platform.",
    "body": [
      "Every platform stores data differently, so we start by mapping exactly what you have and what you need.",
      "Then we migrate, rebuild and test, so you launch on Shopify with everything working on day one."
    ],
    "benefits": [
      {
        "title": "One platform for everything",
        "body": "Store, payments, apps and channels in one place."
      },
      {
        "title": "Easier to run",
        "body": "Your team edits the store without a developer."
      },
      {
        "title": "Ready to scale",
        "body": "Add markets, channels and AI tools as you grow."
      }
    ],
    "included": [
      {
        "title": "Platform audit",
        "body": "What you have, what moves and what gets rebuilt."
      },
      {
        "title": "Data migration",
        "body": "Products, customers, orders and content."
      },
      {
        "title": "Store design and build",
        "body": "A fresh Shopify store in your brand."
      },
      {
        "title": "SEO protection",
        "body": "Redirects and meta data carried across."
      },
      {
        "title": "Training",
        "body": "Your team learns to run the new store."
      }
    ],
    "faqs": [
      {
        "q": "Which platforms can you migrate from?",
        "a": "BigCommerce, Wix, Squarespace, Shopware, custom builds and more. If your data can be exported, we can move it."
      },
      {
        "q": "Will my store go offline?",
        "a": "No. We build and test the new store in parallel and switch over in a planned window."
      },
      {
        "q": "What does it cost?",
        "a": "It depends on your catalogue and integrations. You get a fixed price after a short audit."
      }
    ]
  },
  {
    "slug": "shopify-seo",
    "title": "Shopify SEO",
    "intro": "Get found by shoppers searching for what you sell. Technical fixes, content and structure that grow organic traffic month after month.",
    "eyebrow": "SHOPIFY SEO",
    "heading": "Traffic that keeps coming without ad spend.",
    "body": [
      "Shopify has good SEO basics, but most stores leave rankings on the table with thin content, duplicate pages and slow speed.",
      "We fix the technical side, build content around what your customers search, and track progress every month."
    ],
    "benefits": [
      {
        "title": "Compounding traffic",
        "body": "Organic visits that grow over time."
      },
      {
        "title": "Lower acquisition cost",
        "body": "Less reliance on paid ads."
      },
      {
        "title": "Ready for AI search",
        "body": "Clean data that helps AI assistants too."
      }
    ],
    "included": [
      {
        "title": "Technical SEO audit",
        "body": "Speed, structure, duplicates and indexing."
      },
      {
        "title": "Keyword and content plan",
        "body": "What your customers actually search."
      },
      {
        "title": "Collection and product pages",
        "body": "Optimised titles, copy and structure."
      },
      {
        "title": "Content and blog",
        "body": "Guides that rank and convert."
      },
      {
        "title": "Monthly reporting",
        "body": "Rankings, traffic and revenue from search."
      }
    ],
    "faqs": [
      {
        "q": "How long until SEO works?",
        "a": "Technical fixes help quickly; content usually takes three to six months to show strong results."
      },
      {
        "q": "Do you write content?",
        "a": "Yes. Our team writes product, collection and blog content."
      },
      {
        "q": "Is Shopify bad for SEO?",
        "a": "No. It’s a solid base. Most problems come from how the store was set up."
      }
    ]
  },
  {
    "slug": "speed-optimisation",
    "title": "Shopify speed optimisation",
    "intro": "A faster store sells more. We find what’s slowing your Shopify store down and fix it, from apps and images to theme code.",
    "eyebrow": "SPEED OPTIMISATION",
    "heading": "Every second counts on mobile.",
    "body": [
      "Slow pages lose shoppers before they see a product, and they hurt your search rankings too.",
      "We measure, find the real causes and fix them without breaking your store."
    ],
    "benefits": [
      {
        "title": "More conversions",
        "body": "Faster pages keep shoppers buying."
      },
      {
        "title": "Better rankings",
        "body": "Core Web Vitals that pass."
      },
      {
        "title": "Lower bounce rate",
        "body": "Fewer visitors leave before the page loads."
      }
    ],
    "included": [
      {
        "title": "Speed audit",
        "body": "Lab and real-user data across key pages."
      },
      {
        "title": "App cleanup",
        "body": "Remove or replace heavy apps."
      },
      {
        "title": "Image and media fixes",
        "body": "Modern formats and lazy loading."
      },
      {
        "title": "Theme code optimisation",
        "body": "Leaner scripts and styles."
      },
      {
        "title": "Monitoring",
        "body": "Alerts if speed drops again."
      }
    ],
    "faqs": [
      {
        "q": "How much faster will my store get?",
        "a": "It depends on the cause, but most stores see clear gains in load time and Core Web Vitals."
      },
      {
        "q": "Will you remove my apps?",
        "a": "Only with your agreement. We often replace several heavy apps with lighter options."
      },
      {
        "q": "How long does it take?",
        "a": "Usually one to three weeks."
      }
    ]
  },
  {
    "slug": "woocommerce-to-shopify",
    "title": "WooCommerce to Shopify migration",
    "intro": "Move off plugins, hosting and constant updates. We migrate your WooCommerce store to Shopify with your products, customers, orders and SEO intact.",
    "eyebrow": "WOOCOMMERCE TO SHOPIFY",
    "heading": "A move that doesn’t lose what you’ve built.",
    "body": [
      "WooCommerce gives you control, but it also hands you hosting, security patches and a pile of plugins to keep alive. Shopify takes all of that off your plate.",
      "We plan the move, map every URL, migrate your data and test it before switch-over, so customers and search engines barely notice the change."
    ],
    "benefits": [
      {
        "title": "No more maintenance",
        "body": "Hosting, security and updates are handled by Shopify."
      },
      {
        "title": "Room to grow",
        "body": "Handle sale-day traffic without a slow or crashed store."
      },
      {
        "title": "Faster checkout",
        "body": "Shopify’s checkout converts better than most plugin setups."
      },
      {
        "title": "Keep your rankings",
        "body": "301 redirects and SEO checks protect your search traffic."
      }
    ],
    "included": [
      {
        "title": "Discovery and audit",
        "body": "We map your products, plugins, integrations and URLs."
      },
      {
        "title": "Data export and cleanup",
        "body": "Products, variants, customers and orders, cleaned on the way."
      },
      {
        "title": "Store build",
        "body": "A new theme or a 3D-ready design, built on Shopify."
      },
      {
        "title": "Redirects and SEO",
        "body": "Every old URL redirected, meta data carried across."
      },
      {
        "title": "Testing and launch",
        "body": "Full checks before switch-over, then a calm go-live."
      }
    ],
    "faqs": [
      {
        "q": "Will I lose my SEO rankings?",
        "a": "Not if it’s done properly. We redirect every old URL and carry over titles, descriptions and structured data."
      },
      {
        "q": "Can customer accounts move across?",
        "a": "Yes. Customer records and order history migrate. Customers set a new password the first time they log in."
      },
      {
        "q": "How long does a migration take?",
        "a": "Most WooCommerce migrations take four to eight weeks, depending on catalogue size and integrations."
      }
    ]
  }
];

export const getServicePage = (slug: string) => servicePages.find((s) => s.slug === slug);
