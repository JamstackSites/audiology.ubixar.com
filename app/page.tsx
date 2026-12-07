import type { Metadata } from 'next';
import { AidDevice, Decor, EarProfile, Icon, Markers, NightWindow, OctaveRule } from '../components/art';
import { Audiogram } from '../components/audiogram';
import { AccessList, Address, AppointmentLink, Closing, Directions, FeesLink, FundingChips, HoursCard, LocationNote, NightBand, PhoneLink, QuiltBand, Section } from '../components/clinic';
import { Hero } from '../components/hero';
import { OpenBadge } from '../components/open-badge';
import { SiteLink } from '../components/site-link';
import { addressLine, business, headline, introduction } from '../content/business';
import { aidIllustrations, styles } from '../content/hearing-aids';
import { navigation } from '../content/navigation';
import { serviceFee, services } from '../content/services';
import { team } from '../content/team';
import { DAYS } from '../lib/hours';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = { alternates: { canonical: absoluteUrl('/') } };
const screenMinutes = services.find(service => service.id === 'hearing-screen')!.durationMinutes;
const orderedStyles = [...styles].sort((first, second) => second.discretion - first.discretion);
const starts = [
  'Find out what you’re hearing clearly and what you may be missing.',
  'Compare how different devices fit, look and work.',
  'Work through the ringing or buzzing with an audiologist.',
  'See what your card, referral or health fund may cover.',
];

export default function HomePage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}/>
    <Hero>
      <p className="mono-note mb-3 text-accent-ink">Independent audiology</p>
      <Hero.Heading>{headline}</Hero.Heading>
      <Hero.Introduction>{introduction}</Hero.Introduction>
      <p className="mt-2 text-muted">Start with a free {screenMinutes}-minute screen or a full assessment.</p>
      <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5"><AppointmentLink/><FeesLink/></div>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
        {business.hours.length > 0 && <a href="#opening-hours" className="status-badge"><OpenBadge hours={business.hours}/></a>}
        <PhoneLink/>
      </div>
    </Hero>

    <Section decor="ripples">
      <Section.Heading>Where to start</Section.Heading>
      <div className="mt-7">
        <div className="folder-tabs" aria-hidden="true">{navigation.map(({ label, href, icon }) => <div key={href} className="folder-tab"><Icon name={icon}/>{label}</div>)}</div>
        <ul className="folder-sheet grain">{navigation.map(({ label, href, icon }, index) => <li className="folder-line" key={href}>
          <SiteLink href={href} className="inline-flex items-center gap-2 font-bold"><span className="text-accent-ink md:hidden"><Icon name={icon}/></span><span aria-hidden="true" className="hidden h-2.5 w-2.5 rounded-full border-2 border-right-ear md:inline-block"/>{label}</SiteLink>
          <p className="text-muted">{starts[index]}</p><span className="folder-arrow text-accent-ink" aria-hidden="true">→</span>
        </li>)}</ul>
      </div>
    </Section>

    <section className="chart-paper printout edge-tear-t section-space">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[7fr_5fr] lg:gap-15">
        <div className="lg:-rotate-[1.3deg]"><Audiogram/></div>
        <div className="-order-1 lg:order-0"><p className="mono-note mb-3 text-accent-ink">Pitch and hearing level</p><Markers/><h2>What a hearing check shows you</h2>
          <p className="mt-4">An audiogram puts the quietest sounds you can hear on a chart, from low pitches on the left to higher ones on the right.</p>
          <p className="mt-3 text-muted">The shaded shape shows where much of everyday speech sits. As the marks move down the chart, sounds need to be louder to be heard.</p>
          <p className="mt-3 text-muted">In this example the marks dip through the high end of the shaded area, so soft sounds such as s, th and f are easy to miss. Your audiologist will explain what your own chart means in conversation.</p>
          <div className="mt-5"><SiteLink className="text-link" href="/hearing-checks/#reading-your-audiogram">Learn to read an audiogram <span aria-hidden="true">→</span></SiteLink></div>
        </div>
      </div>
    </section>

    <QuiltBand className="fees-band">
      <div className="wrap grid items-center gap-7 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div><Markers/><h2>Fees at a glance</h2><p className="mt-4 mb-4">If you need more than a screen, here’s what common visits cost before any rebate. We’ll talk through the funding that may apply.</p><FeesLink/></div>
        <div className="receipt grain">
          <p className="mono-note mb-2 flex justify-between gap-3 text-muted"><span>Common appointments</span><span>AUD</span></p>
          <ul>{services.filter(({ featuredOnHome }) => featuredOnHome).map(({ id, name, feeAud, fundingIds }) => <li className="receipt-line" key={id}><div className="receipt-row"><span>{name}</span><i aria-hidden="true"/><strong className="shrink-0">{serviceFee(feeAud)}</strong></div><FundingChips ids={fundingIds}/></li>)}</ul>
        </div>
      </div>
    </QuiltBand>

    <Section decor="spiral">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><Section.Heading>Discreet by design</Section.Heading><Section.Text>Five fits with different balances of size, handling and power.</Section.Text></div><SiteLink href="/hearing-aids/" className="text-link">Compare hearing aid styles <span aria-hidden="true">→</span></SiteLink></div>
      <p className="mt-4 text-muted lg:hidden">Swipe or scroll to see all five styles.</p>
      <ul className="ear-strip mt-4" tabIndex={0} aria-label="Five hearing aid styles">
        {orderedStyles.map(({ id, name, abbreviation }) => <li key={id}><EarProfile variant={aidIllustrations.indexOf(id)}/><AidDevice variant={aidIllustrations.indexOf(id)}/><span className="mono-note text-accent-ink">{abbreviation}</span><span>{name}</span></li>)}
      </ul>
      <div className="mt-4"><OctaveRule/><div className="mono-note mt-2 flex justify-between gap-3 text-muted"><span>← More discreet</span><span>More power →</span></div></div>
    </Section>

    <NightBand art={<NightWindow/>}>
      <h2>Tinnitus, at night and by day</h2><p className="mt-4 mb-4">Ringing can feel more noticeable when the room goes quiet. We’ll help you understand what you hear and work out what could make nights and everyday listening easier.</p>
      <SiteLink href="/tinnitus/" className="text-link">Explore tinnitus support <span aria-hidden="true">→</span></SiteLink>
    </NightBand>

    <QuiltBand>
      <div className="wrap"><Markers/><h2>Your audiologists</h2><div className="mt-7 grid gap-5 md:grid-cols-3">
        {team.map(person => <article className="door-plate grain" key={person.id}>
          <p className="mono-note mb-2 text-muted">{person.role}</p><h3>{person.name}</h3>
          <p className="mt-1 text-muted">{person.qualifications}</p><p className="mt-3">{person.focus}</p>
          <p className="mt-1 text-muted">{person.languages.join(' · ')}</p>
          {business.hours.length > 0 && <ul className="day-dots mt-4" aria-label="Clinic days">{DAYS.map(day => {
            const inClinic = person.clinicDays.includes(day) && business.hours.some(hours => hours.day === day && hours.opens);
            return <li data-open={inClinic} key={day} title={day}><span aria-hidden="true">{day.slice(0, 2)}</span><span className="sr-only">{day} {inClinic ? 'in clinic' : 'away'}</span></li>;
          })}</ul>}
        </article>)}
      </div></div>
    </QuiltBand>

    {(addressLine || business.hours.length > 0) && <section id="opening-hours" className="decorated section-space"><Decor kind="booth" className="decor-booth-side"/><div className="wrap">
      {addressLine && <><Markers/><h2 className="mb-6">Find us</h2></>}
      <div className="grid items-start gap-7 md:grid-cols-[5fr_7fr] md:gap-14"><HoursCard/>
        {addressLine && <div className="grid gap-3"><Address/><LocationNote/><Directions/><AccessList/></div>}
      </div>
    </div></section>}
    <Closing>Not sure where to start? Ask for the free hearing screen.</Closing>
  </>;
}
