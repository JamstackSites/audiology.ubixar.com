'use client';

import { useEffect, useState } from 'react';
import { aidIllustrations, comparisonLabels, lossLabels, lossScale, type AidStyle } from '../content/hearing-aids';
import { AidDevice, EarProfile, Icon } from './art';

const filters = [
  { id: 'charge', label: comparisonLabels.charge, matches: (style: AidStyle) => style.rechargeable !== 'no' },
  { id: 'stream', label: comparisonLabels.stream, matches: (style: AidStyle) => style.phoneStreaming },
  { id: 'ripple', label: comparisonLabels.ripple, matches: (style: AidStyle) => style.soundGenerator },
  { id: 'ear', label: comparisonLabels.ear, matches: (style: AidStyle) => style.discretion >= 4 },
] as const;
type FilterId = typeof filters[number]['id'];

export function AidsComparison({ styles }: { styles: AidStyle[] }) {
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<FilterId[]>([]);
  useEffect(() => setReady(true), []);
  const matches = (style: AidStyle) => filters.every(filter => !selected.includes(filter.id) || filter.matches(style));
  const count = styles.filter(matches).length;
  return <>
    {ready && <div className="filter-bar mt-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter hearing aid styles">{filters.map(({ id, label }) => <button key={id} type="button" className="chip" aria-pressed={selected.includes(id)} onClick={() => setSelected(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id])}>{label}</button>)}</div>
      <p className="mt-2 text-sm text-muted" role="status">{count} of {styles.length} styles match</p>
    </div>}
    {styles.map(style => {
      const illustration = aidIllustrations.indexOf(style.id);
      const from = lossScale.indexOf(style.suitsLoss.from);
      const to = lossScale.indexOf(style.suitsLoss.to);
      return <article className="aid-row grid grid-cols-[1fr_1fr] items-center gap-4 py-5 md:grid-cols-[1fr_.9fr_3fr] md:gap-8" data-match={matches(style)} key={style.id}>
        <EarProfile variant={illustration}/>
        <figure className="grid justify-items-center"><AidDevice variant={illustration}/><figcaption className="mono-note mt-2 text-muted">{comparisonLabels.reference}</figcaption></figure>
        <div className="col-span-2 md:col-span-1">
          <p className="mono-note text-accent-ink">{style.abbreviation}</p><h3>{style.name}</h3><p className="mt-2">{style.summary}</p>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            <div><dt className="font-bold">{comparisonLabels.discretion}</dt><dd><span className="discretion-meter mt-1.5" aria-hidden="true">{[1, 2, 3, 4, 5].map(step => <i key={step} className={step <= style.discretion ? 'on' : undefined}/>)}</span><span className="sr-only">{style.discretion} out of 5</span></dd></div>
            <div><dt className="font-bold">{comparisonLabels.loss}</dt><dd><span className="loss-track mt-1" aria-hidden="true">{lossScale.map((loss, step) => <i key={loss} className={step >= from && step <= to ? 'in-range' : undefined}/>)}</span><span className="block text-sm first-letter:uppercase">{lossLabels[style.suitsLoss.from]} to {lossLabels[style.suitsLoss.to]}</span></dd></div>
          </dl>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {filters.slice(0, 3).map(({ id, label, matches: available }) => <li className="inline-flex items-center gap-1.5" key={id}><Icon name={id}/>{label}<span className="font-bold">{id === 'charge' && style.rechargeable === 'optional' ? comparisonLabels.optional : available(style) ? comparisonLabels.yes : comparisonLabels.no}</span></li>)}
          </ul>
        </div>
      </article>;
    })}
  </>;
}
