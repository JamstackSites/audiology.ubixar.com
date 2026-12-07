'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { chartLabels, frequencies, levels, sounds } from '../content/sounds';

const width = 450;
const height = 300;
// A typical gentle high-frequency loss: the marks dip through the high end of the speech banana.
const right = [15, 15, 20, 35, 55, 65];
const left = [10, 15, 25, 40, 60, 70];
// The plot sits inset inside its frame so the 250 Hz and 0 dB edges clear their labels.
const inset = { x: 22.5, y: 15, scale: .9 };
const percentX = (index: number) => `${((inset.x + index * 90 * inset.scale) / width) * 100}%`;
const percentY = (level: number) => `${((inset.y + level * 2.5 * inset.scale) / height) * 100}%`;

const symbols: Record<string, ReactNode> = {
  leaves: <path d="M-9 6C-9-7 2-9 9-8 9 2 1 12-9 6Zm-2 4L5-5"/>,
  bird: <path d="M-11 0q8-8 11 3Q5-7 12-6M-5 6q6 4 12-5"/>,
  kettle: <><path d="M-8-2h13l2 11H-10Zm1 0q-1-8 8-6m6 12 6-6M-6-12l-4-3"/><path d="M-4-3h6"/></>,
  speech: <><path d="M-11-6h17v9H-5l-4 4V3h-2Z"/><path d="M1 6h8l4 4V0h-4"/></>,
  mower: <><path d="M-12 2h20l3 4h-24Zm6-1V-4h9v5M7 1l6-12h6"/><circle cx="-8" cy="8" r="3"/><circle cx="6" cy="8" r="3"/></>,
};

export function PlotArt({ active, labels = true }: { active?: string | null; labels?: boolean }) {
  return <svg className="plot-svg" aria-hidden="true" viewBox={`0 0 ${width} ${height}`} overflow="visible">
    <rect width={width} height={height} fill="var(--bg)" stroke="var(--rule)"/>
    <g transform={`translate(${inset.x} ${inset.y}) scale(${inset.scale})`}>
    <g stroke="var(--grid)" strokeWidth="1">
      {frequencies.map((f, i) => <path key={f} d={`M${i * 90} 0v300`}/>)}
      {levels.map((l, i) => <path key={l} d={`M0 ${i * 25}h450`}/>)}
      {[.59, .32, .58, .43, .32].map((interval, i) => <path key={i} d={`M${(i + interval) * 90} 0v300`} strokeDasharray="2 5"/>)}
    </g>
    <path d="M66 82C92 70 130 75 164 103 224 143 285 108 325 77 348 60 369 65 379 81c17 26-22 72-69 94-51 27-113 32-169 4-39-20-89-70-75-97Z" fill="var(--art-sage)" fillOpacity=".58" stroke="var(--art-teal)" strokeDasharray="4 4"/>
    {active && sounds.filter(({ id }) => id === active).map(({ id, x, y }) => <circle key={id} cx={x} cy={y} r="24" fill="var(--art-sand)" fillOpacity=".63" stroke="var(--link)" strokeWidth="2"/>)}
    {labels && <g fontFamily="var(--font-mono)" fontSize="16" fontWeight="650" fill="var(--ink)">
      <text x="103" y="87">m</text><text x="121" y="106">oo</text><text x="137" y="137">ah</text><text x="216" y="162">ch</text><text x="276" y="139">sh</text><text x="319" y="115">f</text><text x="336" y="100">th</text><text x="360" y="83">s</text>
    </g>}
    <g fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {labels && sounds.filter(({ id }) => id in symbols).map(({ id, x, y }) => <g key={id} transform={`translate(${x} ${y})`}>{symbols[id]}</g>)}
    </g>
    {[right, left].map((line, index) => <g key={index} stroke={index === 0 ? 'var(--right-ear)' : 'var(--left-ear)'} strokeWidth="2.3" fill="none">
      <polyline points={line.map((db, i) => `${i * 90},${db * 2.5}`).join(' ')} strokeDasharray={index ? '5 4' : undefined}/>
      {line.map((db, i) => index === 0 ? <circle key={i} cx={i * 90} cy={db * 2.5} r="6.5" fill="var(--bg)"/> : <path key={i} d={`M${i * 90 - 5.5} ${db * 2.5 - 5.5}l11 11m0-11-11 11`}/>)}
    </g>)}
    </g>
  </svg>;
}

export function Audiogram({ full = false }: { full?: boolean }) {
  const [interactive, setInteractive] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => setInteractive(true), []);
  const sound = sounds.find(({ id }) => id === active);

  return <div className="clipboard grain">
    <figure className={full ? 'full-audiogram' : undefined}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3">
        <span className="mono-note font-bold text-accent-ink">{chartLabels.caption}</span><span className="mono-note text-muted">{chartLabels.pitch}</span>
      </figcaption>
      <div className="plot" role="img" aria-label="Example audiogram with a shaded speech region. Red circles and blue crosses dip down through the high-pitched end of the speech region.">
        <div className="x-labels" aria-hidden="true">{frequencies.map((value, index) => <span key={value} style={{ left: percentX(index) }}>{value}</span>)}</div>
        <div className="y-labels" aria-hidden="true">{levels.map(value => <span key={value} style={{ top: percentY(value) }}>{value}</span>)}</div>
        <PlotArt active={active}/>
        <span className="mono-note absolute bottom-0 left-1 text-muted" aria-hidden="true">{chartLabels.units}</span>
      </div>
      {full && <dl className="chart-legend grid gap-x-4 gap-y-1 border-y border-grid py-3 sm:grid-cols-2">
        {chartLabels.legend.map(({ marker, text, colour, wide }) => <div key={marker} className={wide ? 'sm:col-span-2' : undefined}>
          <dt className={`inline font-bold ${colour ?? ''}`}>{marker}</dt><dd className="ml-2 inline">{text}</dd>
        </div>)}
      </dl>}
    </figure>
    {interactive
      ? <><div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Highlight an everyday sound">{sounds.map(({ id, label }) => <button key={id} type="button" className="chip" aria-pressed={active === id} onClick={() => setActive(active === id ? null : id)}>{label}</button>)}</div>
        <p className="mt-3 text-muted" aria-live="polite">{sound?.description ?? chartLabels.prompt}</p></>
      : <ul className="o-list mt-4">{sounds.map(({ id, label, description }) => <li key={id}><strong>{label}</strong> · {description}</li>)}</ul>}
  </div>;
}
