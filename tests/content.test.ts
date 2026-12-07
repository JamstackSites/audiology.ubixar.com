import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { addressLine, business, headline, introduction, urgentNote } from '../content/business.ts';
import { fundingPaths, reviewedOn, situations } from '../content/funding.ts';
import { levels, lossScale, styles } from '../content/hearing-aids.ts';
import { services } from '../content/services.ts';
import { team } from '../content/team.ts';
import { DAYS, validateHours } from '../lib/hours.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

function uniqueIds(entries: readonly { id: string }[]) {
  const seen = new Set<string>();
  for (const { id } of entries) {
    assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${id}: use a URL-safe ID`);
    assert.ok(!seen.has(id), `${id}: duplicate ID`);
    seen.add(id);
  }
}

test('business details and optional visit information are usable', () => {
  assert.ok(headline.trim() && introduction.trim());
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  assert.equal(Boolean(business.phone.display), Boolean(business.phone.dial));
  if (business.phone.dial) assert.match(business.phone.dial, /^\+?\d{5,32}$/, 'business.phone.dial: dialable number required');
  if (business.hours.length) validateHours(business.hours);
  for (const tip of business.enquiries.usefulToInclude) assert.ok(tip.trim(), 'business.enquiries.usefulToInclude: empty tip');
});

test('services have usable durations, whole-dollar fees, and valid funding references', () => {
  uniqueIds(services);
  for (const service of services) {
    const { id, name, summary, durationMinutes, feeAud, fundingIds } = service;
    assert.ok(name.trim() && summary.trim(), `${id}: name and summary are required`);
    assert.ok(durationMinutes >= 15 && durationMinutes <= 120 && durationMinutes % 5 === 0, `${id}: durationMinutes must be 15–120 in 5-minute increments`);
    assert.ok(Number.isInteger(feeAud) && feeAud >= 0 && feeAud <= 1000, `${id}: feeAud must be a whole dollar amount from 0 to 1000`);
    for (const fundingId of fundingIds) assert.ok(fundingPaths.some(path => path.id === fundingId), `${id}: unknown funding path ${fundingId}`);
  }
  assert.deepEqual(services.filter(service => service.featuredOnHome).map(service => service.id).sort(),
    ['comprehensive-hearing-assessment', 'earwax-removal', 'hearing-screen', 'tinnitus-assessment']);
});

test('aid specs and technology levels are internally consistent', () => {
  uniqueIds(styles);
  uniqueIds(levels);
  for (const { id, name, abbreviation, summary, discretion, suitsLoss } of styles) {
    assert.ok(name.trim() && abbreviation.trim() && summary.trim(), `${id}: name, abbreviation and summary are required`);
    assert.ok(Number.isInteger(discretion) && discretion >= 1 && discretion <= 5, `${id}: discretion must be from 1 to 5`);
    const from = lossScale.indexOf(suitsLoss.from);
    const to = lossScale.indexOf(suitsLoss.to);
    assert.ok(from >= 0 && to >= from, `${id}: choose an ascending loss range`);
  }
  for (const [index, { id, name, suits, differences, fromPricePerPairAud }] of levels.entries()) {
    assert.ok(name.trim() && suits.trim() && differences.length === 3 && differences.every(line => line.trim()), `${id}: name, audience and three differences are required`);
    assert.ok(Number.isInteger(fromPricePerPairAud) && fromPricePerPairAud > (levels[index - 1]?.fromPricePerPairAud ?? 0), `${id}: starting prices must be increasing whole dollars`);
  }
});

test('all funding paths can be reached and the last reviewed date is valid', () => {
  uniqueIds(fundingPaths);
  uniqueIds(situations);
  assert.match(reviewedOn, /^\d{4}-\d{2}-\d{2}$/, 'reviewedOn: use YYYY-MM-DD');
  const date = new Date(reviewedOn);
  assert.ok(!Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === reviewedOn, 'reviewedOn: use a real calendar date');
  for (const { id, label, fundingIds } of situations) {
    assert.ok(label.trim() && fundingIds.length, `${id}: add a label and at least one funding path`);
    for (const fundingId of fundingIds) assert.ok(fundingPaths.some(path => path.id === fundingId), `${id}: unknown funding path ${fundingId}`);
  }
  for (const { id, name, whoItSuits, mayCover, toBring } of fundingPaths) {
    assert.ok([name, whoItSuits, mayCover, toBring].every(line => line.trim()), `${id}: complete the funding description`);
    assert.ok(situations.some(({ fundingIds }) => fundingIds.includes(id)), `${id}: no situation selects this funding path`);
  }
});

test('clinician profiles have valid weekdays', () => {
  uniqueIds(team);
  for (const { id, name, role, qualifications, focus, languages, clinicDays } of team) {
    assert.ok([name, role, qualifications, focus, ...languages].every(line => line.trim()) && languages.length, `${id}: complete the clinician profile`);
    assert.equal(new Set(clinicDays).size, clinicDays.length, `${id}: repeated clinic day`);
    for (const day of clinicDays) {
      assert.ok(DAYS.includes(day), `${id}: unknown weekday ${day}`);
    }
  }
});

test('clinical safety and appointment request copy is present', () => {
  const route = (path: string) => readFileSync(new URL(`../app/${path}`, import.meta.url), 'utf8');
  assert.match(route('tinnitus/page.tsx'), /See a doctor first/);
  assert.match(route('tinnitus/page.tsx'), /urgentNote/);
  assert.match(route('contact/page.tsx'), /urgentNote/);
  assert.match(urgentNote, /Don't wait/);
  assert.match(route('contact/page.tsx'), /confirmed only when we reply/);
  assert.match(route('rebates/page.tsx'), /Eligibility, limits and waiting periods/);
  assert.match(route('rebates/page.tsx'), /Funding guide last reviewed/);
  for (const path of ['page.tsx', 'hearing-checks/page.tsx', 'hearing-aids/page.tsx', 'tinnitus/page.tsx', 'rebates/page.tsx', 'contact/page.tsx', 'not-found.tsx']) {
    assert.doesNotMatch(route(path), /\b(?:cure|guaranteed|restore your hearing|book now|booked|confirmed appointment)\b/i, path);
  }
});

test('clinic structured data derives its address, telephone, email and schedule from content', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'MedicalClinic');
  assert.equal(schema.isAcceptingNewPatients, true);
  assert.equal(schema.email, business.email);
  assert.equal(schema.telephone, business.phone.dial || undefined);
  if (addressLine) {
    assert.equal(schema.address?.['@type'], 'PostalAddress');
    for (const [key, value] of Object.entries(business.address))
      assert.equal(Object.getOwnPropertyDescriptor(schema.address, key)?.value, value || undefined);
  } else {
    assert.equal(schema.address, undefined);
  }
  assert.deepEqual((schema.openingHoursSpecification ?? []).map(({ opens, closes }) => ({ opens, closes })),
    business.hours.filter(hours => hours.opens).map(({ opens, closes }) => ({ opens, closes })));
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
