import { business, footerCredit, footerDescription } from '../content/business';
import { navigation } from '../content/navigation';
import { Decor, Icon, Quilt, Wave } from './art';
import { Address, EmailLink, PhoneLink } from './clinic';
import { HoursList } from './hours-list';
import { Wordmark } from './site-header';
import { SiteLink } from './site-link';

export function SiteFooter() {
  return <footer className="site-footer">
    <Wave className="wave-draw"/>
    <div className="quilt quilt-edge pb-7 pt-12">
      <Quilt/><Decor kind="ripples" className="decor-footer"/>
      <div className="wrap grid gap-8 md:grid-cols-[1fr_1.25fr_.7fr]">
        <div><Wordmark/><p className="mt-4 max-w-xs">{footerDescription}</p>
          {business.access.length > 0 && <div className="mt-4 flex gap-3 text-accent-ink">{business.access.filter(({ icon }) => icon === 'loop' || icon === 'step').slice(0, 2).map(({ icon, label }) => <span key={icon} title={label}><span className="sr-only">{label}</span><Icon name={icon}/></span>)}</div>}
        </div>
        <div className="grid content-start gap-2"><EmailLink/><PhoneLink/><Address/>{business.hours.length > 0 && <div className="footer-hours"><HoursList hours={business.hours}/></div>}</div>
        <div><nav className="grid gap-2" aria-label="Footer">
          {navigation.map(({ href, label }) => <SiteLink className="hover:underline" href={href} key={href}>{label}</SiteLink>)}
          <SiteLink href="/contact/">Contact</SiteLink>
        </nav></div>
      </div>
      <div className="wrap mt-8 border-t border-line pt-3 text-sm"><a href="https://jamstacks.net">{footerCredit}</a></div>
    </div>
  </footer>;
}
