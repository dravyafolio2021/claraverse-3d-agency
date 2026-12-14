import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowIcon } from '@/components/brand';
import { ArticleList } from '@/components/blog/article-list';
import { Cover } from '@/components/blog/article-card';
import { Newsletter } from '@/components/blog/newsletter';
import { PageShell } from '@/components/site/page-shell';
import { blogHref, categoryLabel, formatDate, readTime } from '@/lib/blog';
import { getArticles, getCategoryNames } from '@/lib/cora-server';
import '@/components/blog/blog.css';

export const metadata: Metadata = {
  title: 'Journal | Shopify, conversion and D2C growth',
  description: 'Practical notes from the Claraverse studio on Shopify, conversion optimisation and growing D2C brands.',
  alternates: {canonical:'/blog'},
};

export default async function BlogPage() {
  const [articles,categories] = await Promise.all([getArticles(),getCategoryNames()]);
  const lead = articles[0];
  // Only display metadata in the client-side search/filter UI, never serialize entire article bodies.
  const cards = articles.map(a=>({...a,read_time:readTime(a),body:undefined}));
  return <PageShell footerCta={false}>
    <header className="editorial-dark editorial-hero">
      <div className="gutter mx-auto max-w-page editorial-hero-grid">
        <div className="editorial-copy">
          <span className="editorial-kicker">THE CLARAVERSE JOURNAL</span>
          <h1 className="journal-title">Insights for<br/><span>better commerce.</span></h1>
          <p className="editorial-description">Practical ideas on Shopify, conversion, customer experience and growth. Written for the people building D2C brands.</p>
          <Link href="/resources/guides" className="editorial-secondary-link">Explore our guides &amp; playbooks →</Link>
        </div>
        {lead ? <Link href={blogHref(lead.slug)} className="journal-lead">
          <Cover a={lead} label={categoryLabel(lead.category,categories)||'Latest article'} size="feature" className="journal-lead-cover"/>
          <span className="journal-lead-meta">{[categoryLabel(lead.category,categories),formatDate(lead.published_at),readTime(lead)].filter(Boolean).join(' · ')}</span>
          <strong>{lead.title}</strong><span className="journal-lead-link">Read the article <ArrowIcon size={15}/></span>
        </Link> : null}
      </div>
    </header>
    <div className="editorial-paper">
      <section className="gutter mx-auto max-w-page" aria-label="Journal articles">
        {cards.length ? <ArticleList articles={cards} categories={categories}/> : <div className="journal-empty"><h2>New insights are on the way.</h2><p>Our journal will feature published articles from the Claraverse workspace.</p><Link href="/resources/guides" className="editorial-cta">Browse guides <ArrowIcon size={15}/></Link></div>}
      </section>
      <section className="gutter mx-auto max-w-page py-[clamp(48px,8vw,96px)]" aria-label="Newsletter"><Newsletter/></section>
    </div>
  </PageShell>;
}
