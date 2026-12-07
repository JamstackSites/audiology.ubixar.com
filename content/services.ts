import type { FundingId } from './funding.ts';

export interface Service {
  id: string;
  name: string;
  area: 'checks' | 'care' | 'tinnitus' | 'aids';
  durationMinutes: number;
  feeAud: number;
  feeNote?: string;
  summary: string;
  fundingIds: FundingId[];
  featuredOnHome: boolean;
}

export const services: Service[] = [
  { id: 'hearing-screen', name: 'Free hearing screen', area: 'checks', durationMinutes: 20, feeAud: 0, summary: 'A quick check in the sound booth to see whether a full assessment would help.', fundingIds: [], featuredOnHome: true },
  { id: 'comprehensive-hearing-assessment', name: 'Comprehensive hearing assessment', area: 'checks', durationMinutes: 60, feeAud: 165, summary: 'A detailed look at how you hear tones and speech, with results explained at your visit.', fundingIds: ['hearing-services-program', 'dva', 'medicare-gp-plan', 'private-health-extras', 'ndis', 'workers-compensation'], featuredOnHome: true },
  { id: 'childrens-hearing-assessment', name: "Children's hearing assessment (ages 5+)", area: 'checks', durationMinutes: 60, feeAud: 165, summary: 'Age-appropriate listening tasks with time to explain the results to you and your child.', fundingIds: ['medicare-gp-plan', 'private-health-extras', 'ndis'], featuredOnHome: false },
  { id: 'earwax-removal', name: 'Earwax removal by microsuction', area: 'care', durationMinutes: 30, feeAud: 95, summary: 'We inspect the ear first and use gentle suction when it’s appropriate.', fundingIds: ['private-health-extras'], featuredOnHome: true },
  { id: 'custom-earplugs', name: 'Custom earplugs for swimming, sleep or music', area: 'care', durationMinutes: 30, feeAud: 180, feeNote: 'per pair', summary: 'We take impressions for plugs made to fit your ears and the activity you choose.', fundingIds: ['private-health-extras'], featuredOnHome: false },
  { id: 'hearing-aid-consultation', name: 'Hearing aid consultation', area: 'aids', durationMinutes: 75, feeAud: 0, summary: 'Talk through your listening needs and compare devices and costs.', fundingIds: [], featuredOnHome: false },
  { id: 'hearing-aid-second-opinion', name: 'Review of hearing aids fitted elsewhere', area: 'aids', durationMinutes: 45, feeAud: 95, summary: 'Bring your devices so we can assess their fit, settings and sound.', fundingIds: [], featuredOnHome: false },
  { id: 'tinnitus-assessment', name: 'Tinnitus assessment', area: 'tinnitus', durationMinutes: 90, feeAud: 220, summary: 'Tell us what you hear and how it affects you, then work through your options with an audiologist.', fundingIds: ['dva', 'medicare-gp-plan', 'private-health-extras'], featuredOnHome: true },
  { id: 'tinnitus-management-session', name: 'Tinnitus follow-up session', area: 'tinnitus', durationMinutes: 60, feeAud: 160, summary: 'Review what helped at home and adjust your plan around daily life and sleep.', fundingIds: ['dva', 'medicare-gp-plan', 'private-health-extras'], featuredOnHome: false },
];

export const aud = (amount: number) => new Intl.NumberFormat('en-AU', {
  style: 'currency', currency: 'AUD', maximumFractionDigits: 0,
}).format(amount);
export const serviceFee = (amount: number) => amount === 0 ? 'No charge' : aud(amount);
