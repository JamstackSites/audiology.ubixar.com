import { parseOpeningHours } from '../lib/hours.ts';

export const appointmentLabel = 'Request an appointment';
export const footerDescription = 'Independent audiology with room for your questions.';
export const footerCredit = 'Built with Jamstacks';
export const feesLabel = 'See fees and rebates';
export const directionsLabel = 'Get directions';
export const hoursLabel = 'Opening hours';
export const urgentNote = "Don't wait for an appointment request to be answered.";

export const headline: string = "Hearing care that takes its time.";
export const introduction = "Unhurried hearing checks, discreet hearing aids and tinnitus support, with your rebate options explained before anything is fitted.";
export const publicEmail = "hello@clearwavehearing.com.au";
export const publicPhone: string = "+61 (3) 5550 4127";

// Five lines in postal order: street, locality, region, postcode and country code.
export const postalAddress: string = "Suite 2, 118 Wellington Parade\nEast Melbourne\nVIC\n3002\nAU";
export const openingSchedule = "Mo-We 08:30–17:30; Th 08:30–19:00; Fr 08:30–17:00; Sa 09:00–13:00";
const directionsNote: string = "We're on Wellington Parade, across the road from the Fitzroy Gardens. Trams 48 and 75 stop outside.";

const access: readonly { icon: 'step' | 'loop' | 'ear'; label: string }[] = [
  { icon: 'step', label: 'Step-free entry from the street' },
  { icon: 'loop', label: 'Hearing loop in the waiting room and both consulting rooms' },
  { icon: 'step', label: 'Accessible bathroom' },
  { icon: 'ear', label: 'Interpreters can be arranged on request' },
];

const [streetAddress, addressLocality, addressRegion, postalCode, addressCountry] = postalAddress.split('\n');

export const business = {
  email: publicEmail,
  phone: { display: publicPhone, dial: publicPhone.replace(/[^+\d]/g, '') },
  address: { streetAddress, addressLocality, addressRegion, postalCode, addressCountry },
  directionsNote,
  hours: parseOpeningHours(openingSchedule),
  access,
  enquiries: {
    usefulToInclude: [
      'Which appointment you’d like, such as a free screen or a tinnitus assessment',
      'Who it’s for, if you’re arranging it for a family member',
      'Days and times that suit you',
      'Any card or cover that may apply, such as a concession card, DVA, extras, a GP plan or NDIS',
      'A phone number if you’d prefer a call back',
      'Any access needs, such as an interpreter or step-free entry',
    ],
  },
};

export const addressLine = streetAddress
  ? [
    streetAddress,
    addressLocality,
    [addressRegion, postalCode].filter(Boolean).join(' '),
    new Intl.DisplayNames(['en-AU'], { type: 'region' }).of(addressCountry),
  ].filter(Boolean).join(', ')
  : '';
