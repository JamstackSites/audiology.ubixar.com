import { ClipboardArt, Decor } from '../components/art';
import { SiteLink } from '../components/site-link';
import { homeLabel, navigation } from '../content/navigation';

export default function NotFound() {
  return <section className="chart-paper printout edge-tear-b decorated section-space"><Decor kind="ripples" className="decor-lost"/><Decor kind="spiral" className="decor-lost-spiral"/><div className="wrap grid justify-items-center text-center">
    <div className="w-full max-w-md"><ClipboardArt lost/></div>
    <h1>This page is out of range.</h1>
    <p className="mt-4">The page you're looking for isn't on our chart. Try one of these instead:</p>
    <ul className="o-list mt-5 justify-items-start text-left">
      <li><SiteLink className="text-link" href="/">{homeLabel}</SiteLink></li>
      {[navigation[0], navigation[3]].map(({ href, label }) => <li key={href}><SiteLink className="text-link" href={href}>{label}</SiteLink></li>)}
      <li><SiteLink className="text-link" href="/contact/">Contact the clinic</SiteLink></li>
    </ul>
  </div></section>;
}
