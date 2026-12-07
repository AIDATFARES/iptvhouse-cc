'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** House + play mark (same drawing as public/brand/iptvhouse-mark.svg, built by scripts/generate-assets.mjs). */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="12" fill="#1b4f8a" />
      <path d="M10 31 32 12l22 19" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 29v24h30V29" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" />
      <path d="M28 34v13l11-6.5z" fill="#e8873a" />
    </svg>
  );
}

/** IPTVHouse logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="IPTVHouse — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">IPTV</span>
        <span className="mi-logo__sub">House</span>
      </span>
    </Link>
  );
}
