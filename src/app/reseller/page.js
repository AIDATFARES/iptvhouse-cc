import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVHouse | IPTV Reseller Panel: Credit Packs from $399';
const description =
  'IPTVHouse reseller program: credit packs from $399, your own panel and your own prices. Resell 50,000+ channels in 4K with 24/7 WhatsApp backing from the team.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Open client lines', text: 'Create a client in a few clicks, choose the plan length and screens, then pass on the login.' },
  { icon: 'clock', title: 'Renew in good time', text: 'Extend lines that are about to expire so your clients never lose a channel.' },
  { icon: 'doc', title: 'Every login type', text: 'Issue Xtream Codes, an M3U playlist or a MAG portal, whichever your client’s device needs.' },
  { icon: 'coins', title: 'Your balance in view', text: 'See how many credits are left and what a new line will cost before you open it.' },
  { icon: 'gift', title: 'Test lines', text: 'Let a prospect try before paying, just as IPTVHouse does for its own customers.' },
  { icon: 'chat', title: 'Backup from the team', text: 'Message the IPTVHouse team on WhatsApp 24/7 about anything the panel does not cover.' },
];

const lengths = [
  { months: 3, label: '3-month line' },
  { months: 6, label: '6-month line' },
  { months: 12, label: '12-month line' },
];

const startSteps = [
  { title: 'Ask for a demo', text: 'See the panel working and ask whatever you like before spending anything.' },
  { title: 'Choose a credit pack', text: 'Pick a pack below and send the request on WhatsApp.' },
  { title: 'Get your panel login', text: 'We confirm payment and send your reseller access.' },
  { title: 'Open the first line', text: 'Create a client line, hand over the details and point your client to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Resell IPTV with IPTVHouse"
        lead="As an IPTVHouse reseller you get a personal panel and a credit balance. You open client lines, renew them and choose your own prices. Your clients receive the same 50,000+ channels, 4K streams and [setup guides](/installation/) as direct customers, sold under your name."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">See the credit packs <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From credits to client lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits leave your balance when you open or renew a line, so you know your cost before every sale.
          </SectionHead>
          <div className="grid grid--3">
            {lengths.map((l, i) => (
              <Reveal key={l.months} delay={i * 0.05}>
                <div className="card">
                  <h3>{l.label}</h3>
                  <ul className="check-list">
                    {[1, 2, 3].map((n) => (
                      <li key={n}><Icon name="check" /> <span><strong>{l.months * n} credits</strong> for {n} screen{n > 1 ? 's' : ''}</span></li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packs" title="Choose your starting balance" id="packs-title">
            Bigger packs lower the price of each credit. Every pack is confirmed and paid for in the WhatsApp chat.
          </SectionHead>
          <PackPicker />
          <ul className="pack-links" aria-label="Order a credit pack directly">
            {packs.map((p) => (
              <li key={p.credits}>
                <a className="chip" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                  {p.credits} credits, {formatMoney(p.price)}<span className="sr-only"> (opens WhatsApp in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Estimate your margin" id="calc-title">
            Type the number of one-screen clients you expect and the monthly price you plan to charge. The results change as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What the reseller panel does" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Four steps from demo to first client" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients can use the public <Link href="/installation/">setup guides</Link> and the <Link href="/support/">support centre</Link> for free. Buying only for your own home? The <Link href="/pricing/">regular plans</Link> suit you better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Questions resellers ask" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start reselling IPTVHouse today"
        text="Ask for a demo or buy your first credit pack on WhatsApp. We reply day and night."
        primary={{ href: '#packs', label: 'Choose a credit pack' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Talk to the reseller team"
      />
    </>
  );
}
