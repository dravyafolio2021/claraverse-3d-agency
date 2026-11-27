import type { Metadata } from 'next';
import { brand } from '@/lib/brand';
import { ArrowIcon, Button, Card, Chip, Container, Eyebrow, Heading, Lead, Muted, Section, Stat, Wordmark } from '@/components/brand';

export const metadata: Metadata = {
  title: 'Brand system — Claraverse',
  robots: { index: false, follow: false },
};

const swatches: { name: string; token: string; hex: string; dark?: boolean }[] = [
  { name: 'Soft Paper', token: 'paper', hex: brand.color.paper },
  { name: 'Night Ink', token: 'ink', hex: brand.color.ink, dark: true },
  { name: 'Signal Lime', token: 'lime', hex: brand.color.lime },
  { name: 'Active Leaf', token: 'leaf', hex: brand.color.leaf },
  { name: 'Forest', token: 'forest', hex: brand.color.forest, dark: true },
  { name: 'Mint', token: 'mint', hex: brand.color.mint },
  { name: 'Sage', token: 'sage', hex: brand.color.sage },
  { name: 'Muted text', token: 'muted', hex: brand.color.muted, dark: true },
  { name: 'Line', token: 'line', hex: brand.color.line },
  { name: 'Surface', token: 'surface', hex: brand.color.surface },
];

const typeScale = [
  { token: 'text-hero', sample: 'claraverse' },
  { token: 'text-h1', sample: 'Built in 3D.' },
  { token: 'text-h2', sample: 'Run by agents.' },
  { token: 'text-h3', sample: 'Shopify development' },
];

const radii = [
  ['rounded-chip', 'chip'],
  ['rounded-field', 'field'],
  ['rounded-tile', 'tile'],
  ['rounded-card', 'card'],
  ['rounded-panel', 'panel'],
] as const;

/** Internal reference page for the brand foundation. Not linked from the site and not indexed. */
export default function BrandPage() {
  return (
    <main id="main-content" className="pb-28 font-sans">
      <Container className="flex flex-col gap-5 pt-16 md:pt-24">
        <Eyebrow>Brand system</Eyebrow>
        <Heading as="h1" size="h1">
          Claraverse foundation. <Muted>Tokens and building blocks.</Muted>
        </Heading>
        <Lead>Every page on the new site is built from these colours, type styles and components. Change a token in app/globals.css and it updates everywhere.</Lead>
      </Container>

      <Section>
        <Container className="flex flex-col gap-6">
          <Heading size="h3">Colour</Heading>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {swatches.map((s) => (
              <div key={s.token} className="overflow-hidden rounded-tile border border-line bg-surface">
                <div className="h-24" style={{ background: s.hex }} />
                <div className="flex flex-col gap-0.5 p-3 text-[13px]">
                  <b>{s.name}</b>
                  <span className="text-muted">
                    {s.token} · {s.hex}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="flex flex-col gap-6">
          <Heading size="h3">Type</Heading>
          <div className="flex flex-col divide-y divide-line border-y border-line">
            {typeScale.map((t) => (
              <div key={t.token} className="grid gap-2 py-6 md:grid-cols-[180px_1fr] md:items-baseline">
                <code className="text-[13px] text-muted">{t.token}</code>
                <p className={`m-0 font-display font-semibold ${t.token}`}>{t.sample}</p>
              </div>
            ))}
            <div className="grid gap-2 py-6 md:grid-cols-[180px_1fr] md:items-baseline">
              <code className="text-[13px] text-muted">text-lead · Inter</code>
              <Lead>We build immersive Shopify stores, then put AI agents to work running them, reviewed by our team.</Lead>
            </div>
            <div className="grid gap-2 py-6 md:grid-cols-[180px_1fr] md:items-baseline">
              <code className="text-[13px] text-muted">Eyebrow</code>
              <Eyebrow>What we do</Eyebrow>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="flex flex-col gap-6">
          <Heading size="h3">Buttons and chips</Heading>
          <div className="flex flex-wrap items-center gap-3">
            <Button arrow>Start a project</Button>
            <Button variant="lime" arrow>
              Book an audit
            </Button>
            <Button variant="outline">All services</Button>
            <Button variant="soft">See our work</Button>
            <Button variant="ghost" arrow>
              Read case study
            </Button>
            <Button size="lg" arrow>
              Get my plan
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Chip>Supplements</Chip>
            <Chip tone="lime">Client · Fashion</Chip>
            <Chip tone="ink">AI CMO</Chip>
            <Chip tone="outline">Shopify Plus</Chip>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="flex flex-col gap-6">
          <Heading size="h3">Shape and depth</Heading>
          <div className="flex flex-wrap gap-4">
            {radii.map(([cls, name]) => (
              <div key={name} className="flex flex-col items-center gap-2 text-[13px] text-muted">
                <div className={`size-24 border border-line bg-mint ${cls}`} />
                {cls}
              </div>
            ))}
            <Card className="w-56 shadow-card">
              <b>shadow-card</b>
              <p className="m-0 mt-1 text-sm text-muted">Lifted cards and panels.</p>
            </Card>
          </div>
        </Container>
      </Section>

      <Section panel tone="ink">
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          <div className="flex flex-col gap-4">
            <Eyebrow onDark dot>
              Panel · ink
            </Eyebrow>
            <Heading size="h2">
              Dark bands. <Muted>Always rounded.</Muted>
            </Heading>
            <Lead onDark>Sections that need weight sit in a rounded Night Ink panel, never a hard-edged band.</Lead>
            <div>
              <Button variant="lime" arrow>
                Get an AI team on my store
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Stat value="24" suffix="+" label="Projects" onDark />
            <Stat value="92" suffix="%" label="Client satisfaction" onDark />
            <Stat value="4" label="Years on Shopify" onDark />
          </div>
        </div>
      </Section>

      <Section panel tone="mint">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-col gap-3">
            <Eyebrow>Panel · mint</Eyebrow>
            <Heading size="h2">Let’s build what’s next.</Heading>
          </div>
          <div className="flex items-center gap-4">
            <Wordmark className="text-[28px]" />
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-ink text-lime">
              <ArrowIcon direction="up-right" />
            </span>
          </div>
        </div>
      </Section>
    </main>
  );
}
