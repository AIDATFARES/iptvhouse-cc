import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVHouse | IPTV Features: 4K, TV Guide, VOD & 3 Screens';
const description =
  'IPTVHouse features of the #1 IPTV subscription: 50,000+ channels, 200,000+ VOD movies & series, 4K, TV guide, Xtream, M3U & MAG login and 24/7 WhatsApp support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV with a guide you can actually read',
    text: 'Channels are filed by type and country, each with its logo and the programme on air right now. Flick between sport, news and entertainment with the remote and keep your favourites at the top of the list.',
    points: ['50,000+ live channels', 'Now and next in the TV guide', 'Favourites and history in most apps'],
    image: '/images/shots/ih-morning-show.webp',
    alt: 'IPTVHouse player with regional stations listed by city, a morning show on screen and the guide timeline below',
    w: 1600,
    h: 816,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ films and series for when live TV is not enough',
    text: 'Films and series have their own shelves with artwork and scores. Episodes are ordered by season, and most players resume at the minute you left off.',
    points: ['Films and whole series', 'Artwork, scores and descriptions', 'Resume playback in most apps'],
    image: '/images/shots/ih-series-wall.webp',
    alt: 'IPTVHouse series category showing rows of posters with years and scores',
    w: 1600,
    h: 793,
    raw: true,
  },
  {
    eyebrow: 'More than one screen',
    title: 'One login for the TV, the laptop and the phone',
    text: 'Put the player on every device in the house. Your plan sets how many play at once, so a match, a drama and a cartoon can run side by side.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG boxes, phones and computers', 'A setup guide for every device'],
    image: '/images/shots/ih-family-series.webp',
    alt: 'IPTVHouse family series category, one of the sections that plays on every screen of a plan',
    w: 1600,
    h: 792,
    raw: true,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="IPTVHouse features in plain words"
        lead="IPTVHouse (also written IPTV House) bundles live TV, an on-demand library, a TV guide and a choice of logins in one subscription. This page explains what each part means in daily use, so you know what you are getting before you look at the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things in every IPTVHouse plan" id="all-features-title">
            All of them come with every [plan](/pricing/), whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="One subscription, three kinds of login" id="login-title">
            We send the login that suits your device. The [login types guide](/support/getting-started/#what-you-receive) covers all three in depth.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads the groups, the guide and the on-demand library together, which is why most modern players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and linked to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own TV"
        text="Request a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
