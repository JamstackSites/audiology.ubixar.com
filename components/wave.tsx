'use client';

import { useEffect, useRef } from 'react';

/** The settling wave: busy on the left, calming to a flat line. With `wave-draw`, it draws itself once when scrolled into view. */
export function Wave({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const wave = ref.current;
    if (!wave || !wave.classList.contains('wave-draw') || !('IntersectionObserver' in window)) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || wave.getBoundingClientRect().top < innerHeight) return;
    wave.classList.add('wave-pending');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      wave.classList.replace('wave-pending', 'wave-play');
      observer.disconnect();
    }, { threshold: 1, rootMargin: '0px 0px -8% 0px' });
    observer.observe(wave);
    return () => observer.disconnect();
  }, []);
  return <svg ref={ref} className={`wave ${className}`} aria-hidden="true" viewBox="0 0 660 33" preserveAspectRatio="none"><path d="M0 16.5L4 6.0L8 4.6L12 13.0L16 23.7L20 28.5L24 24.2L28 14.4L32 6.6L36 5.8L40 12.2L44 21.1L48 26.7L52 25.7L56 19.3L60 11.5L64 6.9L68 7.9L72 13.5L76 20.4L80 25.0L84 25.1L88 20.9L92 14.8L96 9.8L100 8.1L104 10.3L108 15.1L112 20.3L116 23.6L120 23.8L124 21.1L128 16.7L132 12.4L136 9.9L140 10.0L144 12.5L148 16.2L152 19.9L156 22.2L160 22.4L164 20.7L168 17.7L172 14.5L176 12.1L180 11.2L184 11.9L188 14.0L192 16.6L196 19.1L200 20.6L204 21.0L208 20.1L212 18.3L216 16.2L220 14.3L224 13.1L228 12.8L232 13.4L236 14.8L240 16.4L244 17.9L248 19.0L252 19.5L256 19.2L260 18.4L264 17.2L268 16.0L272 15.0L276 14.4L280 14.3L284 14.6L288 15.2L292 16.1L296 16.9L300 17.6L304 18.0L308 18.1L312 17.9L316 17.4L320 16.9L324 16.4L328 15.9L332 15.6L336 15.5L340 15.6L344 15.8L348 16.1L352 16.4L356 16.7L360 16.8L364 16.9L368 17.0L372 16.9L376 16.8L380 16.7L384 16.5L388 16.5L392 16.4L396 16.4L400 16.4L404 16.4L408 16.5L412 16.5L416 16.5L420 16.5H660" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/></svg>;
}
