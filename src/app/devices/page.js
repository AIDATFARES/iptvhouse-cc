import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'IPTVHouse | IPTV on Firestick, Smart TV, MAG, Phone & PC';
const description =
  'IPTVHouse works on Firestick, Samsung & LG TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows & Mac. Xtream, M3U or MAG login, 4K and 1-3 screens.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Which devices work with IPTVHouse"
        lead="IPTVHouse runs inside player apps, so nearly any recent TV, streaming stick, set-top box, phone, tablet or computer can play it. Find yours below, see which app store it uses and open its [setup guide](/installation/). A single plan covers them all; the number of screens decides how many play at once."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Cannot see your device? Anything that can run a player which reads Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before ordering, or read the{' '}
            <Link href="/support/getting-started/#what-you-receive">article on IPTV login types</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Not sure which device to pick?"
        text="Tell the [IPTVHouse team](/contact/) what is connected to your TV and we will suggest the smoothest option. The [login types guide](/support/getting-started/#what-you-receive) compares them too."
        primary={{ href: '/installation/', label: 'Open the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
