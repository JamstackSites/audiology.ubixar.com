import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, openingLabel, parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

const hours: OpeningHours[] = DAYS.map(day => day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' });
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));
test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});
test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});
test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Open now · until 17:00');
});
test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)), /Tuesday/);
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)), /Tuesday/);
});

test('Melbourne clinic has inclusive opening and exclusive closing across both DST changes', () => {
  const clinicHours: OpeningHours[] = [
    { day: 'Monday', opens: '08:30', closes: '17:30' },
    { day: 'Tuesday' },
    { day: 'Wednesday' },
    { day: 'Thursday', opens: '08:30', closes: '19:00' },
    { day: 'Friday', opens: '08:30', closes: '17:00' },
    { day: 'Saturday', opens: '09:00', closes: '13:00' },
    { day: 'Sunday' },
  ];
  const cases = [
    ['2026-10-04T21:29:00Z', 'Closed · opens today at 08:30'],
    ['2026-10-04T21:30:00Z', 'Open now · until 17:30'],
    ['2026-10-08T07:59:00Z', 'Open now · until 19:00'],
    ['2026-10-08T08:00:00Z', 'Closed · opens Friday at 08:30'],
    ['2026-10-10T02:00:00Z', 'Closed · opens Monday at 08:30'],
    ['2026-10-11T01:00:00Z', 'Closed · opens Monday at 08:30'],
    ['2027-04-04T22:29:00Z', 'Closed · opens today at 08:30'],
    ['2027-04-04T22:30:00Z', 'Open now · until 17:30'],
  ];
  for (const [instant, expected] of cases) assert.equal(openingLabel(clinicHours, 'Australia/Melbourne', new Date(instant)), expected, instant);
});

test('setup schedule supports weekday ranges, individual days and an empty schedule', () => {
  assert.deepEqual(parseOpeningHours(''), []);
  const schedule = parseOpeningHours('Mo-We 10:00–15:00; Sa 09:30–12:30');
  assert.deepEqual(schedule, DAYS.map(day => {
    if (day === 'Saturday') return { day, opens: '09:30', closes: '12:30' };
    if (day === 'Monday' || day === 'Tuesday' || day === 'Wednesday') return { day, opens: '10:00', closes: '15:00' };
    return { day };
  }));
  assert.throws(() => parseOpeningHours('Mo-We 10:00–15:00; Tu 09:30–12:30'), /repeat Tuesday/);
});
