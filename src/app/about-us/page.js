import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVHouse | About Us: 4K IPTV with Real People Behind It';
const description =
  'IPTVHouse (also written IPTV House) is a 4K IPTV service for the USA, Canada & Europe with 50,000+ channels, 200,000+ films & series, a free trial and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Open information', text: 'Prices, setup guides and [policies](/terms-of-service/) are all public, so you can decide with the full picture.' },
  { icon: 'devices', title: 'Your own hardware', text: 'IPTVHouse works on the [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) deals with a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'Human answers', text: 'Your message reaches a team member who looks at your real setup. Write to us on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About IPTVHouse"
        lead="IPTVHouse (also written IPTV House) is a [4K IPTV service](/features/) for people who want live TV, sport and films whenever they like, without a cable contract, a satellite dish or any technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/shots/ih-news-channel.webp" alt="IPTVHouse player with a group of international news channels and a live bulletin" width={1600} height={791} unoptimized sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              IPTVHouse delivers live channels and an on-demand library over your home internet, in up to 4K. You install a player on a <Link href="/devices/">device you already own</Link>, enter the login we send you and the whole line-up opens, sorted by type and country.
            </p>
            <h2>Why we built it</h2>
            <p>
              Hardly any home watches on just one screen. The match is on in the lounge, a drama runs on a tablet and the news plays on a phone, often at the same moment. IPTVHouse is designed around that: <Link href="/pricing/">plans that are simple to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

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

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="Four ideas we work by" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            IPTVHouse serves viewers in the USA, Canada and Europe, with national and local channels from those regions plus packages from the rest of the world. Looking for something specific? Check the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A route for resellers</h2>
          <p>
            Independent sellers can offer IPTVHouse to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs, at prices they set themselves.
          </p>
          <h2>Respect for content owners</h2>
          <p>
            IPTVHouse has a published <Link href="/dmca/">copyright policy</Link> and acts on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want to talk to the IPTVHouse team?" text="Message us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
