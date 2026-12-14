import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/site/page-shell';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { ArrowIcon } from '@/components/brand';
import { getGuides, guideReaderHref, type Guide } from '@/lib/cora-server';
import '@/components/blog/blog.css';
import './guides.css';

export const metadata: Metadata = {
  title: 'Guides & playbooks | Claraverse',
  description: 'Practical Shopify, CRO and D2C growth guides from the Claraverse studio.',
  alternates: { canonical: '/guides' },
};

function chapterCount(g: Guide) { return g.chapter_count ?? g.chapters?.length ?? 0; }
function label(g: Guide) { return g.kind ? g.kind.replace(/[_-]/g,' ') : 'Guide'; }
function Book({g}: {g: Guide}) {
  return <div className="guide-book" aria-label={g.title}>
    <div className="guide-book-face">
      {g.cover?.url ? <img src={g.cover.url} alt="" width={g.cover.width} height={g.cover.height} loading="lazy" /> : null}
      <div className="guide-book-shade" />
      <span className="guide-book-label">{label(g)}</span>
      <div className="guide-book-text"><strong>{g.title}</strong><div><span>{chapterCount(g) ? chapterCount(g) + ' chapters' : 'Claraverse guide'}</span><b>CLARAVERSE</b></div></div>
    </div>
  </div>;
}
function GuideCard({g}: {g: Guide}) {
  return <article className="guide-card">
    <Link className="guide-card-visual editorial-dark" href={guideReaderHref(g)} aria-label={'Read ' + g.title}><Book g={g}/></Link>
    <div className="guide-card-info">
      <span className="guide-tag">{g.topic || label(g)}</span>
      <h3><Link href={guideReaderHref(g)}>{g.title}</Link></h3>
      {g.summary ? <p>{g.summary}</p> : null}
      <div className="guide-card-meta">{[chapterCount(g) ? chapterCount(g)+' chapters' : '',g.read_time].filter(Boolean).join(' · ')}</div>
      <Link className="guide-read-link" href={guideReaderHref(g)}>Start reading <ArrowIcon size={15}/></Link>
    </div>
  </article>;
}
export default async function GuidesPage() {
  const guides = await getGuides();
  const [featured, ...other] = guides;
  return <PageShell footerCta={false}>
    <header className="editorial-dark guide-hero">
      <div className="gutter mx-auto max-w-page guide-hero-grid">
        <div className="guide-hero-copy">
          <span className="guide-hero-pill">▤ &nbsp; Guides &amp; playbooks</span>
          <h1>Practical playbooks.<br/><span>Build what works.</span></h1>
          <p>Chapter-by-chapter systems for Shopify, conversion and D2C growth. Real insights, ready to put into practice.</p>
          {featured ? <a className="editorial-cta guide-hero-cta" href="#featured-guide">Explore the guides <ArrowIcon size={15}/></a> : null}
        </div>
        {guides.length ? <div className="guide-book-stack" aria-hidden="true">
          {guides.slice(0,3).map((g,i)=><div key={g.slug} className={'guide-stack-item guide-stack-'+i}><Book g={g}/></div>)}
        </div> : null}
      </div>
    </header>
    <div className="editorial-paper guide-paper">
      <div className="gutter mx-auto max-w-page">
        {featured ? <>
          <section id="featured-guide" aria-label="Featured playbook">
            <h2 className="guide-section-title">Start with the latest. <span>Then keep going.</span></h2>
            <article className="guide-feature editorial-dark">
              <div className="guide-feature-cover"><Book g={featured}/></div>
              <div className="guide-feature-copy">
                <div className="guide-tags"><span className="guide-tag guide-tag-accent">Featured</span><span className="guide-tag">{label(featured)}</span>{featured.topic ? <span className="guide-tag">{featured.topic}</span> : null}</div>
                <h3>{featured.title}</h3>
                {featured.summary ? <p>{featured.summary}</p> : null}
                {featured.chapters?.length ? <ol className="guide-chapters">{featured.chapters.slice(0,4).map((c,i)=><li key={c.slug || i}><span>{String(i+1).padStart(2,'0')}</span><b>{c.label || c.title || 'Chapter '+(i+1)}</b>{c.locked ? <small aria-label="Locked">🔒</small> : null}</li>)}</ol> : null}
                <Link href={guideReaderHref(featured)} className="editorial-cta guide-feature-button">Start reading {featured.read_time ? ' · '+featured.read_time : ''} <ArrowIcon size={15}/></Link>
                {featured.capture && featured.capture !== 'off' ? <small className="guide-note">Continue in the guide reader. Some chapters may require sign-up.</small> : null}
              </div>
            </article>
          </section>
          {other.length ? <section className="guide-library" aria-label="All guides"><h2 className="guide-section-title">Explore the <span>library.</span></h2><div className="guide-grid">{other.map(g=><GuideCard key={g.slug} g={g}/>)}</div></section> : null}
        </> : <section className="guide-empty"><h2>Our guide library is being prepared.</h2><p>Explore our latest articles for practical Shopify and D2C insights.</p><Link href="/blog" className="editorial-cta">Read the journal <ArrowIcon size={15}/></Link></section>}
        <section className="guide-end editorial-dark"><div><span className="editorial-kicker">PUT THE PLAYBOOK INTO ACTION</span><h2>Ready to grow your store?</h2><p>Let's work on your next Shopify conversion opportunity.</p></div><StartProjectButton source="guides" className="editorial-cta">Start a project <ArrowIcon size={15}/></StartProjectButton></section>
      </div>
    </div>
  </PageShell>;
}
