import type { ReactNode } from 'react';
import { QuietRoom, Ripple, Wave } from './art';

function HeroSection({ children }: { children: ReactNode }) {
  return <section className="hero chart-paper printout printout-left edge-tear-b">
    <Ripple className="hero-ripples"/>
    <div className="hero-art"><QuietRoom/></div>
    <div className="wrap"><div className="hero-copy">{children}</div></div>
  </section>;
}
function Heading({ children }: { children: string }) {
  return <><h1 className={children.length > 55 ? 'hero-heading-long' : undefined}>{children}</h1><Wave/></>;
}
function Introduction({ children }: { children: string }) { return <p className="mt-3 max-w-lg sm:text-xl">{children}</p>; }
export const Hero = Object.assign(HeroSection, { Heading, Introduction });
