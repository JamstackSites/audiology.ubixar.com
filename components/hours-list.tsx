'use client';

import { useEffect, useState } from 'react';
import type { OpeningHours } from '../lib/hours';
import { site } from '../lib/site';

export function HoursList({ hours, highlight = false }: { hours: OpeningHours[]; highlight?: boolean }) {
  const [today, setToday] = useState('');
  useEffect(() => {
    if (!highlight || !site.timeZone) return;
    const formatter = new Intl.DateTimeFormat('en-AU', { timeZone: site.timeZone, weekday: 'long' });
    const refresh = () => setToday(formatter.format());
    refresh();
    const timer = setInterval(refresh, 60_000);
    return () => clearInterval(timer);
  }, [highlight]);

  return <ul className="mt-3">{hours.map(({ day, opens, closes }) => <li key={day} aria-current={day === today ? 'date' : undefined}>
    <span>{day}</span> <span className="font-mono text-[.84em]">{opens && closes ? `${opens}–${closes}` : 'Closed'}</span>
  </li>)}</ul>;
}
