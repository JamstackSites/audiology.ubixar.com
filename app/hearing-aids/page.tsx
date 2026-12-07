import type { Metadata } from 'next';
import { AidsComparison } from '../../components/aids-comparison';
import { EarProfile, Icon, Markers, Paperwork, TrayWell } from '../../components/art';
import { Closing, FeesLink, QuiltBand, Section } from '../../components/clinic';
import { PageHead } from '../../components/page-head';
import { levels, styles } from '../../content/hearing-aids';
import { aud } from '../../content/services';
import { absoluteUrl } from '../../lib/paths';

const title = 'Discreet hearing aids';
const intro = 'See how different devices sit in the ear, what each level costs and what happens during the trial.';
export const metadata: Metadata = { title, description: intro, alternates: { canonical: absoluteUrl('/hearing-aids/') } };
const fitting = [
  { timing: 'First visit', title: 'Consultation', description: 'Talk about the places you want to hear better and try suitable styles.' },
  { timing: 'Day 1', title: 'Fitting', description: 'We measure the sound in your ear and adjust the device to your hearing.' },
  { timing: 'Week 2', title: 'Adjustment', description: 'Tell us how it feels at home and elsewhere so we can fine-tune the settings.' },
  { timing: 'Day 30', title: 'Trial review', description: 'Review what’s changed and decide whether the devices suit you.' },
  { timing: 'Every year', title: 'Hearing review', description: 'Check your hearing and have the devices cleaned and adjusted.' },
];

export default function HearingAidsPage() {
  return <>
    <PageHead title={title} art={<div className="flex justify-center gap-1" aria-hidden="true"><EarProfile variant={0}/><EarProfile variant={3}/><EarProfile variant={4}/></div>}>{intro}</PageHead>
    <Section decor="ripples"><Section.Heading>Five styles, side by side</Section.Heading><Section.Text>Choose the features you’d use. We’ll check the fit and the level of power you need in person.</Section.Text>
      <AidsComparison styles={styles}/>
    </Section>
    <section className="chart-paper printout edge-tear-y section-space"><div className="wrap"><Markers/><h2>Technology levels</h2><p className="mt-3 text-muted">Every level includes fitting, a 30-day trial, follow-up visits and a three-year warranty.</p>
      <div className="dispensing-tray mt-8"><div className="tray-wells">
        {levels.map(({ id, name, fromPricePerPairAud, suits, differences }, index) => <article key={id} className="tray-well grain">
          <div className="tray-well-art"><TrayWell variant={index}/></div>
          <div className="tray-well-body"><h3>{name}</h3><p className="mt-2 font-mono text-accent-ink">From <strong className="tray-price">{aud(fromPricePerPairAud)}</strong> per pair</p>
            <p className="mt-3 font-bold">{suits}</p><ul className="o-list mt-3 text-muted">{differences.map(line => <li key={line}>{line}</li>)}</ul></div>
        </article>)}
      </div></div>
    </div></section>
    <Section decor="trace"><Section.Heading>Fitting, step by step</Section.Heading><ol className="calendar-run mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{fitting.map(({ timing, title: step, description }) => <li className="calendar-page grain" key={timing}>
      <div className="mb-2 flex items-center gap-2 text-accent-ink"><Icon name="calendar"/><span className="mono-note">{timing}</span></div><h3>{step}</h3><p className="mt-2 text-muted">{description}</p>
    </li>)}</ol></Section>
    <QuiltBand><div className="wrap grid items-center gap-8 md:grid-cols-[7fr_5fr]"><div><Markers/><h2>Funded hearing aids</h2><p className="mt-3 mb-4">Eligible pensioners and veterans may have access to fully subsidised devices through the Hearing Services Program. We can talk through what your funding may cover.</p><FeesLink/></div>
      <div className="funded-art hidden md:block"><Paperwork/></div></div></QuiltBand>
    <Section decor="spiral"><Section.Heading>Living with hearing aids</Section.Heading>
      <div className="mt-5">
        <details className="faq"><summary>How often will I need to charge them or change batteries?</summary><p className="pb-4">Many rechargeable models go back in their case overnight. Battery life varies with the model and how much you stream.</p></details>
        <details className="faq"><summary>How do I clean them and change wax guards?</summary><p className="pb-4">Wipe the device with a dry cloth and follow its instructions. We’ll show you how to change the guard at the fitting.</p></details>
        <details className="faq"><summary>Will they work with my phone or television?</summary><p className="pb-4">It depends on the device and your equipment. Bring your phone so we can check compatibility together.</p></details>
        <details className="faq"><summary>Can I cover them for loss or damage?</summary><p className="pb-4">Ask your insurer about portable belongings cover. We can give you device details for the policy.</p></details>
        <details className="faq"><summary>What should I do if they whistle?</summary><p className="pb-4">Check that they are seated correctly. If it keeps happening, ask us to check the fit.</p></details>
      </div>
    </Section>
    <Closing>Talk through the styles that might suit your hearing.</Closing>
  </>;
}
