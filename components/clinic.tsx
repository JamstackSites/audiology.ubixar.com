import type { ReactNode } from 'react';
import { appointmentLabel, feesLabel, directionsLabel, hoursLabel, business, addressLine } from '../content/business';
import { fundingPaths, type FundingId } from '../content/funding';
import { serviceFee, type Service } from '../content/services';
import { mapDirectionsUrl } from '../lib/maps';
import { Decor, Icon, Markers, OctaveRule, Quilt, Ripple, Wave, type DecorKind } from './art';
import { HoursList } from './hours-list';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';

type Children = { children: ReactNode };

export function AppointmentLink() {
  return <SiteLink className="button" href="/contact/">{appointmentLabel}<span aria-hidden="true">↗</span></SiteLink>;
}

export function FeesLink() {
  return <SiteLink className="text-link" href="/rebates/">{feesLabel} <span aria-hidden="true">→</span></SiteLink>;
}

export function PhoneLink() {
  return business.phone.display && business.phone.dial
    ? <a className="text-link" href={`tel:${business.phone.dial}`}>{business.phone.display}</a>
    : null;
}

export function EmailLink() {
  return <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>{business.email}</a>;
}

export function Address() {
  return addressLine ? <address className="not-italic">{addressLine}</address> : null;
}

export function LocationNote() {
  return addressLine && business.directionsNote ? <p className="mt-3 text-muted">{business.directionsNote}</p> : null;
}

export function Directions() {
  return addressLine ? <a className="text-link" href={mapDirectionsUrl(addressLine)}>{directionsLabel} <span aria-hidden="true">↗</span></a> : null;
}

export function AccessList() {
  if (!business.access.length) return null;
  return <ul className="mt-2 grid gap-2">{business.access.map(({ icon, label }) => <li className="flex items-start gap-3" key={label}>
    <span className="shrink-0 text-accent-ink"><Icon name={icon}/></span>{label}
  </li>)}</ul>;
}

export function HoursCard() {
  if (!business.hours.length) return null;
  return <section className="hours-card grain">
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1"><h3>{hoursLabel}</h3><Icon name="clock"/></div>
    <HoursList hours={business.hours} highlight />
    <div className="status-badge mt-3"><OpenBadge hours={business.hours}/></div>
  </section>;
}

export function FundingChips({ ids }: { ids: readonly FundingId[] }) {
  return ids.length ? <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Possible funding">{ids.map(id => {
    const path = fundingPaths.find(entry => entry.id === id)!;
    return <li key={id} className="funding-chip">{path.name}</li>;
  })}</ul> : null;
}

export function ServiceSlips({ services }: { services: Service[] }) {
  return <ul className="mt-7 grid gap-4">{services.map(service => <li className="slip grain md:odd:mr-6 md:even:ml-6" key={service.id}>
    <div className="slip-stub"><Icon name="clock"/><span>{service.durationMinutes} min</span></div>
    <div className="p-3 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1"><h3>{service.name}</h3>
        <span className="font-mono font-bold">{serviceFee(service.feeAud)} {service.feeNote}</span></div>
      <p className="mt-2 text-muted">{service.summary}</p><FundingChips ids={service.fundingIds}/>
    </div>
  </li>)}</ul>;
}

function SectionHeading({ children }: Children) { return <><Markers/><h2>{children}</h2></>; }
function SectionText({ children }: Children) { return <p className="mt-3 text-muted">{children}</p>; }
function SectionBody({ children, decor, className = '' }: Children & { decor?: DecorKind; className?: string }) {
  return decor
    ? <section className={`decorated section-space ${className}`}><Decor kind={decor}/><div className="wrap">{children}</div></section>
    : <section className={`wrap section-space ${className}`}>{children}</section>;
}
export const Section = Object.assign(SectionBody, { Heading: SectionHeading, Text: SectionText });

export function Closing({ children }: Children) {
  return <section className="closing section-space">
    <Decor kind="booth"/><Ripple/><div className="wrap grid justify-items-center gap-6 text-center"><h2 className="max-w-3xl text-balance">{children}</h2><AppointmentLink/></div>
  </section>;
}

export function QuiltBand({ children, className = '' }: Children & { className?: string }) {
  return <section className={`quilt edge-quilt section-space ${className}`}><Quilt/>{children}</section>;
}

export function ClinicNotice({ children }: Children) {
  return <aside className="grain border border-line border-l-[5px] border-l-right-ear bg-surface p-5 md:p-8"><div className="flex items-start gap-3">
    <span className="shrink-0 text-right-ear"><Icon name="ear"/></span><div>{children}</div>
  </div></aside>;
}

export function SectionRule() {
  return <div className="wrap"><OctaveRule/></div>;
}

export function NightBand({ art, children }: Children & { art: ReactNode }) {
  return <section className="night edge-wave-t">
    <div className="wrap grid items-center gap-6 pt-20 pb-10 md:grid-cols-[7fr_5fr] md:gap-12 md:pt-28 md:pb-16">{art}<div>{children}</div></div>
    <Wave className="wave-draw mb-6"/>
  </section>;
}
