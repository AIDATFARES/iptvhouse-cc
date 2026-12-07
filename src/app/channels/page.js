import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVHouse | 50,000+ Live Channels in 4K & Full HD';
const description =
  'IPTVHouse channel list, the best IPTV subscription line-up: 50,000+ channels and 200,000+ VOD movies & series in 4K. Sport, news, kids and world TV with a TV guide.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="50,000+ live channels and 200,000+ films and series on demand"
        lead="The IPTVHouse channel list is organised by type and by country, so live sport, news, kids’ TV and world packages are never far away. Every [plan](/pricing/) includes all of it, in 4K or Full HD, with the TV guide."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="The channel list as the player shows it" id="gallery-title">
            These screenshots were taken in a player app signed in to the service: live games beside the guide, network and local stations, premium drama and the on-demand shelves. Filter by type, scroll sideways and click any card to enlarge it.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Ready to watch these channels on your own screen?</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, or check that your <Link href="/devices/">device</Link> is supported.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is organised" title="Five areas behind one login" id="groups-title">
            Channel names change from time to time, so instead of a long list that would soon be out of date, here is how the line-up is arranged. Looking for one specific channel? [Ask us](/contact/) or look for it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame media-frame--tilt">
              <Image src="/images/shots/ih-series-wall.webp" alt="IPTVHouse player showing a category of series with poster artwork" width={1600} height={793} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture & guide" title="What you will see on your TV" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Many channels and titles play in 4K, the others in Full HD. Your connection and device decide how far it goes, as the <Link href="/blog/fix-iptv-buffering/">buffering article</Link> explains.</span></li>
              <li><Icon name="check" /> <span><strong>A TV guide you can use.</strong> Now and next for every channel, in apps that support EPG. Read <Link href="/support/troubleshooting/#empty-guide">how an EPG works</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> The servers are built for busy evenings and big events. If one channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to try.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Check that your favourite channel is included"
        text="Ask before you buy, or find it yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'View IPTVHouse plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
