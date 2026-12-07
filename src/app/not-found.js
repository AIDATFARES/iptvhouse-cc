import Link from 'next/link';
import Icon from '@/components/Icon';

export const metadata = {
  title: { absolute: 'IPTVHouse | Page Not Found (404)' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="not-found__code" aria-hidden="true">4<span><Icon name="tv" /></span>4</p>
      <h1>This page could not be found</h1>
      <p className="lead">The link may be old or the address may contain a typo. Carry on from one of these pages instead.</p>
      <div className="btn-row btn-row--center" style={{ marginTop: 28 }}>
        <Link href="/" className="btn btn--primary">Back to IPTVHouse <Icon name="arrow" /></Link>
        <Link href="/pricing/" className="btn btn--secondary">Pricing</Link>
        <Link href="/support/" className="btn btn--ghost">Support centre</Link>
      </div>
    </section>
  );
}
