'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { fundingPaths, ledgerLabels, situations, type FundingId } from '../content/funding';
import { Icon } from './art';

export function RebateFinder({ question, children }: { question: string; children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  useEffect(() => setReady(true), []);
  const ids = new Set<FundingId>(situations.filter(({ id }) => selected.includes(id)).flatMap(({ fundingIds }) => fundingIds));
  const visible = selected.length ? fundingPaths.filter(({ id }) => ids.has(id)) : fundingPaths;

  function toggle(id: string) {
    setSelected(current => {
      if (current.includes(id)) return current.filter(value => value !== id);
      return id === 'none' ? [id] : [...current.filter(value => value !== 'none'), id];
    });
  }

  return <>
    {ready && <div className="wallet grain mt-5 no-print">
      <p className="mb-2 font-bold">{question}</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label={question}>
        {situations.map(({ id, label }) => <button key={id} type="button" className="chip" aria-pressed={selected.includes(id)} onClick={() => toggle(id)}>{label}</button>)}
        <button className="chip" type="button" onClick={() => setSelected([])}>{ledgerLabels.reset}</button>
      </div>
    </div>}
    <div className="mt-9">{children}</div>
    {ready && <p className="mt-2 text-muted no-print" role="status">{visible.length} funding paths shown</p>}
    <div className="funding-results mt-4" data-filtered={selected.length > 0} key={selected.join('|')}>{visible.map(({ id, name, whoItSuits, mayCover, toBring, note }) => <article key={id} className="ledger-row" aria-labelledby={id}>
      <h3 id={id} className="mb-3 flex items-center gap-2"><span className="text-accent-ink"><Icon name={id === 'private-health-extras' ? 'shield' : 'card'}/></span>{name}</h3>
      <dl className="grid gap-3 md:grid-cols-[1fr_1.35fr_1fr] md:gap-6">
        <div><dt className="font-bold">{ledgerLabels.suits}</dt><dd>{whoItSuits}</dd></div>
        <div><dt className="font-bold">{ledgerLabels.coverage}</dt><dd>{mayCover}</dd></div>
        <div><dt className="font-bold">{ledgerLabels.bring}</dt><dd>{toBring}</dd></div>
      </dl>
      {note && <p className="mt-2 text-muted">{note}</p>}
    </article>)}</div>
  </>;
}
