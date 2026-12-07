export const reviewedOn = '2026-11-20';

const extrasLabel = 'Private health extras';
export const ledgerLabels = { suits: 'Who it suits', coverage: 'What it may cover', bring: 'What to bring', reset: 'Show all' };

export const fundingPaths = [
  { id: 'hearing-services-program', name: 'Hearing Services Program', whoItSuits: 'Pensioner Concession Card holders and other eligible Australians.', mayCover: 'Hearing assessments and fully subsidised devices, with top-up options for higher technology.', toBring: 'Your concession card and Medicare card.', note: 'A small annual maintenance fee may apply.' },
  { id: 'dva', name: "Department of Veterans' Affairs", whoItSuits: 'Gold Card holders and White Card holders with an accepted hearing condition.', mayCover: 'Assessments, devices and tinnitus care, depending on eligibility and approvals.', toBring: 'Your DVA card.', note: '' },
  { id: 'medicare-gp-plan', name: 'Medicare with a GP care plan', whoItSuits: 'People whose GP chronic condition management plan includes audiology.', mayCover: 'A rebate on a limited number of audiology sessions each year. Devices are excluded.', toBring: 'Your GP referral.', note: '' },
  { id: 'private-health-extras', name: extrasLabel, whoItSuits: 'People with extras cover for audiology or hearing aids.', mayCover: 'Part of the cost, up to your fund’s limits and after any waiting period.', toBring: 'Your fund card.', note: '' },
  { id: 'ndis', name: 'NDIS', whoItSuits: 'Participants with hearing supports in their plan.', mayCover: 'Assessments or devices included in your plan. Hearing Services Program eligibility can affect which program pays.', toBring: 'Your plan details.', note: '' },
  { id: 'workers-compensation', name: "Workers' compensation", whoItSuits: 'People with an accepted work-related hearing loss claim.', mayCover: 'Assessments and hearing aids, subject to insurer approval.', toBring: 'Your claim number.', note: '' },
  { id: 'paying-privately', name: 'Paying privately', whoItSuits: 'Anyone paying their own fees.', mayCover: 'Pay by card at the clinic. You’ll receive a written quote before ordering a device.', toBring: 'No additional paperwork.', note: '' },
] as const;

export type FundingId = typeof fundingPaths[number]['id'];
export const situations: { id: string; label: string; fundingIds: FundingId[] }[] = [
  { id: 'concession', label: 'Pensioner Concession Card', fundingIds: ['hearing-services-program'] },
  { id: 'veteran', label: 'DVA Gold or White Card', fundingIds: ['dva', 'hearing-services-program'] },
  { id: 'extras', label: extrasLabel, fundingIds: ['private-health-extras'] },
  { id: 'gp-plan', label: 'A GP care plan', fundingIds: ['medicare-gp-plan'] },
  { id: 'ndis-plan', label: 'An NDIS plan', fundingIds: ['ndis'] },
  { id: 'work-claim', label: 'A work-related hearing claim', fundingIds: ['workers-compensation'] },
  { id: 'none', label: 'None of these', fundingIds: ['paying-privately'] },
];
