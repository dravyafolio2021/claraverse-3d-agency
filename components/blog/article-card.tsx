import Link from 'next/link';
import { ArrowIcon } from '@/components/brand';
import { articleTile, blogHref, categoryLabel, formatDate, readTime } from '@/lib/blog';
import type { Article } from '@heycora/sdk';


/** Six curated editorial covers. Keep workspace cover records intact; this draft
 * uses bespoke artwork only for these published topics. All other posts use their CMS cover. */
const EDITORIAL = {
  'shopify-ai-search-seo-readiness-audit': { category:'DISCOVERY / AI SEARCH', lines:['Found by','AI search.'], bg:'#11271D', ink:'#F4F7EF', accent:'#C8F86A', motif:'search' },
  'shopify-cro-sprint-testing-release-worksheet': { category:'CONVERSION / EXECUTION', lines:['30 days.','Better decisions.'], bg:'#EAE3D5', ink:'#252B22', accent:'#99704B', motif:'sprint' },
  'shopify-product-page-cro-audit-checklist': { category:'STOREFRONT / MOBILE', lines:['The mobile','PDP audit.'], bg:'#DDE9D8', ink:'#173923', accent:'#54813E', motif:'mobile' },
  'shopify-cro-diagnostic-revenue-leaks': { category:'CONVERSION / DIAGNOSTICS', lines:['Where revenue','leaks.'], bg:'#E1E8EC', ink:'#23313A', accent:'#637F90', motif:'funnel' },
  'shopify-development-partner-us-dtc': { category:'ENGINEERING / HANDOFF', lines:['Built to','be handed over.'], bg:'#172420', ink:'#F4F7EF', accent:'#B9DB92', motif:'stack' },
  'shopify-redesign-cost-india': { category:'STRATEGY / INVESTMENT', lines:['The economics','of a redesign.'], bg:'#EEE7D8', ink:'#302C26', accent:'#99704B', motif:'compare' },
} as const;
type EditorialArt = (typeof EDITORIAL)[keyof typeof EDITORIAL];

function EditorialCover({ art }: { art: EditorialArt }) {
  const {bg,ink,accent,motif} = art;
  return <svg className="absolute inset-0 block h-full w-full" viewBox="0 0 1200 630" role="presentation" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill={bg}/>
    <path d="M64 110H1136M64 534H1136" stroke={ink} strokeOpacity=".18" strokeWidth="1.5"/>
    <text x="64" y="78" fill={ink} fontFamily="Arial,sans-serif" fontSize="19" fontWeight="600" letterSpacing="3">{art.category}</text>
    <g fontFamily="Arial,Helvetica,sans-serif" fontSize="74" fontWeight="600" letterSpacing="-3.5" fill={ink}>
      <text x="64" y="280">{art.lines[0]}</text>
      <text x="64" y="367" fill={ink}>{art.lines[1]}</text>
    </g>
    <rect x="64" y="419" width="56" height="6" rx="3" fill={accent}/>
    <g transform="translate(752 160)" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      {motif==='search' && <>
        <rect x="4" y="25" width="336" height="300" rx="20" strokeOpacity=".36"/>
        {[0,1,2].map(i=><g key={i} transform={'translate(26 '+(55+i*79)+')'}><rect width="42" height="42" rx="6" fill={accent} fillOpacity={.11} stroke={accent} strokeOpacity=".65"/><path d="M60 10H250M60 28H182" strokeOpacity=".32"/></g>)}
        <circle cx="190" cy="158" r="89" fill={bg} fillOpacity=".87" stroke={accent} strokeWidth="8"/><path d="m254 222 69 69" stroke={accent} strokeWidth="15"/>
        <path d="m153 158 24 24 49-54" stroke={accent} strokeWidth="8"/>
      </>}
      {motif==='sprint' && <>
        <path d="M12 280H336M12 280V25" strokeOpacity=".35"/>
        {[0,1,2,3].map(i=><g key={i}><rect x={29+i*77} y={215-i*48} width="53" height={65+i*48} rx="8" fill={i===3?accent:ink} fillOpacity={i===3?1:.12} stroke="none"/><circle cx={55+i*77} cy={195-i*48} r="6" fill={accent} stroke="none"/></g>)}
        <path d="M55 195 132 147 209 99 286 51" stroke={accent} strokeWidth="4"/>
      </>}
      {motif==='mobile' && <>
        <rect x="82" y="0" width="190" height="340" rx="27" fill={bg} strokeWidth="5"/>
        <rect x="101" y="32" width="152" height="138" rx="9" fill={accent} fillOpacity=".16" stroke="none"/>
        <path d="M125 13H229M104 198H238M104 219H208M104 242H179" strokeOpacity=".45"/>
        <rect x="104" y="267" width="146" height="36" rx="9" fill={accent} stroke="none"/>
        <circle cx="272" cy="244" r="38" fill={bg} stroke={accent} strokeWidth="4"/><path d="m257 244 11 11 20-23" stroke={accent} strokeWidth="5"/>
      </>}
      {motif==='funnel' && <>
        <path d="M12 25H338L286 111H64Z" fill={accent} fillOpacity=".18"/>
        <path d="M78 135H272L233 209H117Z" fill={accent} fillOpacity=".3"/>
        <path d="M128 233H222L199 304H151Z" fill={accent} fillOpacity=".55"/>
        <path d="M286 115 338 146M234 211 284 242" stroke={accent} strokeWidth="3" strokeDasharray="6 9"/>
        <circle cx="341" cy="148" r="9" fill={accent} stroke="none"/><circle cx="287" cy="244" r="9" fill={accent} stroke="none"/>
      </>}
      {motif==='stack' && <>
        {[0,1,2].map(i=><g key={i} transform={'translate('+(22+i*20)+' '+(4+i*91)+')'}><rect width="280" height="74" rx="10" fill={bg} stroke={accent} strokeOpacity={.8-i*.18}/><path d="M21 27H141M21 46H105" strokeOpacity=".4"/><path d="m230 37 10 10 19-21" stroke={accent} strokeWidth="4"/></g>)}
        <path d="M8 14V283M8 14h8M8 283h8" strokeOpacity=".45"/>
      </>}
      {motif==='compare' && <>
        <rect x="10" y="48" width="147" height="244" rx="13" strokeOpacity=".4"/>
        <rect x="185" y="6" width="159" height="286" rx="13" strokeWidth="4"/>
        <path d="M26 75H141M201 34H328" strokeOpacity=".4"/>
        <rect x="26" y="92" width="115" height="82" rx="5" fill={ink} fillOpacity=".08" stroke="none"/>
        <rect x="201" y="51" width="127" height="124" rx="6" fill={accent} fillOpacity=".24" stroke="none"/>
        <path d="M26 194H141M26 211H104M201 197H328M201 215H290" strokeOpacity=".45"/>
        <rect x="201" y="238" width="127" height="32" rx="6" fill={accent} stroke="none"/>
        <path d="M144 155H195m-10-10 10 10-10 10" stroke={accent} strokeWidth="5"/>
      </>}
    </g>
    <text x="64" y="576" fill={ink} opacity=".65" fontFamily="Arial,sans-serif" fontSize="17" letterSpacing="2">FIELD NOTES</text>
  </svg>;
}

/** The article's cover image, or a typographic cover built from its title when it has none. */
export function Cover({ a, label, size = 'card', className = '' }: { a: Article; label?: string; size?: 'card' | 'feature' | 'hero'; className?: string }) {
  const t = articleTile(a);
  const art = EDITORIAL[a.slug as keyof typeof EDITORIAL];
  const fs = size === 'card' ? 'text-[clamp(20px,1.9vw,26px)]' : size === 'feature' ? 'text-[clamp(24px,3vw,42px)]' : 'text-[clamp(22px,2.4vw,32px)]';
  return (
    <div className={`relative isolate overflow-hidden ${className}`} style={{ background: art?.bg || (a.cover?.url ? '#eef0eb' : t.bg) }}>
      {art ? <EditorialCover art={art}/> : a.cover?.url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={a.cover.url} srcSet={a.cover.srcset || undefined} alt={a.cover.alt || ''} loading={size === 'card' ? 'lazy' : 'eager'} width={a.cover.width || undefined} height={a.cover.height || undefined} className="absolute inset-0 h-full w-full object-contain object-center" />
      ) : (
        <>
          <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.22]" style={{ backgroundImage: `radial-gradient(${t.accent} 1.1px, transparent 1.3px)`, backgroundSize: '18px 18px', maskImage: 'linear-gradient(200deg,#000 10%,transparent 65%)', WebkitMaskImage: 'linear-gradient(200deg,#000 10%,transparent 65%)' }} />
          <span aria-hidden="true" className="absolute -top-[30%] -right-[18%] -z-10 aspect-square w-[70%] rounded-full border opacity-30" style={{ borderColor: t.accent }} />
          <span aria-hidden="true" className="absolute -top-[14%] -right-[4%] -z-10 aspect-square w-[42%] rounded-full opacity-[.16]" style={{ background: t.accent }} />
          <span className="absolute inset-0 flex flex-col justify-between p-[clamp(18px,2.4vw,32px)]" style={{ color: t.ink }}>
            <span className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase" style={{ color: t.accent }}>{label || 'Claraverse notes'}</span>
            {size === 'hero' ? (
              <span className="font-display text-[clamp(64px,9vw,128px)] leading-[0.8] font-semibold tracking-[-0.08em] opacity-90" aria-hidden="true">
                {(label || a.title || 'C').trim().slice(0, 1).toUpperCase()}
              </span>
            ) : (
              <span className={`${size === 'feature' ? 'line-clamp-5' : 'line-clamp-4'} font-display ${fs} leading-[1.05] font-semibold tracking-[-0.05em] text-balance`}>{a.title}</span>
            )}
          </span>
        </>
      )}
    </div>
  );
}

const meta = (a: Article, withAuthor?: boolean) => [withAuthor ? a.author || 'Claraverse team' : '', formatDate(a.published_at), readTime(a)].filter(Boolean).join(' · ');

export function FeaturedArticle({ a, categories }: { a: Article; categories: Record<string, string> }) {
  const cat = categoryLabel(a.category, categories);
  return (
    <Link href={blogHref(a.slug)} className="group grid gap-x-12 gap-y-6 text-ink no-underline lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center">
      <Cover a={a} label={cat || 'Featured'} size="feature" className="aspect-[1024/538] rounded-[24px] transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-1.5" />
      <div className="flex min-w-0 flex-col gap-4">
        <span className="self-start rounded-chip bg-lime px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] uppercase">Latest</span>
        {a.cover?.url ? <span className="font-display text-[clamp(24px,2.6vw,34px)] leading-[1.1] font-semibold tracking-[-0.05em]">{a.title}</span> : null}
        {a.excerpt ? <span className="line-clamp-4 text-[17px] leading-relaxed text-muted">{a.excerpt}</span> : null}
        <span className="text-[13px] text-sage">{meta(a, true)}</span>
        <span className="mt-2 inline-flex items-center gap-2 font-semibold text-forest">
          Read article <ArrowIcon />
        </span>
      </div>
    </Link>
  );
}

export function ArticleCard({ a, categories }: { a: Article; categories: Record<string, string> }) {
  const cat = categoryLabel(a.category, categories);
  return (
    <Link href={blogHref(a.slug)} className="group flex min-w-0 flex-col gap-4 text-ink no-underline">
      <Cover a={a} label={cat} className="aspect-[1024/538] rounded-[18px] transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-1.5" />
      <span className="flex flex-col gap-2 px-1">
        {a.cover?.url ? <span className="font-display text-[19px] leading-[1.2] font-semibold tracking-[-0.045em]">{a.title}</span> : null}
        {a.excerpt ? <span className="line-clamp-2 text-[14.5px] leading-relaxed text-muted">{a.excerpt}</span> : null}
        <span className="text-[12.5px] text-sage">{meta(a)}</span>
      </span>
    </Link>
  );
}
