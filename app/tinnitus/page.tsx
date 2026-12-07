import type { Metadata } from 'next';
import { Icon, NightWindow, Spiral } from '../../components/art';
import { ClinicNotice, Closing, NightBand, Section, ServiceSlips } from '../../components/clinic';
import { PageHead } from '../../components/page-head';
import { urgentNote } from '../../content/business';
import { services } from '../../content/services';
import { absoluteUrl } from '../../lib/paths';

const title = 'Tinnitus care';
const intro = 'Understand the ringing or buzzing you hear and work with an audiologist on steps for the day and night.';
export const metadata: Metadata = { title, description: intro, alternates: { canonical: absoluteUrl('/tinnitus/') } };
const approaches = [
  { number: '01', title: 'Understand the sound', text: 'We ask when you notice it, how it affects you and what your hearing assessment shows.' },
  { number: '02', title: 'Try sound therapy', text: 'Explore gentle background sound or, if appropriate, hearing aids with built-in sound generators.' },
  { number: '03', title: 'Build ways to respond', text: 'Education and counselling-based strategies can help you focus less on the sound and handle difficult moments.' },
  { number: '04', title: 'Adjust the plan', text: 'At follow-up, tell us what helped and what’s still difficult. We’ll work through the next step together.' },
];

export default function TinnitusPage() {
  return <>
    <PageHead title={title} art={<NightWindow/>} dusk>{intro}</PageHead>
    <Section decor="ripples" className="decor-left">
      <Section.Heading>How we help</Section.Heading>
      <div className="stairs relative mt-8">
        <svg viewBox="0 0 85 80" aria-hidden="true" className="absolute right-0 top-0 hidden w-28 text-accent-ink md:block"><Spiral/></svg>
        {approaches.map(({ number, title: name, text }, index) => <article style={{ '--indent': index } as React.CSSProperties} key={number}><span aria-hidden="true">{number}</span><h3>{name}</h3><p className="mt-2 text-muted">{text}</p></article>)}
      </div>
    </Section>
    <NightBand art={<NightWindow/>}>
      <div className="mb-3"><Icon name="moon"/></div><h2>Quieter nights</h2>
      <ul className="o-list mt-4"><li>Try low-level background sound, such as a fan or gentle audio.</li><li>Keep a familiar wind-down routine and give yourself time to slow down.</li><li>If you catch yourself checking for the sound, gently bring your attention back to what you were doing.</li></ul>
    </NightBand>
    <Section>
      <ClinicNotice><h2 className="text-2xl">See a doctor first if…</h2>
        <p className="mt-3">Sudden hearing loss, tinnitus in one ear only, a pulsing sound in time with your heartbeat, or dizziness: see your GP or go to an emergency department promptly.</p>
        <p className="mt-2 font-bold">{urgentNote}</p>
        <p className="mt-2"><a className="text-link" href="https://www.healthdirect.gov.au/symptoms/tinnitus">Read Healthdirect’s tinnitus guide</a></p>
      </ClinicNotice>
      <div className="mt-14"><Section.Heading>Tinnitus appointments</Section.Heading><ServiceSlips services={services.filter(({ area }) => area === 'tinnitus')}/></div>
    </Section>
    <Closing>Make time to talk about what you’re hearing.</Closing>
  </>;
}
