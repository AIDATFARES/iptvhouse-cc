/**
 * Builds the IPTVHouse brand files (logo, icons, share image).
 *   npm run assets
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);
const BLUE = '#1b4f8a';
const ORANGE = '#e8873a';
const FONT = 'Poppins, Segoe UI, Arial, sans-serif';

const markInner = `
  <rect width="64" height="64" rx="12" fill="${BLUE}"/>
  <path d="M10 31 32 12l22 19" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M17 29v24h30V29" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
  <path d="M28 34v13l11-6.5z" fill="${ORANGE}"/>`;
const markSvg = (s = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 64 64">${markInner}</svg>`;
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="250" height="64" viewBox="0 0 250 64">${markInner}
  <text x="76" y="42" font-family="${FONT}" font-size="30" font-weight="700" fill="${BLUE}">IPTV<tspan fill="#b3520f">House</tspan></text></svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

await mkdir(out('public/brand'), { recursive: true });
await mkdir(out('public/og'), { recursive: true });
await writeFile(out('public/brand/iptvhouse-mark.svg'), markSvg());
await writeFile(out('public/brand/iptvhouse-logo.svg'), logoSvg);
await writeFile(out('src/app/icon.svg'), markSvg());
const png = (s) => sharp(Buffer.from(markSvg(s)), { density: 300 }).resize(s, s).png().toBuffer();
await writeFile(out('src/app/apple-icon.png'), await png(180));
await writeFile(out('public/brand/iptvhouse-icon-192.png'), await png(192));
await writeFile(out('public/brand/iptvhouse-icon-512.png'), await png(512));
await writeFile(out('src/app/favicon.ico'), pngToIco([{ size: 16, buf: await png(16) }, { size: 32, buf: await png(32) }, { size: 48, buf: await png(48) }]));

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f5f7fa"/><rect width="1200" height="14" fill="${BLUE}"/>
  <g transform="translate(90 120) scale(2.2)">${markInner}</g>
  <text x="90" y="355" font-family="${FONT}" font-size="92" font-weight="700" fill="${BLUE}">IPTV<tspan fill="#b3520f">House</tspan></text>
  <text x="90" y="425" font-family="${FONT}" font-size="36" font-weight="500" fill="#1b2430">Premium 4K IPTV for the USA, Canada &amp; Europe</text>
  <text x="90" y="490" font-family="${FONT}" font-size="28" fill="#3b4856">50,000+ live channels  ·  200,000+ films &amp; series  ·  1-3 screens</text>
  <rect x="90" y="525" width="150" height="6" fill="${ORANGE}"/></svg>`;
await sharp(Buffer.from(og)).png().toFile(out('public/og/iptvhouse-share.png'));
console.log('assets done');
