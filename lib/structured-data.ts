import { addressLine, business } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  const openDays = business.hours.filter(day => day.opens && day.closes);
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: site.name,
    description: site.description,
    email: business.email,
    isAcceptingNewPatients: true,
    ...(business.phone.display && business.phone.dial ? { telephone: business.phone.dial } : {}),
    ...(addressLine ? { address: { '@type': 'PostalAddress', ...Object.fromEntries(Object.entries(business.address).filter(([, value]) => value)) } } : {}),
    ...(openDays.length ? { openingHoursSpecification: openDays.map(({ day, opens, closes }) => ({
      '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${day}`, opens, closes,
    })) } : {}),
    ...(url ? { url } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
