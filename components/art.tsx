import { useId, type ReactNode } from 'react';
export { Wave } from './wave';

const stroke = { stroke: 'var(--art-ink)', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function Mark() {
  return <svg aria-hidden="true" viewBox="0 0 44 44" width="44" height="44" fill="none"><circle cx="22" cy="22" r="20" stroke="currentColor" opacity=".35"/><circle cx="22" cy="22" r="14" stroke="currentColor" opacity=".62"/><circle cx="22" cy="22" r="7" stroke="currentColor" strokeWidth="2.5"/></svg>;
}

export function Ripple({ className }: { className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 560 560" fill="none" stroke="currentColor"><circle cx="280" cy="280" r="120"/><circle cx="280" cy="280" r="196"/><circle cx="280" cy="280" r="275"/></svg>;
}

export function Quilt() {
  const id = useId();
  return <svg className="quilt-art" aria-hidden="true" width="100%" height="100%"><defs><pattern id={id} width="100" height="68" patternUnits="userSpaceOnUse"><path d="M-50 34Q-32 29-14 9Q0-7 14 9Q32 29 50 34Q32 40 14 59Q0 75-14 59Q-32 40-50 34ZM50 34Q68 29 86 9Q100-7 114 9Q132 29 150 34Q132 40 114 59Q100 75 86 59Q68 40 50 34Z" fill="none" stroke="var(--quilt-seam)"/><path d="M-43 32Q-28 24-12 8Q0-3 12 8Q29 25 43 32M57 32Q72 24 88 8Q100-3 112 8Q129 25 143 32M8 66Q26 42 50 37Q74 42 92 66M8 0Q26 24 50 30Q74 24 92 0" fill="none" stroke="var(--quilt-hi)" strokeWidth="2"/></pattern></defs><rect width="100%" height="100%" fill={`url(#${id})`}/></svg>;
}

export function Headphones({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} {...stroke}>
    <path d="M19 91V60C19-4 118-4 118 60V91h-11V60c0-49-77-49-77 0v31Z" fill="var(--art-teal)"/>
    <path d="M24 59C24 4 112 4 112 59" fill="none" stroke="var(--art-sage)" strokeWidth="3"/>
    <path d="M19 66c-13 3-17 18-14 31s9 16 19 15l10-4V68Z M118 66c13 3 17 18 14 31s-9 16-19 15l-10-4V68Z" fill="var(--art-sand)"/>
    <rect x="26" y="65" width="15" height="48" rx="7" fill="var(--art-deep)"/><rect x="96" y="65" width="15" height="48" rx="7" fill="var(--art-deep)"/>
    <path d="M119 111c2 31-45 24-45 57 0 19 21 20 23 10" fill="none"/>
  </g>;
}

export function QuietRoom({ word = true }: { word?: boolean }) {
  const id = useId();
  return <svg aria-hidden="true" className="quiet-room" viewBox="0 0 820 580" preserveAspectRatio="xMaxYMid slice">
    <defs><pattern id={id} width="68" height="54" patternTransform="skewY(-5)" patternUnits="userSpaceOnUse"><rect width="68" height="54" fill="var(--art-sage)"/><path d="M0 0Q17 4 34 27Q15 46 0 54Q17 51 34 54Q51 51 68 54Q51 45 34 27Q52 6 68 0" fill="none" stroke="var(--art-stitch)"/><path d="M1 50Q20 43 31 27Q18 11 1 4M38 27Q55 7 67 4" fill="none" stroke="var(--art-light)" opacity=".7"/></pattern></defs>
    <rect width="820" height="580" fill="var(--art-room)"/>
    <path d="M0 0H610V417L0 503Z" fill={`url(#${id})`}/>
    <path d="M610 0H820V580L610 417Z" fill="var(--art-deep)"/>
    <path d="M0 503 610 417 820 580H0Z" fill="var(--art-floor)"/>
    <path d="M0 505 610 421 820 579M72 580l535-110M340 580l304-82" fill="none" stroke="var(--art-stitch)" opacity=".65"/>
    <g fill="none" stroke="var(--art-teal)" className="room-rings"><ellipse cx="225" cy="227" rx="112" ry="106"/><ellipse cx="225" cy="227" rx="184" ry="173"/><ellipse cx="225" cy="227" rx="256" ry="242"/></g>
    <g {...stroke}>
      <path d="M443 44 579 30V285l-136 19Z" fill="var(--art-deep)"/>
      <path d="M454 57 566 46v226l-112 16Z" fill="var(--art-light)"/>
      <path d="M456 198 566 74v28L456 227Zm0 54 110-125v9L456 263Z" fill="var(--art-sand)" stroke="none" opacity=".8"/>
      <path d="m509 52 0 227M454 168l112-14" fill="none"/>
      <path d="M648 168 778 199v326l-130-97Z" fill="var(--art-room)"/>
      <path d="M659 186 765 210v290l-106-77Z" fill="var(--art-sage)"/>
      <path d="M675 240 751 261v86l-76-32Z" fill="var(--art-deep)"/>
      <path d="m680 252 63 17m-63 54 20 9" stroke="var(--art-stitch)"/>
      <circle cx="745" cy="382" r="5" fill="#be9560"/>
      <path d="M660 114 764 134v28l-104-23Z" fill="var(--art-sand)"/>
      {word && <text x="0" y="0" transform="translate(680 137) skewY(11)" fill="var(--art-ink)" stroke="none" fontSize="13" letterSpacing="3" fontFamily="monospace">QUIET</text>}
      <ellipse cx="400" cy="479" rx="169" ry="48" fill="var(--art-sand)" stroke="none" opacity=".65"/>
      <path d="m335 449-9 43h8l15-39m112-8 11 38h8l-4-47" fill="var(--art-deep)"/>
      <path d="M345 413 328 321q-4-53 40-52l57 3q51 4 51 56l-8 78Z" fill="var(--art-teal)"/>
      <path d="M347 338q-10-49 24-55l56 6q29 3 29 44l-7 65-91 6Z" fill="var(--art-chair)"/>
      <path d="M315 359q-19 5-13 26l18 61q3 14 24 14l130-13q9 0 12-15l14-55q5-21-14-25-20-4-25 14l-8 30-105 12-11-37q-5-16-22-12Z" fill="var(--art-chair)"/>
      <path d="M345 408q39-30 106-19l15 16-114 17Z" fill="var(--art-sage)"/>
      <path d="m537 411-10 57m57-57 12 48m-34-49 2 42" fill="none" strokeWidth="4"/>
      <ellipse cx="558" cy="411" rx="52" ry="12" fill="var(--art-sand)"/>
      <path d="M544 383h27l-5 24h-17Z" fill="var(--right-ear)"/>
      <path d="M557 384q-1-21-13-41m14 40q9-24 24-26m-20 18q27-6 27 26 0 18 10 21" fill="none" stroke="var(--art-teal)" strokeWidth="2"/>
      <path d="M553 365q-14 1-21-16 18 0 21 16m10 3q2-15 22-18-5 16-22 18m26 27q17-2 16 13-11-1-16-13" fill="var(--art-teal)"/>
      <path d="M207 140h19q15 0 15 10v11" fill="none" stroke="#ad8050" strokeWidth="5"/>
    </g>
    <Headphones x={172} y={150} scale={.88}/>
  </svg>;
}

export function Spiral({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return <path transform={`translate(${x} ${y})`} d="M6 62C-8 29 17 4 47 6c31 2 40 31 25 51-12 16-36 14-45-1-9-15 3-31 17-28 12 2 14 15 8 21-5 5-14 0-11-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>;
}

export function NightWindow() {
  return <svg aria-hidden="true" viewBox="0 0 620 365" className="night-art" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M61 280h504M96 301h430" stroke="#8092a8" opacity=".45"/>
    <path d="M136 277V51q0-29 29-29h252q29 0 29 29v226Z" fill="#172733" stroke="#8fa9ac" strokeWidth="2"/>
    <path d="M151 264V55q0-17 17-17h245q17 0 17 17v209Z" fill="#101d30" stroke="#7b94a2"/>
    <path d="M288 38v226M151 163h279" stroke="#66858e"/>
    <path d="M355 61a36 36 0 1 0 43 51 39 39 0 0 1-43-51Z" fill="#e8d8ad"/>
    <g fill="#a4c8c3"><circle cx="195" cy="76" r="2"/><circle cx="241" cy="132" r="2"/><circle cx="398" cy="65" r="2"/><circle cx="319" cy="137" r="2"/><circle cx="256" cy="60" r="1.5"/></g>
    <path d="M152 231q62-45 133-10t145 6v37H152Z" fill="#273e4b"/>
    <path d="M105 277h359v12H105Z" fill="#526d76" stroke="#9cb6b3"/>
    <path d="M424 278q0-40 34-40t34 40Z" fill="#91aeaa" stroke="#1b2f33" strokeWidth="2"/>
    <path d="M444 263h3m6 0h3m6 0h3" stroke="#223941" strokeWidth="2"/>
    <g stroke="#a1c9c3" opacity=".62"><path d="M434 235q23-24 48 0m-57-11q33-34 67 0m-78-11q44-45 88 0"/><path d="M26 331h39l10-18 11 31 13-43 15 53 16-32 12 9 20-12 12 18 14-13 17 7q20-9 40 0t40 0q14-5 28 0t28 0h153"/></g>
  </svg>;
}

export function Paperwork() {
  return <svg aria-hidden="true" viewBox="0 0 450 270">
    <g {...stroke}>
      <g transform="translate(188 16) rotate(9)"><rect width="171" height="227" rx="4" fill="var(--surface)"/><path d="M18 28h59M18 42h95M18 75h130m-130 17h130m-130 17h130m-130 17h108m-108 34h130m-130 17h97" opacity=".48"/><path d="M19 203q19-32 22-5 9-12 23-7" fill="none" stroke="var(--left-ear)"/></g>
      <g transform="translate(55 68) rotate(-13)"><rect width="177" height="102" rx="12" fill="var(--art-sage)"/><path d="M0 22h177v20H0Z" fill="var(--art-teal)"/><path d="M18 65h100m-100 14h57"/></g>
      <g transform="translate(33 150) rotate(7)"><rect width="177" height="103" rx="12" fill="var(--art-sand)"/><rect x="19" y="19" width="39" height="30" rx="6" fill="#c3a46f"/><path d="M19 34h39m-20-14v28m-19 24h102m-102 14h76"/></g>
      <g transform="translate(276 119) rotate(-13)"><path d="M0 0h99v118l-10-7-10 7-10-7-10 7-10-7-10 7-10-7-10 7-10-7-9 7Z" fill="var(--art-light)"/><path d="M13 24h72M13 40h72M13 57h72M13 80h72" opacity=".47"/></g>
    </g>
  </svg>;
}

export function EarProfile({ variant }: { variant: number }) {
  return <svg aria-hidden="true" viewBox="0 0 155 172" className="ear-profile">
    <path d="M18 164q32-12 35-53-22-3-23-20l-12-8 15-19C34 27 58 11 90 16c31 5 46 27 44 60-2 31-17 53-8 86" fill="var(--art-sand)" {...stroke}/>
    <path d="M72 65q2-28 24-27c30 2 28 28 16 48-8 14-5 28-20 36-15 8-24-3-18-15l4-10q-14-2-13-12 0-8 8-9" fill="var(--art-skin)" {...stroke}/>
    <path d="M78 72q3-23 20-20 17 3 10 20l-13 17q10 12-2 21m-13-31q16-11 20 3" fill="none" {...stroke}/>
    <g fill="var(--art-teal)" {...stroke}>
      {variant === 0 && <circle cx="91" cy="89" r="2.4"/>}
      {variant === 1 && <path d="M84 87q6-7 11 0l-1 6-8 2Z"/>}
      {variant === 2 && <path d="M77 86q7-11 18-6l3 12-7 8-11-4Z"/>}
      {variant >= 3 && <><path d={variant === 3 ? 'M109 41q14 0 19 14l-1 22q-3 7-9 3l3-18q-4-11-14-14Z' : 'M101 40q23-8 31 13l1 29q-4 12-15 3l3-22q-3-12-18-12Z'}/><path d="M108 43q-13-8-25 6-11 13 2 35" fill="none"/><ellipse cx="87" cy="89" rx={variant === 3 ? 4 : 8} ry="6"/></>}
    </g>
  </svg>;
}

export function AidDevice({ variant }: { variant: number }) {
  return <svg aria-hidden="true" viewBox="0 0 105 72" style={{ width: '27.78mm', maxWidth: '100%' }} {...stroke}>
    <g fill="var(--art-teal)">
      {variant < 0 ? null : variant < 3 ? <path d={['M20 32q10-5 14 1l-2 9-10 1Z','M19 28q15-8 22 3l-2 12-15 2Z','M15 26q19-9 32 1l-3 16-11 8-15-6Z'][variant]}/> : <><path d={variant === 3 ? 'M27 20q13-3 16 8v23q-3 6-11 3l-8-8Z' : 'M22 17q17-7 23 9l2 25q-5 10-17 6l-9-8Z'}/><path d="M34 17q-15-11-24 5t4 17" fill="none"/></>}
    </g>
    <circle cx="77" cy="36" r="18.9" fill="var(--sand)" strokeDasharray="2 3"/>
  </svg>;
}

/** One compartment of the dispensing tray, seen from above: a pair of aids, a charging case, or a card of wax guards. */
export function TrayWell({ variant }: { variant: number }) {
  return <svg aria-hidden="true" viewBox="0 0 280 117" {...stroke}>
    {variant === 0 && <g fill="var(--art-teal)" transform="translate(-20 -18)"><path d="M127 54q23-14 35 9l4 36q-10 16-25 5l-14-28Zm46 1q23-14 35 9l4 36q-10 16-25 5l-14-28Z"/><path d="M136 52q-17-20-33-3v23m78-22q-11-15-22-10" fill="none"/></g>}
    {variant === 1 && <g fill="var(--art-teal)" transform="translate(-310 -18)"><rect x="397" y="46" width="106" height="65" rx="19"/><path d="M398 72h104m-59 17h14" stroke="var(--art-light)"/><circle cx="450" cy="58" r="3" fill="var(--art-light)" stroke="none"/></g>}
    {variant === 2 && <g transform="translate(-600 -18)"><rect x="690" y="42" width="95" height="70" rx="12" fill="var(--art-sand)"/>
      {[709, 728, 747, 766].map(x => <g key={x}><circle cx={x} cy="65" r="5" fill="var(--art-teal)"/><circle cx={x} cy="88" r="5" fill="var(--art-teal)"/></g>)}</g>}
  </svg>;
}

export function ClipboardArt({ lost = false }: { lost?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 450 270">
    <g transform={lost ? 'translate(69 16) rotate(-6 150 120)' : 'translate(136 10) rotate(8 85 110)'} {...stroke}>
      <rect x="0" y="18" width={lost ? 250 : 171} height="219" rx="11" fill="var(--art-sage)"/>
      <rect x="12" y="30" width={lost ? 226 : 147} height="193" rx="3" fill="var(--surface)"/>
      <rect x={lost ? 91 : 43} y="8" width="85" height="35" rx="9" fill="var(--art-sand)"/>
      <path d={lost ? 'M26 65h195m-195 25h195m-195 25h195m-195 25h195m-195 25h195m-195 25h195M44 51v159m35-159v159m35-159v159m35-159v159m35-159v159m35-159v159' : 'M53 74h87m-87 28h87m-87 28h87m-87 28h87m-87 28h87M24 70l5 6 11-13m-16 35 5 6 11-13m-16 35 5 6 11-13m-16 35 5 6 11-13m-16 35 5 6 11-13'} fill="none" stroke="var(--art-teal)" opacity=".65"/>
    </g>
    {lost && <g color="var(--art-teal)"><Headphones x={284} y={106} scale={.82}/><circle cx="345" cy="38" r="13" fill="none" stroke="var(--right-ear)" strokeWidth="4"/><path d="m373 53 22 21m0-21-22 21" stroke="var(--left-ear)" strokeWidth="4"/><Spiral x={9} y={182}/></g>}
  </svg>;
}

export function ChecksArt() {
  return <svg aria-hidden="true" viewBox="0 0 450 270"><g fill="none" stroke="var(--art-teal)" opacity=".4"><circle cx="205" cy="122" r="65"/><circle cx="205" cy="122" r="100"/><circle cx="205" cy="122" r="133"/></g><Headphones x={107} y={56} scale={1.37}/><g transform="translate(318 44) rotate(25)" {...stroke} fill="var(--art-sand)"><path d="M0 0h10v64q0 19 15 19t15-19V0h10v66q0 23-20 28v53H20V94Q0 89 0 66Z"/></g></svg>;
}

export function OctaveRule() {
  return <div className="octave-rule" aria-hidden="true"><i/><i/><i/><i/><i/><i/><b/></div>;
}

export type IconName = 'ear' | 'headphones' | 'otoscope' | 'fork' | 'wax' | 'charge' | 'stream' | 'loop' | 'step' | 'clock' | 'calendar' | 'card' | 'shield' | 'moon' | 'ripple';
const icons: Record<IconName, ReactNode> = {
  ear: <path d="M5 10a7 7 0 1 1 13 4c-2 3-4 3-5 6a3 3 0 0 1-6-1m2-8a3 3 0 1 1 6 1l-3 3"/>,
  headphones: <path d="M4 13V10a8 8 0 0 1 16 0v3M4 12h4v9H6a2 2 0 0 1-2-2Zm16 0h-4v9h2a2 2 0 0 0 2-2Z"/>,
  otoscope: <path d="m3 4 7 2v7L3 15V4Zm7 3h4l4 3-4 2h-4m2 1 4 8h4l-3-9"/>,
  fork: <path d="M7 3v7a5 5 0 0 0 10 0V3m-5 12v7"/>,
  wax: <><path d="M4 8c5 0 7 3 7 7h9M4 4c6 0 10 2 12 6"/><path d="M18 15q6 6 0 7-5-1 0-7Z"/></>,
  charge: <><rect x="3" y="6" width="18" height="13" rx="4"/><path d="M3 11h18m-8 1-3 3h4l-2 3"/></>,
  stream: <path d="M10 3H4v18h6V3Zm3 5q6 4 0 8m3-11q10 7 0 14"/>,
  loop: <path d="M3 10a6 6 0 1 1 11 4l-4 5a3 3 0 0 1-5-1m2-6q-1-6 3-5m6 9h6m-3 0v6"/>,
  step: <path d="M2 18h4L18 9h4M2 21h20M10 6h7m0 0-3-3m3 3-3 3"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18m-13 5h2m4 0h2"/></>,
  card: <><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h5"/></>,
  shield: <path d="m12 2 8 4v7q-1 6-8 9-7-3-8-9V6Zm-4 10 3 3 5-6"/>,
  moon: <path d="M19 15A8 8 0 0 1 9 4a9 9 0 1 0 10 11Z"/>,
  ripple: <><circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="9"/></>,
};
export function Icon({ name }: { name: IconName }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}

export type DecorKind = 'ripples' | 'spiral' | 'trace' | 'booth';

/** Large background motifs that sit behind a section's content. Decorative only, no text. */
export function Decor({ kind, className = '' }: { kind: DecorKind; className?: string }) {
  const cls = `decor decor-${kind} ${className}`;
  if (kind === 'booth') return <div aria-hidden="true" className={cls}/>;
  if (kind === 'spiral') return <svg aria-hidden="true" className={cls} viewBox="-6 -4 92 84" fill="none"><Spiral/><path d="M-2 66C-20 24 12-6 48-2" stroke="currentColor" strokeWidth=".8" strokeDasharray="2 4" strokeLinecap="round"/></svg>;
  if (kind === 'ripples') return <svg aria-hidden="true" className={cls} viewBox="0 0 600 600" fill="none" stroke="currentColor">
    {[48, 104, 162, 222, 284].map((r, i) => <circle key={r} cx="300" cy="300" r={r} strokeWidth={i === 0 ? 2.5 : 1.2} strokeDasharray={i === 4 ? '3 9' : undefined}/>)}
  </svg>;
  const right = [14, 18, 26, 40, 58, 66];
  const left = [8, 12, 20, 32, 50, 60];
  return <svg aria-hidden="true" className={cls} viewBox="0 0 960 330" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${60 + i * 168} 10v310`} strokeWidth=".8" strokeDasharray="2 7"/>)}
    <g stroke="var(--right-ear)" strokeWidth="2.2"><polyline points={right.map((db, i) => `${60 + i * 168},${db * 4.4}`).join(' ')}/>{right.map((db, i) => <circle key={i} cx={60 + i * 168} cy={db * 4.4} r="10" fill="var(--bg)"/>)}</g>
    <g stroke="var(--left-ear)" strokeWidth="2.2"><polyline points={left.map((db, i) => `${60 + i * 168},${db * 4.4 + 20}`).join(' ')} strokeDasharray="7 7"/>{left.map((db, i) => <path key={i} d={`M${52 + i * 168} ${db * 4.4 + 12}l16 16m0-16-16 16`}/>)}</g>
  </svg>;
}

/** A short pair of audiogram markers used above section headings. */
export function Markers() {
  return <svg aria-hidden="true" className="markers" viewBox="0 0 64 18" width="64" height="18" fill="none" strokeLinecap="round">
    <path d="M1 9h62" stroke="var(--rule)" strokeDasharray="1 5"/>
    <path d="M10 6 32 9l22 5" stroke="var(--art-teal)" strokeWidth="1.2"/>
    <circle cx="10" cy="6" r="4.5" stroke="var(--right-ear)" strokeWidth="2" fill="var(--bg)"/>
    <path d="m28 5 8 8m0-8-8 8" stroke="var(--left-ear)" strokeWidth="2"/>
    <circle cx="54" cy="14" r="2.5" fill="var(--art-teal)"/>
  </svg>;
}
