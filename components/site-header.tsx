import { DarkModeToggle } from 'jamstacks';
import { navigation } from '../content/navigation';
import { site } from '../lib/site';
import { Mark } from './art';
import { AppointmentLink } from './clinic';
import { MobileNav } from './mobile-nav';
import { SiteLink } from './site-link';

export function Wordmark() {
  return <SiteLink href="/" className="wordmark min-w-0 xl:shrink"><Mark/><span>{site.name}</span></SiteLink>;
}

// Sized like the menu button for a full 48px tap target, but borderless so it stays quiet in the header.
const headerTheme = { width: '3rem', height: '3rem', borderColor: 'transparent', borderRadius: '.35rem' };

export function SiteHeader() {
  const links = navigation.map(({ href, label }) => <SiteLink key={href} href={href} className="py-2 font-bold" markCurrent="page">{label}</SiteLink>);
  return <header className="site-header relative z-10 bg-surface">
    <div className="wrap grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-3 gap-y-2 py-2 xl:flex xl:min-h-[5.45rem] xl:gap-x-7 xl:py-3">
      <Wordmark/>
      <nav className="hidden shrink-0 gap-x-5 xl:mx-auto xl:flex" aria-label="Main">{links}</nav>
      <DarkModeToggle className="header-theme" style={headerTheme}/>
      <MobileNav>{links}</MobileNav>
      <div className="header-action col-span-3 grid shrink-0 sm:block xl:col-span-1"><AppointmentLink/></div>
    </div>
  </header>;
}
