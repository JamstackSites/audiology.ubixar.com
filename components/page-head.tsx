import type { ReactNode } from 'react';
import { Decor, OctaveRule } from './art';

export function PageHead({ title, art, children, dusk = false }: { title: string; art: ReactNode; children: ReactNode; dusk?: boolean }) {
  return <section className={`page-head ${dusk ? 'night edge-wave-b' : 'chart-paper printout edge-tear-b'}`}>
    {!dusk && <Decor kind="trace" className="decor-head"/>}
    {dusk && <Decor kind="ripples" className="decor-head-ripples"/>}
    <div className="wrap grid items-center gap-4 pt-9 md:grid-cols-[7fr_5fr] md:py-12">
      <div><h1>{title}</h1><p className="mt-4 max-w-xl md:text-xl">{children}</p></div>
      <div className="page-head-art">{art}</div>
    </div>
    <div className={`wrap ${dusk ? 'pb-14' : 'pb-9'}`}><OctaveRule/></div>
  </section>;
}
