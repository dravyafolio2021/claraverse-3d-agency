/** Shape of a long-form service page. Content lives in lib/service-longform.ts. */

export type LFItem = { t: string; d: string; href?: string };

export type LFGuideSection = {
  h: string;
  p?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
  after?: string;
};

export type Longform = {
  /** Service group shown in the breadcrumb. */
  crumb: string;
  h1: [string, string];
  lede: string;
  cta: string;
  hero: {
    title: string;
    sub: string;
    badge: string;
    rows: [string, string, string][];
    card: { label: string; items: string[]; pill: string };
    chip: string;
  };
  overview: { eyebrow: string; h: [string, string]; p: [string, string]; facts: [string, string][]; note?: string };
  benefits: { h: [string, string]; items: LFItem[] };
  why: { h: [string, string]; p: string; points: [string, string][] };
  services: { h: [string, string]; note: string; items: LFItem[] };
  lead: { t: string; d: string; cta: string };
  projects: string[];
  tool: { key: string; cta: string; eyebrow: string; h: [string, string]; p: string };
  guide: { h: [string, string]; intro: string; sections: LFGuideSection[] };
  steps: { h: [string, string]; items: LFItem[] };
  compare?: { eyebrow: string; h: [string, string]; p: string; cols: string[]; rows: string[][] };
  faqTitle: [string, string];
  faqs: { q: string; a: string }[];
  audit: { label: string; bullets: string[]; challenges: string[] };
};
