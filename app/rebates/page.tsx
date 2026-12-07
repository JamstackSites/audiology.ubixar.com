import type { Metadata } from 'next';
import { Icon, OctaveRule, Paperwork } from '../../components/art';
import { Closing, FundingChips, Section } from '../../components/clinic';
import { PageHead } from '../../components/page-head';
import { RebateFinder } from '../../components/rebate-finder';
import { reviewedOn } from '../../content/funding';
import { levels } from '../../content/hearing-aids';
import { aud, serviceFee, services } from '../../content/services';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

const title = 'Fees, rebates and funding';
const intro = 'See what appointments cost and which cards, referrals or plans could reduce the amount you pay.';
export const metadata: Metadata = { title, description: intro, alternates: { canonical: absoluteUrl('/rebates/') } };
const reviewed = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(reviewedOn));

export default function RebatesPage() {
  return <>
    <PageHead title={title} art={<Paperwork/>}>{intro}</PageHead>
    <Section decor="ripples">
      <Section.Heading>Rebate finder</Section.Heading><Section.Text>Choose the options that apply to you. Each path tells you what to bring and what to ask about.</Section.Text>
      <RebateFinder question="Which of these do you have?"><h2>Funding paths</h2></RebateFinder>
    </Section>
    <section className="fee-section chart-paper printout edge-tear-y section-space"><div className="wrap">
      <div className="fee-sheet grain">
        <div className="mb-5 border-b border-line pb-4"><div className="flex items-start justify-between gap-3"><p className="font-display text-xl">{site.name}</p><Icon name="card"/></div><h2 className="mt-3">Fee schedule</h2><p className="mono-note mt-2 text-accent-ink">Clinic fees in Australian dollars</p></div>
        <table role="table" className="services-table">
          <caption className="sr-only">Appointment prices and possible funding</caption>
          <thead role="rowgroup"><tr role="row"><th scope="col">Service</th><th scope="col">Minutes</th><th scope="col">Fee</th><th scope="col">May be funded by</th></tr></thead>
          <tbody role="rowgroup">{services.map(({ id, name, durationMinutes, feeAud, feeNote, fundingIds }) => <tr role="row" key={id}>
            <th scope="row">{name}</th><td>{durationMinutes}<span className="sm:hidden print:hidden"> min</span></td><td className="fee-cell">{serviceFee(feeAud)} {feeNote}</td><td><FundingChips ids={fundingIds}/></td>
          </tr>)}</tbody>
        </table>
        <table className="levels-table mt-10">
          <caption className="mb-2 text-left font-display text-2xl">Hearing aid technology</caption>
          <thead><tr><th scope="col">Level</th><th scope="col">Starting price per pair</th></tr></thead>
          <tbody>{levels.map(({ id, name, fromPricePerPairAud }) => <tr key={id}><th scope="row">{name}</th><td>{aud(fromPricePerPairAud)}</td></tr>)}</tbody>
        </table>
      </div>
    </div></section>
    <Section decor="spiral">
      <OctaveRule/><div className="mx-auto mt-6 max-w-2xl"><h2>The fine print</h2>
        <p className="mt-4">This page is a plain-English guide, not financial or medical advice. Eligibility, limits and waiting periods are set by each program or fund, so please check with them. We give you a written quote, with item numbers for your fund, before any hearing aid is ordered.</p>
        <p className="mt-3">Funding guide last reviewed <time dateTime={reviewedOn}>{reviewed}</time>.</p>
        <p className="mt-3"><a className="text-link" href="https://www.health.gov.au/our-work/hearing-services-program/accessing/eligibility">Check Hearing Services Program eligibility</a></p>
      </div>
    </Section>
    <Closing>Ask us which fees and rebates might apply to your visit.</Closing>
  </>;
}
