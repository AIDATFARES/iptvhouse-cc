import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'IPTVHouse | Premium 4K IPTV for the USA, Canada & Europe';
const description =
  'IPTVHouse: the best IPTV subscription and #1 IPTV service in the USA, Canada & Europe: 50,000+ channels, 200,000+ VOD movies & series in 4K, free trial and 24/7 support.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: copy on the left, framed player screenshot on the right */}
      <section className="mi-hero" aria-labelledby="hero-title">
        <div className="container mi-hero__inner">
          <div className="mi-hero__copy hero-enter">
            <p className="mi-hero__pill">
              <b>4K</b> {homeFrom ? `IPTV plans from ${homeFrom}` : 'The IPTVHouse website'}
            </p>
            <h1 id="hero-title">
              <span className="gradient-text">IPTVHouse</span>: the Premier IPTV Provider for the USA, Canada and Europe
            </h1>
            <p className="lead">
              Welcome to IPTV House, the IPTV service that puts <Link href="/channels/">50,000+ live channels</Link> and over 200,000 films and series on the TV you already own, in up to 4K and from servers with 99.9% uptime. Pick the <Link href="/devices/">device</Link> you like, follow its <Link href="/installation/">setup guide</Link> and you are watching in minutes.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See subscription plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Ask for a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="mi-hero__points">
              <li><Icon name="spark" /> Up to 4K</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp</li>
            </ul>
          </div>

          <div className="mi-hero__stage">
            <div className="hero__screen">
              <Image
                src="/images/shots/ih-hero.webp"
                alt="IPTVHouse player showing a live sports channel next to a list of sports channels and the programme guide"
                width={1600}
                height={788}
                sizes="(max-width: 960px) 100vw, 600px"
                priority
                unoptimized
              />
              <p className="hero__caption">A real player screenshot: live sport, a channel list and the guide in one window.</p>
              <span className="hero__badge hero__badge--a"><Icon name="tv" /> {facts.channelCount.toLocaleString('en-US')}+ channels</span>
              <span className="hero__badge hero__badge--b"><Icon name="spark" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 screens'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Spec sheet of confirmed facts */}
      <section className="specs" aria-label="IPTVHouse at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Three simple steps from order to first channel" id="how-title">
            No engineer, no dish on the wall, no box to rent. A [supported device](/devices/) and a broadband line are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Choose your IPTV subscription" id="plans-title">
            Each plan opens the whole [channel list](/channels/), the on-demand library, 4K and Full HD streams, the TV guide and [round-the-clock help](/support/). Longer plans cost less per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Player screenshot showcase */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player screenshots" title="A look inside the IPTVHouse player" id="gallery-title">
            Plain captures from a player app: live sport with its schedule, network and local stations, drama, films and whole series. It all comes with one [IPTVHouse plan](/pricing/), and the [channels page](/channels/) shows how it is grouped.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Ready to watch these channels on your own screen?</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link>, or ask whether a channel you follow is in the list.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Live TV and on-demand, sorted into clear sections" id="cats-title">
            Sport, films, news, family and world TV each have their own place, so tonight’s match or the next episode is a few clicks from the main menu.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Plan builder */}
      <section className="section" id="build" aria-labelledby="build-title">
        <div className="container">
          <div className="build-intro">
            <Reveal>
              <span className="eyebrow">Plan builder</span>
              <h2 id="build-title">Fit the plan to your household</h2>
              <p className="lead">
                With two or three screens the match can be on in the lounge while someone watches a series upstairs and the kids have cartoons on a tablet, all on one IPTV House login. Set it up below and send it to us in one tap.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than two single-screen plans</span></li>
                <li><Icon name="check" /> <span>Install the app on any number of devices; the screen count is how many play together</span></li>
                <li><Icon name="check" /> <span>Still unsure? Our <Link href="/blog/choose-iptv-plan/">guide to choosing a plan</Link> does the maths</span></li>
              </ul>
            </Reveal>
            <Reveal className="build-intro__media">
              <div className="media-frame media-frame--tilt">
                <Image
                  src="/images/shots/ih-anime-library.webp"
                  alt="IPTVHouse player showing a poster grid of series, one of many sections that play on every screen of a plan"
                  width={1600}
                  height={792}
                  unoptimized
                  sizes="(max-width: 900px) 100vw, 540px"
                />
              </div>
            </Reveal>
          </div>
          <PlanFinder />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Runs on the screens you already own" id="devices-title">
            Use IPTVHouse on a [Fire TV Stick](/installation/firestick/), a [Samsung](/installation/samsung-tv/) or [LG](/installation/lg-tv/) Smart TV, [Android TV](/installation/android-tv/), Apple TV, a MAG box, a phone, a tablet or a computer. Each one has its own step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Build your own IPTV business with IPTVHouse</h2>
              <p className="lead">
                Buy credits in bulk, create client lines in your own panel and set your own prices. One credit is one month on one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Read about reselling <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and follow client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> of {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the IPTVHouse team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ: heading on the left, numbered questions on the right */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Common questions before you join" id="faq-title">
              Quick answers to what we are asked most. The [complete FAQ](/faq/) and the [support centre](/support/) say more.
            </SectionHead>
            <div className="faq-foot">
              <p>Something else on your mind?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Write to the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Plain-English IPTV guides" id="blog-title">
            Two long, hands-on articles from the IPTV House team. Find them on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Your next match or episode is waiting"
        text="Pick a plan today, or [ask for a free trial](/free-trial/) and check the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See IPTVHouse plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
