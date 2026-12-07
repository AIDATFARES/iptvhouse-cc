'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { screenFilters, screens, screenSize } from '@/data/content';

/**
 * Horizontal strip of real player screenshots. It drifts sideways on its own
 * (pauses on hover, touch, focus, when off-screen or while the preview is open,
 * and never moves under reduced motion), can be swiped or scrolled by hand, and
 * every card opens a full-size preview with arrows and Esc.
 */
export default function ScreenGallery() {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const dialogRef = useRef(null);
  const viewRef = useRef(null);
  const hold = useRef({ hover: false, touch: false, focus: false, visible: true });

  const items = filter === 'all' ? screens : screens.filter((s) => s.cat === filter);
  const count = items.length;
  const current = items[index] || items[0];
  const loop = count > 3;
  const cards = loop ? [...items, ...items] : items;

  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const el = viewRef.current;
    if (el) el.scrollLeft = 0;
  }, [filter]);

  // Drift sideways at about 40px per second.
  useEffect(() => {
    const el = viewRef.current;
    if (!el || !loop) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf;
    let last = performance.now();
    let pos = el.scrollLeft;
    const io = new IntersectionObserver(([e]) => { hold.current.visible = e.isIntersecting; });
    io.observe(el);
    const tick = (now) => {
      const dt = Math.min(now - last, 60);
      last = now;
      const h = hold.current;
      if (playing && !open && !h.hover && !h.touch && !h.focus && h.visible) {
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft; // the visitor scrolled by hand
        pos += (dt / 1000) * 40;
        const half = el.scrollWidth / 2;
        if (pos >= half) pos -= half;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [loop, playing, open, filter]);

  const nudge = (dir) => {
    const el = viewRef.current;
    if (el) el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  const setHold = (key, value) => () => { hold.current[key] = value; };

  const show = (i) => {
    setIndex(i % count);
    setOpen(true);
  };

  return (
    <div className="strip">
      <div className="strip__filters" role="group" aria-label="Filter screenshots">
        {screenFilters.map((f) => {
          const n = f.id === 'all' ? screens.length : screens.filter((s) => s.cat === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              className={`chip${filter === f.id ? ' chip--active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => { setFilter(f.id); setIndex(0); }}
            >
              {f.label} <span className="chip__count">{n}</span>
            </button>
          );
        })}
      </div>

      <div
        ref={viewRef}
        className="strip__viewport"
        role="region"
        aria-label="Player screenshots, scroll sideways"
        tabIndex={0}
        onMouseEnter={setHold('hover', true)}
        onMouseLeave={setHold('hover', false)}
        onTouchStart={setHold('touch', true)}
        onTouchEnd={() => { setTimeout(() => { hold.current.touch = false; }, 2500); }}
        onFocus={setHold('focus', true)}
        onBlur={setHold('focus', false)}
      >
        <ul className="strip__track" key={filter}>
          {cards.map((s, i) => {
            const [w, h] = screenSize(s.image);
            const clone = i >= count;
            return (
              <li key={`${s.id}-${i}`} className="strip__item" aria-hidden={clone || undefined}>
                <button
                  type="button"
                  tabIndex={clone ? -1 : undefined}
                  onClick={() => show(i)}
                  aria-label={clone ? undefined : `Preview screenshot: ${s.title}`}
                >
                  <span className="strip__media">
                    <Image
                      src={s.image}
                      alt={clone ? '' : `IPTVHouse player screenshot: ${s.title}`}
                      width={w}
                      height={h}
                      sizes="300px"
                      loading={i < 4 ? 'eager' : 'lazy'}
                      unoptimized
                    />
                    <span className="strip__tag">{s.tag}</span>
                  </span>
                  <span className="strip__body">
                    <span className="strip__title">{s.title}</span>
                    <span className="strip__cta">Click to preview →</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="strip__controls">
        <button type="button" className="round-btn" onClick={() => nudge(-1)} aria-label="Scroll screenshots left"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
        <button type="button" className="round-btn" onClick={() => nudge(1)} aria-label="Scroll screenshots right"><Icon name="arrow" /></button>
        {loop && (
          <button type="button" className="chip" aria-pressed={!playing} onClick={() => setPlaying((p) => !p)}>
            {playing ? 'Pause' : 'Play'} scrolling
          </button>
        )}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.title : 'Screenshot preview'}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setOpen(false); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {open && current && (
          <figure className="lightbox__inner">
            <Image src={current.image} alt={`IPTVHouse player screenshot: ${current.title}`} width={screenSize(current.image)[0]} height={screenSize(current.image)[1]} unoptimized />
            <figcaption><strong>{current.title}</strong> {current.text} <span className="lightbox__count">{index + 1} / {count}</span></figcaption>
            <button type="button" className="lightbox__close" onClick={() => setOpen(false)} aria-label="Close preview"><Icon name="close" /></button>
            {count > 1 && (
              <>
                <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
                <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  );
}
