import type { Metadata } from 'next';
import { ClipboardArt, Markers, OctaveRule } from '../../components/art';
import { AccessList, Address, ClinicNotice, Directions, EmailLink, HoursCard, LocationNote, PhoneLink, QuiltBand, Section } from '../../components/clinic';
import { CopyEmail } from '../../components/copy-email';
import { GoogleMap } from '../../components/google-map';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { addressLine, appointmentLabel, business, urgentNote } from '../../content/business';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

const intro = "Tell us what you'd like to book and when suits you. We'll reply to suggest a time. Your appointment is confirmed only when we reply.";
export const metadata: Metadata = { title: appointmentLabel, description: intro, alternates: { canonical: absoluteUrl('/contact/') } };

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  return <>
    <PageHead title={appointmentLabel} art={<ClipboardArt/>}>{intro}</PageHead>
    <Section decor="ripples" className="decor-left"><div className="grid items-start gap-9 md:grid-cols-[7fr_5fr] md:gap-12">
      <section className="clipboard grain">
        <h2 className="mb-3 text-3xl">Send an enquiry</h2>
        {hosted
          ? <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={business.email}/>
          : <p className="mb-3">Send your request or question by email.</p>}
        <div className="mt-5 grid justify-items-start gap-3"><EmailLink/><CopyEmail email={business.email}/></div>
      </section>
      <aside><h2 className="text-3xl">What to put in your message</h2>
        <ul className="o-list mt-4">{business.enquiries.usefulToInclude.map(tip => <li key={tip}>{tip}</li>)}</ul>
        <p className="mt-4 text-muted">Please keep health details brief. We’ll go through them in person.</p>
        <div className="mt-5"><ClinicNotice><h3 className="text-xl">This form isn’t for urgent symptoms</h3><p className="mt-2">For sudden hearing loss, tinnitus in one ear only, or dizziness, see your GP or go to an emergency department.</p><p className="mt-2 font-bold">{urgentNote}</p></ClinicNotice></div>
      </aside>
    </div></Section>
    <QuiltBand><div className="wrap grid items-start gap-8 md:grid-cols-2 md:gap-14">
      <HoursCard/>
      <div className="grid gap-3"><div><Markers/><h2>Contact details</h2></div><EmailLink/><PhoneLink/><Address/><Directions/><AccessList/></div>
    </div></QuiltBand>
    {addressLine && <Section><OctaveRule/>
      <h2 className="mt-5">Getting to the clinic</h2><LocationNote/>
      <GoogleMap className="mt-5" address={addressLine} title="Map showing the clinic location"/>
    </Section>}
  </>;
}
