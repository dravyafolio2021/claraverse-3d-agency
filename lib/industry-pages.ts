/** Industry page content for /industries/[slug]. */

export type IndustryPage = {
  slug: string;
  name: string;
  headline: [string, string];
  intro: string;
  whyHeading: [string, string];
  needsHeading: string;
  needs: { title: string; body: string }[];
  servicesHeading: string;
  services: { title: string; body: string; href: string }[];
  featuresHeading: string;
  features: { title: string; body: string }[];
  chooseHeading: string;
  ctaHeading: string;
  faqs: { q: string; a: string }[];
  /** Project shown as the featured case study. */
  featured: string;
  /** Concept-store mock shown in the hero. */
  heroMock: string;
};

export const industryPages: IndustryPage[] = [
  {
    "slug": "fashion",
    "name": "Fashion",
    "headline": [
      "Shopify for fashion",
      "and clothing brands."
    ],
    "intro": "From ethnic wear labels to fast-moving streetwear drops, we build Shopify stores that make every collection look its best, fit right and sell out.",
    "whyHeading": [
      "Let’s build your fashion store,",
      "the one customers come back to."
    ],
    "needsHeading": "What a great fashion store needs.",
    "needs": [
      {
        "title": "Pages that load fast",
        "body": "Heavy lookbooks and image galleries that still load in under two seconds on a phone."
      },
      {
        "title": "Fit, size and colour clarity",
        "body": "Size guides, fit notes and true-colour swatches that cut returns."
      },
      {
        "title": "Sell across markets",
        "body": "Local currency, payments and shipping for India, the US and Europe."
      },
      {
        "title": "Social and creator commerce",
        "body": "Instagram and creator traffic that lands on the right product, not the homepage."
      },
      {
        "title": "Drops without the crash",
        "body": "Launch pages, waitlists and stock rules that hold up on drop day."
      },
      {
        "title": "Built for the phone",
        "body": "Most fashion shoppers buy on mobile, so we design for the thumb first."
      }
    ],
    "servicesHeading": "What we do for fashion brands.",
    "services": [
      {
        "title": "3D Shopify store for fashion",
        "body": "Design and build with 3D product views and AR.",
        "href": "/services/3d-shopify-stores"
      },
      {
        "title": "AI agents for fashion",
        "body": "Agents for catalogue, support, stock and reporting.",
        "href": "/services/ai-agents"
      },
      {
        "title": "Growth and conversion for fashion",
        "body": "CRO, ads, email and WhatsApp that pay back.",
        "href": "/services/conversion-optimisation"
      },
      {
        "title": "Shopify development for fashion",
        "body": "Plus builds, migrations and integrations.",
        "href": "/services/shopify-plus"
      }
    ],
    "featuresHeading": "Built for how fashion shoppers buy.",
    "features": [
      {
        "title": "Variants and fit tools",
        "body": "Sizes, colours and fits handled cleanly, with size guides on every product."
      },
      {
        "title": "Lookbooks that sell",
        "body": "Editorial lookbooks where every look is shoppable."
      },
      {
        "title": "Product drops",
        "body": "Countdowns, waitlists and early access for your community."
      },
      {
        "title": "3D and try-on",
        "body": "3D product views and AR try-on for the pieces that need a closer look."
      }
    ],
    "chooseHeading": "Why fashion brands work with Claraverse.",
    "ctaHeading": "Grow your fashion brand with us.",
    "faqs": [
      {
        "q": "Is Shopify right for a fashion brand?",
        "a": "Yes. Shopify handles large catalogues, many variants and fast drops well, and it scales from a first collection to a global label."
      },
      {
        "q": "How long does a new fashion store take?",
        "a": "Most stores go live in six to eight weeks. Migrations with large catalogues can take longer, and we agree the timeline up front."
      },
      {
        "q": "Can you handle product drops and launches?",
        "a": "Yes. We set up waitlists, countdowns, stock rules and load testing so drop day goes smoothly."
      },
      {
        "q": "Do you work with ethnic wear and handloom brands?",
        "a": "Yes. We work with Indian ethnic wear brands and know how to present craft, fabric and fit online."
      },
      {
        "q": "What does Shopify Plus cost?",
        "a": "Shopify Plus starts from $2,300 a month on Shopify’s current pricing. Many fashion brands start on Grow or Advanced and move up as they scale."
      }
    ],
    "featured": "weavers2buyers",
    "heroMock": "form"
  },
  {
    "slug": "beauty",
    "name": "Beauty",
    "headline": [
      "Shopify for beauty",
      "and skincare brands."
    ],
    "intro": "Routines, shades and refills, presented the way your customers actually shop for beauty. We build Shopify stores that turn first orders into regulars.",
    "whyHeading": [
      "Let’s build your beauty store,",
      "the one customers come back to."
    ],
    "needsHeading": "What a great beauty store needs.",
    "needs": [
      {
        "title": "Routines, not just products",
        "body": "Guide shoppers from cleanser to serum with routine builders and bundles."
      },
      {
        "title": "Shade and skin matching",
        "body": "Shade finders and skin-type quizzes that recommend the right product."
      },
      {
        "title": "Refills and subscriptions",
        "body": "Subscribe-and-save that keeps customers coming back on time."
      },
      {
        "title": "Ingredient storytelling",
        "body": "Ingredients, results and how-to-use, right where the decision happens."
      },
      {
        "title": "Reviews that convert",
        "body": "Photo reviews and skin-type filters that build trust fast."
      },
      {
        "title": "Ready for AI shopping",
        "body": "Product data that ChatGPT and Claude can understand and recommend."
      }
    ],
    "servicesHeading": "What we do for beauty brands.",
    "services": [
      {
        "title": "3D Shopify store for beauty",
        "body": "Design and build with 3D product views and AR.",
        "href": "/services/3d-shopify-stores"
      },
      {
        "title": "AI agents for beauty",
        "body": "Agents for catalogue, support, stock and reporting.",
        "href": "/services/ai-agents"
      },
      {
        "title": "Growth and conversion for beauty",
        "body": "CRO, ads, email and WhatsApp that pay back.",
        "href": "/services/conversion-optimisation"
      },
      {
        "title": "Shopify development for beauty",
        "body": "Plus builds, migrations and integrations.",
        "href": "/services/shopify-plus"
      }
    ],
    "featuresHeading": "Built for how beauty shoppers buy.",
    "features": [
      {
        "title": "Routine builder",
        "body": "Build a morning or night routine and add it to cart in one tap."
      },
      {
        "title": "Shade finder",
        "body": "Match foundation and concealer shades with a short quiz."
      },
      {
        "title": "Subscriptions",
        "body": "Refills on a schedule that suits each customer."
      },
      {
        "title": "3D product views",
        "body": "Spin and zoom on packaging and textures."
      }
    ],
    "chooseHeading": "Why beauty brands work with Claraverse.",
    "ctaHeading": "Grow your beauty brand with us.",
    "faqs": [
      {
        "q": "Is Shopify good for beauty brands?",
        "a": "Yes. Most leading D2C beauty brands run on Shopify, with strong apps for reviews, subscriptions, bundles and quizzes."
      },
      {
        "q": "Can you build a shade finder or skin quiz?",
        "a": "Yes. We design quizzes that recommend products and capture useful customer data at the same time."
      },
      {
        "q": "How do subscriptions work on Shopify?",
        "a": "Shopify supports subscriptions natively and through apps. We set up the plan, the reminders and the customer portal."
      },
      {
        "q": "How long does a beauty store take?",
        "a": "Most go live in six to eight weeks, depending on catalogue size and integrations."
      },
      {
        "q": "Do you help with launches and campaigns?",
        "a": "Yes. Our growth team runs launch campaigns, email and WhatsApp flows, and performance ads."
      }
    ],
    "featured": "ritual",
    "heroMock": "ritual"
  },
  {
    "slug": "supplements",
    "name": "Supplements",
    "headline": [
      "Shopify for supplement",
      "and wellness brands."
    ],
    "intro": "Supplements only work when people keep taking them. We build Shopify stores designed around the daily routine, with subscriptions at the heart.",
    "whyHeading": [
      "Let’s build your supplement store,",
      "the one customers come back to."
    ],
    "needsHeading": "What a great supplement store needs.",
    "needs": [
      {
        "title": "Subscriptions first",
        "body": "Subscribe-and-save on every product, with easy skips and swaps."
      },
      {
        "title": "Clear dosage and benefits",
        "body": "Who it’s for, how to take it and what’s inside, in plain words."
      },
      {
        "title": "Bundles and routines",
        "body": "Goal-based bundles for sleep, energy, immunity and more."
      },
      {
        "title": "Trust and compliance",
        "body": "Certificates, lab results and clear claims that build confidence."
      },
      {
        "title": "Reorder reminders",
        "body": "Email and WhatsApp nudges before the bottle runs out."
      },
      {
        "title": "Ready for AI shopping",
        "body": "Detailed product data so assistants can recommend you."
      }
    ],
    "servicesHeading": "What we do for supplement brands.",
    "services": [
      {
        "title": "3D Shopify store for supplements",
        "body": "Design and build with 3D product views and AR.",
        "href": "/services/3d-shopify-stores"
      },
      {
        "title": "AI agents for supplement",
        "body": "Agents for catalogue, support, stock and reporting.",
        "href": "/services/ai-agents"
      },
      {
        "title": "Growth and conversion for supplement",
        "body": "CRO, ads, email and WhatsApp that pay back.",
        "href": "/services/conversion-optimisation"
      },
      {
        "title": "Shopify development for supplement",
        "body": "Plus builds, migrations and integrations.",
        "href": "/services/shopify-plus"
      }
    ],
    "featuresHeading": "Built for how supplement shoppers buy.",
    "features": [
      {
        "title": "Subscribe and save",
        "body": "Flexible plans customers can manage themselves."
      },
      {
        "title": "Bundle builder",
        "body": "Build a routine by goal and save on the set."
      },
      {
        "title": "Quiz recommendations",
        "body": "A short quiz that points to the right product."
      },
      {
        "title": "Content hub",
        "body": "Guides and ingredient stories that rank and convert."
      }
    ],
    "chooseHeading": "Why supplement brands work with Claraverse.",
    "ctaHeading": "Grow your supplement brand with us.",
    "faqs": [
      {
        "q": "Is Shopify good for supplement brands?",
        "a": "Yes. It handles subscriptions, bundles and repeat orders well, and it scales from a few SKUs to a full range."
      },
      {
        "q": "Can you set up subscriptions?",
        "a": "Yes. We set up subscribe-and-save with flexible plans, reminders and a self-serve customer portal."
      },
      {
        "q": "How do you handle claims and compliance?",
        "a": "We design pages for clear, careful claims and make it easy to show certificates and lab results. Final claims stay your team’s call."
      },
      {
        "q": "How long does a new store take?",
        "a": "Most go live in six to eight weeks."
      },
      {
        "q": "Do you run growth after launch?",
        "a": "Yes. Many supplement clients keep us on a retainer for CRO, ads, email and store management."
      }
    ],
    "featured": "indian-supplement-brand",
    "heroMock": "tend"
  },
  {
    "slug": "petcare",
    "name": "Petcare",
    "headline": [
      "Shopify for petcare",
      "and pet food brands."
    ],
    "intro": "Pet parents reorder the same food, treats and essentials again and again. We build Shopify stores that make it effortless, and keep the bowl full.",
    "whyHeading": [
      "Let’s build your petcare store,",
      "the one customers come back to."
    ],
    "needsHeading": "What a great petcare store needs.",
    "needs": [
      {
        "title": "Pet profiles",
        "body": "Recommendations by breed, age and size."
      },
      {
        "title": "Auto-reorder",
        "body": "Food and treats delivered before they run out."
      },
      {
        "title": "Bundles and starter kits",
        "body": "New puppy and kitten kits that lift first-order value."
      },
      {
        "title": "Fast, reliable delivery",
        "body": "Clear delivery dates and courier tracking for every order."
      },
      {
        "title": "Community and content",
        "body": "Care guides and stories that keep pet parents coming back."
      },
      {
        "title": "Built for the phone",
        "body": "Quick reorders in a couple of taps."
      }
    ],
    "servicesHeading": "What we do for petcare brands.",
    "services": [
      {
        "title": "3D Shopify store for petcare",
        "body": "Design and build with 3D product views and AR.",
        "href": "/services/3d-shopify-stores"
      },
      {
        "title": "AI agents for petcare",
        "body": "Agents for catalogue, support, stock and reporting.",
        "href": "/services/ai-agents"
      },
      {
        "title": "Growth and conversion for petcare",
        "body": "CRO, ads, email and WhatsApp that pay back.",
        "href": "/services/conversion-optimisation"
      },
      {
        "title": "Shopify development for petcare",
        "body": "Plus builds, migrations and integrations.",
        "href": "/services/shopify-plus"
      }
    ],
    "featuresHeading": "Built for how petcare shoppers buy.",
    "features": [
      {
        "title": "Pet profiles",
        "body": "Save each pet once and get the right products every time."
      },
      {
        "title": "Auto-delivery",
        "body": "Flexible subscriptions with easy skip and swap."
      },
      {
        "title": "Breed guides",
        "body": "Food and care advice tuned to each breed."
      },
      {
        "title": "Quick reorder",
        "body": "Buy the usual again from the home screen."
      }
    ],
    "chooseHeading": "Why petcare brands work with Claraverse.",
    "ctaHeading": "Grow your petcare brand with us.",
    "faqs": [
      {
        "q": "Is Shopify good for petcare brands?",
        "a": "Yes. Shopify handles subscriptions, bundles and repeat orders, which is what most petcare brands rely on."
      },
      {
        "q": "Can you build pet profiles?",
        "a": "Yes. We store pet details and use them to recommend food, sizes and reorder timing."
      },
      {
        "q": "How do subscriptions work?",
        "a": "Customers pick a schedule and can skip, swap or pause any time. We set up reminders and the customer portal."
      },
      {
        "q": "How long does a new store take?",
        "a": "Most go live in six to eight weeks."
      },
      {
        "q": "Do you help with marketing?",
        "a": "Yes. We run performance ads, email and WhatsApp flows and CRO for petcare brands."
      }
    ],
    "featured": "fetch",
    "heroMock": "fetch"
  }
];

export const getIndustryPage = (slug: string) => industryPages.find((p) => p.slug === slug);
