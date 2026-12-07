'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { activeDurations, formatMoney, getDiscount, getPrice, planFeatures, savingsVsShortest } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const screensLabel = (n) => `${n} screen${n > 1 ? 's' : ''}`;
const audience = { 1: 'Just me', 2: 'Couple', 3: 'Household' };

/**
 * Accessible segmented control (radiogroup, arrow keys move the choice).
 * @param {{ label: string, options: {value: any, label: string, sub?: string}[], value: any, onChange: Function, name: string }} props
 */
export function Segmented({ label, options, value, onChange, name }) {
  const idx = options.findIndex((o) => o.value === value);
  const refs = useRef([]);
  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (idx + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className="seg" role="radiogroup" aria-label={label} onKeyDown={onKey} style={{ '--index': idx, '--count': options.length }} data-name={name}>
      <span className="seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={String(o.value)}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
        >
          <span className="seg__label">{o.label}</span>
          {o.sub && <span className="seg__sub">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

function useUrlSync(enabled, devices, setDevices, duration, setDuration) {
  useEffect(() => {
    if (!enabled) return;
    const p = new URLSearchParams(window.location.search);
    const d = Number(p.get('devices'));
    const plan = p.get('plan');
    if (pricingConfig.deviceOptions.includes(d)) setDevices(d);
    if (plan && activeDurations().some((x) => x.id === plan)) setDuration?.(plan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  useEffect(() => {
    if (!enabled) return;
    const url = new URL(window.location.href);
    url.searchParams.set('devices', String(devices));
    if (duration) url.searchParams.set('plan', duration);
    window.history.replaceState(null, '', url);
  }, [enabled, devices, duration]);
}

/**
 * Plan builder: choose screens and length, get one live summary card with the
 * total, the monthly equivalent and a WhatsApp button that carries the
 * exact selection and price.
 */
export function PlanFinder({ syncUrl = false, headingLevel: H = 'h3' }) {
  const durations = activeDurations();
  const highlighted = pricingConfig.highlightedDuration;
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [durationId, setDurationId] = useState(durations.some((d) => d.id === highlighted) ? highlighted : durations[0]?.id);
  const [pulse, setPulse] = useState(0);
  useUrlSync(syncUrl, devices, setDevices, durationId, setDurationId);

  const duration = durations.find((d) => d.id === durationId);
  const { price } = getPrice(devices, durationId);
  const formatted = formatMoney(price);
  const discount = getDiscount(devices, durationId);
  const saving = savingsVsShortest(devices, durationId);
  const perMonth = price != null ? formatMoney(price / duration.months) : null;
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);

  const set = (fn) => (v) => { fn(v); setPulse((n) => n + 1); };

  return (
    <div className="builder">
      <div className="builder__controls">
        <div className="builder__group">
          <p className="builder__label"><span aria-hidden="true">1</span> Screens watching at the same time</p>
          <Segmented
            name="screens"
            label="Number of screens that play at once"
            value={devices}
            onChange={set(setDevices)}
            options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n), sub: audience[n] }))}
          />
        </div>
        <div className="builder__group">
          <p className="builder__label"><span aria-hidden="true">2</span> How many months?</p>
          <Segmented
            name="duration"
            label="Plan length"
            value={durationId}
            onChange={set(setDurationId)}
            options={durations.map((d) => ({ value: d.id, label: d.label, sub: pricingConfig.badges[d.id] || (d.months === 3 ? 'Starter' : 'Popular') }))}
          />
        </div>
        <ul className="builder__includes">
          {planFeatures().slice(0, 4).map((f) => (
            <li key={f.text}><Icon name="check" /> {f.text}</li>
          ))}
        </ul>
      </div>

      <div className="builder__ticket" aria-live="polite">
        <div key={pulse} className="builder__ticket-inner">
          <span className="builder__kicker">Your IPTVHouse plan</span>
          <H className="builder__title">{duration.label} · {screensLabel(devices)}</H>
          <div className="builder__price">
            {discount && <s className="builder__was">{formatMoney(discount.compareAt)}</s>}
            <span className="builder__amount">{formatted ?? 'On request'}</span>
            <span className="builder__once">one payment</span>
          </div>
          {perMonth && <p className="builder__permonth">That is <strong>{perMonth}</strong> per month for {screensLabel(devices)}.</p>}
          <div className="builder__tags">
            {discount && <span className="tag tag--warm">10% off, save {formatMoney(discount.saved)}</span>}
            {saving && <span className="tag">Save {saving.pct}% vs {saving.baseMonths}-month plan</span>}
            {pricingConfig.badges[durationId] && <span className="tag tag--warm">{pricingConfig.badges[durationId]}</span>}
          </div>
          <div className="builder__perf" aria-hidden="true" />
          <a className="btn btn--wa btn--lg btn--block" href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" /> Order this plan on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href={`/order/?plan=${durationId}&devices=${devices}`} className="btn btn--ghost btn--block">
            Prefer a form? Order online <Icon name="arrow" />
          </Link>
          <p className="builder__note">This website never takes payment. Payment and activation are confirmed with you directly on WhatsApp.</p>
        </div>
      </div>
    </div>
  );
}

const lengthName = { 3: 'Starter', 6: 'Popular', 12: 'Best value' };
const lengthFor = { 3: 'A first stretch to see how it fits', 6: 'Half a year of TV, sorted', 12: 'The lowest cost per month' };

function PlanCard({ duration, devices, highlighted, badge, heading: H = 'h3' }) {
  const { price } = getPrice(devices, duration.id);
  const discount = getDiscount(devices, duration.id);
  const formatted = formatMoney(price);
  const perMonth = price != null && duration.months > 1 ? formatMoney(price / duration.months) : null;
  const saving = savingsVsShortest(devices, duration.id);
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);

  return (
    <article className={`plan-card${highlighted ? ' plan-card--star' : ''}`} aria-label={`${duration.label} plan, ${screensLabel(devices)}`}>
      {badge && <span className="plan-card__badge">{badge}</span>}
      <div className="plan-card__head">
        <H className="plan-card__name">{duration.label}</H>
        <p className="plan-card__for">{lengthName[duration.months] || 'Plan'} · {screensLabel(devices)}</p>
      </div>
      <div className="plan-card__body">
        <div className="plan-card__price">
          <span className="plan-card__amount">{formatted ?? 'On request'}</span>
          {discount && <s className="plan-card__was">{formatMoney(discount.compareAt)}</s>}
        </div>
        {perMonth && <p className="plan-card__pm">About {perMonth} a month · {lengthFor[duration.months]}</p>}
        <div className="plan-card__tags">
          {discount && <span className="tag tag--warm">10% off, save {formatMoney(discount.saved)}</span>}
          {!discount && saving && <span className="tag">Save {saving.pct}% vs {saving.baseMonths}-month plan</span>}
          {saving && discount && <span className="tag">Save {saving.pct}% vs {saving.baseMonths}-month plan</span>}
        </div>
        <ul className="plan-card__list">
          <li><Icon name="check" /> {duration.months} months of service, {screensLabel(devices)} at once</li>
          <li><Icon name="check" /> 50,000+ live channels worldwide</li>
          <li><Icon name="check" /> 200,000+ films and series on demand</li>
          <li><Icon name="check" /> 4K and Full HD streams</li>
          <li><Icon name="check" /> TV guide (EPG), Xtream and M3U login</li>
          <li><Icon name="check" /> Works on TVs, sticks, phones and PCs</li>
          <li><Icon name="check" /> Free trial on request</li>
          <li><Icon name="check" /> 5-day refund window for unresolved faults</li>
          <li><Icon name="check" /> 24/7 help on WhatsApp</li>
        </ul>
      </div>
      <div className="plan-card__actions">
        <a className={`btn ${highlighted ? 'btn--primary' : 'btn--secondary'} btn--block`} href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Order {duration.label}<span className="sr-only"> for {screensLabel(devices)} on WhatsApp (opens in a new tab)</span>
        </a>
        <Link href={`/order/?plan=${duration.id}&devices=${devices}`} className="plan-card__order">
          Or use the order form<span className="sr-only"> for {duration.label}, {screensLabel(devices)}</span>
        </Link>
      </div>
    </article>
  );
}

/** Three separate plan cards (3, 6 and 12 months) with a 1 / 2 / 3 screens switch above them. */
export default function Pricing({ syncUrl = false, planHeading = 'h3' }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [switching, setSwitching] = useState(false);
  const durations = activeDurations();
  useUrlSync(syncUrl, devices, setDevices);

  const change = (n) => {
    if (n === devices) return;
    setSwitching(true);
    setTimeout(() => {
      setDevices(n);
      setSwitching(false);
    }, 140);
  };

  return (
    <div className="plans-wrap">
      <div className="plans-switch">
        <span className="plans-switch__label"><Icon name="screens" /> Screens watching at once</span>
        <Segmented
          name="plan-screens"
          label="Show prices for"
          value={devices}
          onChange={change}
          options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n) }))}
        />
      </div>
      <p className="sr-only" aria-live="polite">Prices shown for {screensLabel(devices)}.</p>
      <div className={`plans${switching ? ' is-switching' : ''}`}>
        {durations.map((d) => (
          <PlanCard
            key={d.id}
            duration={d}
            devices={devices}
            highlighted={pricingConfig.highlightedDuration === d.id}
            badge={pricingConfig.badges[d.id]}
            heading={planHeading}
          />
        ))}
      </div>
      <p className="plans__note">One payment per plan, no automatic renewal. The team confirms payment and activation with you on WhatsApp.</p>
    </div>
  );
}
