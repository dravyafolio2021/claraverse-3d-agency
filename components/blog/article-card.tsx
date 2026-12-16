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
  const display = 'var(--font-display), Arial, sans-serif';
  const sans = 'var(--font-sans), Arial, sans-serif';
  const title = (x:number,y:number,lines:readonly string[],size=62,color: string = ink) => <g style={{fontFamily:display}} fontSize={size} fontWeight="600" letterSpacing={-size*.045} fill={color}>{lines.map((line,i)=><text key={i} x={x} y={y+i*size*1.13}>{line}</text>)}</g>;
  const label = (x:number,y:number,value:string,color: string = ink) => <text x={x} y={y} fill={color} style={{fontFamily:sans}} fontSize="23" fontWeight="600" letterSpacing="1.8">{value}</text>;
  const small = (x:number,y:number,value:string,color: string = ink) => <text x={x} y={y} fill={color} style={{fontFamily:sans}} fontSize="25" fontWeight="500">{value}</text>;
  return <svg className="absolute inset-0 block h-full w-full" viewBox="0 0 1200 630" role="presentation" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill={bg}/>
    {motif==='search' && <>
      <path d="M730 0H1200V630H730Z" fill="#1C392B"/>
      {[0,1,2,3,4].map(i=><circle key={i} cx="970" cy="315" r={90+i*52} fill="none" stroke="#D6E8C6" strokeOpacity=".09" strokeWidth="1.5"/>)}
      {label(65,79,'AI SEARCH / SHOPIFY',accent)}
      {title(65,242,['Found by','AI search.'],78)}
      {small(69,444,'A practical readiness audit','#C9D8C9')}
      <path d="M69 487H126" stroke={accent} strokeWidth="7" strokeLinecap="round"/>
      <g transform="translate(710 130) rotate(-6 200 170)">
        <rect x="8" y="15" width="404" height="336" rx="26" fill="#081710" opacity=".45"/>
        <rect width="404" height="336" rx="26" fill="#F1F5EC"/>
        <rect x="24" y="24" width="356" height="56" rx="13" fill="#DCE7D7"/>
        <circle cx="52" cy="52" r="12" fill="none" stroke="#254332" strokeWidth="3"/><path d="m61 61 10 10" stroke="#254332" strokeWidth="3" strokeLinecap="round"/>
        <path d="M90 52H285" stroke="#779180" strokeWidth="5" strokeLinecap="round"/>
        {[0,1,2].map(i=><g key={i} transform={'translate(24 '+(101+i*71)+')'}><rect width="356" height="57" rx="10" fill={i===0?'#D0EAB0':'#FFFFFF'}/><rect x="12" y="12" width="35" height="33" rx="6" fill="#66875D" opacity={i===0?1:.25}/><path d="M65 20H210M65 37H170" stroke="#254332" opacity=".45" strokeWidth="4" strokeLinecap="round"/>{i===0&&<path d="m310 27 9 9 17-18" fill="none" stroke="#244A1A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>}</g>)}
      </g>
      <g transform="translate(1030 420)"><circle r="66" fill={accent}/><path d="M0-36V36M-36 0H36M-25-25 25 25M25-25-25 25" stroke="#173923" strokeWidth="5" strokeLinecap="round"/></g>
    </>}
    {motif==='sprint' && <>
      {label(64,76,'THE CRO SPRINT', '#765738')}
      <path d="M64 105H1136" stroke={ink} strokeOpacity=".18" strokeWidth="2"/>
      <text x="52" y="367" fill={ink} style={{fontFamily:display}} fontSize="252" fontWeight="600" letterSpacing="-20">30</text>
      <text x="405" y="365" fill="#99704B" style={{fontFamily:display}} fontSize="61" fontWeight="600" letterSpacing="-4">days.</text>
      {title(662,215,['Test. Learn.','Release.'],59)}
      {small(666,365,'A structured testing plan')}
      <g transform="translate(64 443)">
        {['Audit','Fix','Release','Measure'].map((name,i)=><g key={name} transform={'translate('+i*271+' 0)'}><rect width="252" height="117" rx="13" fill={i===3?'#332E26':'#F7F3EA'} stroke="#B5A38D" strokeOpacity=".5"/><text x="19" y="34" fill={i===3?'#DAB994':'#87684C'} style={{fontFamily:sans}} fontSize="21" fontWeight="600">0{i+1}</text><text x="19" y="86" fill={i===3?'#F7F3EA':ink} style={{fontFamily:sans}} fontSize="33" fontWeight="600">{name}</text></g>)}
      </g>
    </>}
    {motif==='mobile' && <>
      <rect width="510" height="630" fill="#C7D9BD"/>
      <circle cx="250" cy="315" r="220" fill="#E8F0E1"/>
      <circle cx="250" cy="315" r="192" fill="none" stroke="#65865D" strokeOpacity=".2" strokeWidth="2"/>
      <g transform="translate(126 62) rotate(-8 128 249)">
        <rect x="12" y="15" width="250" height="492" rx="37" fill="#173923" opacity=".13"/>
        <rect width="250" height="492" rx="37" fill="#173923"/>
        <rect x="10" y="10" width="230" height="472" rx="29" fill="#F9FAF5"/>
        <rect x="92" y="21" width="66" height="13" rx="7" fill="#173923"/>
        <rect x="25" y="58" width="200" height="204" rx="12" fill="#E2E8D7"/>
        <ellipse cx="125" cy="234" rx="63" ry="12" fill="#83987B" opacity=".2"/>
        <rect x="87" y="99" width="76" height="122" rx="18" fill="#77916A"/><rect x="103" y="76" width="44" height="32" rx="7" fill="#344F32"/><rect x="97" y="139" width="56" height="38" rx="5" fill="#E4E8D8"/>
        <path d="M28 287H188M28 307H132" stroke="#344F32" strokeOpacity=".6" strokeWidth="6" strokeLinecap="round"/>
        {[0,1,2].map(i=><rect key={i} x={28+i*47} y="335" width="35" height="30" rx="5" fill={i===0?'#B3D28C':'#E6E9E2'} stroke="#79936E" strokeOpacity=".6"/>)}
        <rect x="26" y="391" width="198" height="50" rx="11" fill="#244A1A"/><path d="M75 416H175" stroke="#F3F6ED" strokeWidth="5" strokeLinecap="round"/>
      </g>
      <g transform="translate(397 416)"><circle r="51" fill="#244A1A"/><path d="m-21 0 14 14 29-32" fill="none" stroke="#D5F5A3" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/></g>
      {label(566,84,'MOBILE COMMERCE','#476E42')}
      {title(563,252,['The mobile','PDP audit.'],65)}
      {small(568,426,'Clarity. Trust. Conversion.')}
      <path d="M568 477H1130" stroke="#54813E" strokeOpacity=".35" strokeWidth="2"/>
    </>}
    {motif==='funnel' && <>
      {label(64,77,'CONVERSION DIAGNOSTICS','#506C7E')}
      {title(63,187,['Where revenue leaks.'],66)}
      <path d="M64 225H1136" stroke={ink} strokeOpacity=".2" strokeWidth="2"/>
      <g transform="translate(64 281)">
        {['Product page','Cart','Checkout'].map((name,i)=><g key={name} transform={'translate('+(i*376)+' 0)'}><rect width="320" height="201" rx="18" fill={i===2?'#263E4B':'#F2F5F5'} stroke="#8AA1AE" strokeOpacity=".5"/><text x="24" y="45" fill={i===2?'#ADC4CD':'#637F90'} style={{fontFamily:sans}} fontSize="22" fontWeight="600">0{i+1}</text><text x="24" y="104" fill={i===2?'#F6F8F7':ink} style={{fontFamily:sans}} fontSize="33" fontWeight="600">{name}</text><rect x="24" y="141" width="272" height="13" rx="6" fill={i===2?'#647B87':'#C8D5DB'}/><rect x="24" y="141" width={i===0?232:i===1?164:106} height="13" rx="6" fill={i===2?'#BBDE9E':'#668496'}/>{i<2&&<g><path d="M321 100H369" stroke="#506C7E" strokeWidth="3" strokeDasharray="5 5"/><circle cx="347" cy="100" r="10" fill="#D7A27E" stroke={bg} strokeWidth="3"/></g>}</g>)}
      </g>
      {small(64,556,'Find the friction before you fix the funnel.','#506C7E')}
    </>}
    {motif==='stack' && <>
      <rect x="0" y="0" width="501" height="630" fill="#243B30"/>
      <path d="M0 490 501 185M0 550 501 245M0 610 501 305" stroke="#A6C5A1" strokeOpacity=".09" strokeWidth="2"/>
      <g transform="translate(72 91) rotate(-8 180 220)">
        <rect x="30" y="29" width="325" height="420" rx="21" fill="#B4D0AB" opacity=".26"/>
        <rect x="14" y="14" width="325" height="420" rx="21" fill="#CAD7C8"/>
        <rect width="325" height="420" rx="21" fill="#F2F5EA"/>
        <rect x="29" y="29" width="84" height="12" rx="6" fill="#72936A"/>
        <text x="29" y="99" fill="#20372A" style={{fontFamily:display}} fontWeight="600" fontSize="32">Handoff</text>
        {['Architecture','Integrations','QA & release','Documentation'].map((name,i)=><g key={name} transform={'translate(28 '+(133+i*61)+')'}><rect width="269" height="46" rx="8" fill="#DEE7D9"/><rect x="11" y="11" width="24" height="24" rx="5" fill="#B5D796"/><path d="m16 23 5 5 9-11" fill="none" stroke="#244A1A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/><text x="47" y="30" fill="#294334" style={{fontFamily:sans}} fontSize="19" fontWeight="600">{name}</text></g>)}
      </g>
      {label(557,84,'SHOPIFY ENGINEERING',accent)}
      {title(555,231,['Built to','be handed','over.'],64)}
      {small(558,501,'An engineering checklist','#C1D3C1')}
    </>}
    {motif==='compare' && <>
      {label(64,77,'REDESIGN / INVESTMENT','#856344')}
      {title(64,208,['The economics','of a redesign.'],63)}
      {small(67,385,'Budget with the scope in mind.','#856344')}
      <path d="M67 440H466" stroke="#99704B" strokeOpacity=".55" strokeWidth="2"/>
      <g transform="translate(650 104)">
        {['Targeted fixes','Theme redesign','Custom build'].map((name,i)=><g key={name} transform={'translate('+(i*24)+' '+(i*134)+')'}><rect width="410" height="115" rx="15" fill={i===2?'#3D3329':'#F8F5EE'} stroke="#B9A78F" strokeOpacity=".6"/><text x="23" y="35" fill={i===2?'#D5BD9E':'#99704B'} style={{fontFamily:sans}} fontSize="21" fontWeight="600">0{i+1} / SCOPE</text><text x="23" y="84" fill={i===2?'#F8F5EE':ink} style={{fontFamily:sans}} fontSize="30" fontWeight="600">{name}</text><path d="M364 70h20m-8-8 8 8-8 8" stroke={i===2?'#D5BD9E':'#99704B'} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>)}
      </g>
      <path d="M64 553H1136" stroke={ink} strokeOpacity=".15" strokeWidth="2"/>
      {label(64,591,'SHOPIFY REDESIGN · INDIA','#856344')}
    </>}
  </svg>;
}

/** The article's cover image, or a typographic cover built from its title when it has none. */
export function Cover({ a, label, size = 'card', className = '' }: { a: Article; label?: string; size?: 'card' | 'feature' | 'hero'; className?: string }) {
  const t = articleTile(a);
  const art = Object.hasOwn(EDITORIAL, a.slug) ? EDITORIAL[a.slug as keyof typeof EDITORIAL] : undefined;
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
        {(a.cover?.url || Object.hasOwn(EDITORIAL, a.slug)) ? <span className="font-display text-[clamp(24px,2.6vw,34px)] leading-[1.1] font-semibold tracking-[-0.05em]">{a.title}</span> : null}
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
        {(a.cover?.url || Object.hasOwn(EDITORIAL, a.slug)) ? <span className="line-clamp-2 font-display text-[19px] leading-[1.2] font-semibold tracking-[-0.045em]">{a.title}</span> : null}
        {a.excerpt ? <span className="line-clamp-3 text-[14.5px] leading-relaxed text-muted">{a.excerpt}</span> : null}
        <span className="text-[12.5px] text-sage">{meta(a)}</span>
      </span>
    </Link>
  );
}
