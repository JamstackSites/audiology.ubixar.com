import type { Metadata } from 'next';
import { ChecksArt, ClipboardArt, Icon, Markers, OctaveRule, type IconName } from '../../components/art';
import { Audiogram } from '../../components/audiogram';
import { Closing, QuiltBand, Section, ServiceSlips } from '../../components/clinic';
import { PageHead } from '../../components/page-head';
import { navigation } from '../../content/navigation';
import { services } from '../../content/services';
import { absoluteUrl } from '../../lib/paths';

const title = navigation[0].label;
const intro = 'A first visit can be a quick screen or a full assessment. Here’s what each visit involves and what you’ll pay before rebates.';
export const metadata: Metadata = { title, description: intro, alternates: { canonical: absoluteUrl('/hearing-checks/') } };
const steps: { title: string; text: string; icon: IconName }[] = [
  { title: 'Talk it through', text: 'Tell us about your hearing, health and the situations you find difficult.', icon: 'ear' },
  { title: 'Look in the ear', text: 'We check the ear canal and eardrum with an otoscope. This is called otoscopy.', icon: 'otoscope' },
  { title: 'Check middle-ear pressure', text: 'A soft tip measures how your eardrum moves as pressure changes. This is called tympanometry.', icon: 'ripple' },
  { title: 'Listen for beeps', text: 'During pure-tone audiometry, signal each time you hear a tone through the headphones.', icon: 'headphones' },
  { title: 'Try words in noise', text: 'Repeat words to show how you follow speech when there’s background sound.', icon: 'fork' },
  { title: 'Go through your results', text: 'We explain your chart and discuss next steps before you leave.', icon: 'card' },
];

export default function HearingChecksPage() {
  return <>
    <PageHead title={title} art={<ChecksArt/>}>{intro}</PageHead>
    <Section decor="trace"><Section.Heading>Appointments</Section.Heading>
      <ServiceSlips services={services.filter(({ area }) => area === 'checks' || area === 'care')}/>
    </Section>
    <section className="surface-panel booth-panel section-space">
      <div className="wrap">
        <Markers/><h2>What happens in your appointment</h2>
        <p className="mt-3 mb-8 text-muted">An audiologist will explain each part of a full assessment as you go.</p>
        <div className="timeline-start" aria-hidden="true"><Icon name="headphones"/><svg width="64" height="18" viewBox="0 0 64 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M2 2q4 14 18 12t22-6 20 9"/></svg></div>
        <ol className="timeline grid md:grid-cols-3 md:gap-y-16 xl:grid-cols-6">{steps.map(({ title: step, text, icon }) => <li key={step} className="flex flex-col gap-2">
          <span className="text-accent-ink"><Icon name={icon}/></span><h3>{step}</h3><p className="text-muted">{text}</p>
        </li>)}</ol>
      </div>
    </section>
    <section className="chart-paper printout edge-tear-t section-space" id="reading-your-audiogram"><div className="wrap">
      <div className="mb-8"><Markers/><h2>Reading your audiogram</h2><p className="mt-3 text-muted">Compare the red circles and blue crosses across the pitches. This example shows why some higher sounds can be harder to hear.</p></div>
      <div className="mx-auto max-w-4xl"><Audiogram full/></div>
    </div></section>
    <QuiltBand><div className="wrap grid items-center gap-7 md:grid-cols-[7fr_5fr]">
      <div className="clipboard grain"><h2>Before you come</h2>
        <ul className="o-list checklist mt-5"><li>Bring your current hearing aids, if you wear them.</li><li>Bring a list of your medications.</li><li>Bring your GP referral if you have one.</li><li>Ask a family member to come along if you’d like another pair of ears.</li><li>Avoid loud noise for 24 hours before your assessment where possible.</li></ul>
      </div>
      <div className="hidden md:block"><ClipboardArt/></div>
    </div></QuiltBand>
    <Section decor="spiral"><div className="care-split grid gap-6 md:grid-cols-[5fr_auto_7fr] md:gap-8">
      <div><div className="mb-3 text-accent-ink"><Icon name="ear"/></div><h2>Children’s hearing</h2><p className="mt-3">We see children from age five. Tell us what you’ve noticed at home or school so we can plan the visit.</p></div>
      <div className="care-rule"><OctaveRule/></div>
      <div><div className="mb-3 text-accent-ink"><Icon name="wax"/></div><h2>Earwax care</h2><p className="mt-3">We remove earwax by microsuction, a gentle suction under magnification. If there’s a lot of wax, we may ask you to use olive-oil drops for a few days first to soften it.</p></div>
    </div></Section>
    <Closing>Not sure which check you need? Ask, and we’ll suggest one.</Closing>
  </>;
}
