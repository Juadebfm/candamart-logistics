import { useEffect, useState, type ComponentProps } from 'react';
import { Icon } from '@iconify/react';
import { NavLink, useLocation } from 'react-router-dom';
import { twMerge } from 'tailwind-merge';

export const navigationGroups = [
  { title: 'Operations', links: [
    { label: 'Operations Overview', path: '/operations-overview', icon: 'lucide:layout-dashboard' },
    { label: 'Orders & Shipments', path: '/orders-&-shipments', icon: 'lucide:package' },
    { label: 'Delivery Planning', path: '/delivery-planning-workspace', icon: 'lucide:calendar' },
    { label: 'Pickup Management', path: '/pickup-overview', icon: 'lucide:map-pin' },
    { label: 'Route Optimization', path: '/route-planning-workspace', icon: 'lucide:route' },
    { label: 'Dispatch Management', path: '/dispatch-board', icon: 'lucide:send' },
    { label: 'Live Tracking', path: '/live-tracking-map', icon: 'lucide:activity' },
  ] },
  { title: 'Resources', links: [
    { label: 'Drivers', path: '/driver-directory', icon: 'lucide:user' },
    { label: 'Fleet Management', path: '/vehicle-directory', icon: 'lucide:truck' },
    { label: 'Weight & Dimensions', path: '/weight-catalogue', icon: 'lucide:scale' },
  ] },
  { title: 'Configuration', links: [
    { label: 'Delivery Zones', path: '/zone-management', icon: 'lucide:map' },
    { label: 'Delivery Pricing', path: '/pricing-rules', icon: 'lucide:credit-card' },
  ] },
  { title: 'Service Management', links: [
    { label: 'Delivery Exceptions', path: '/exception-management', icon: 'lucide:circle-alert' },
    { label: 'Returns & Reverse Logistics', path: '/returns-management', icon: 'lucide:refresh-cw' },
  ] },
  { title: 'Insights & System', links: [
    { label: 'Reports & Analytics', path: '/analytics-overview', icon: 'lucide:chart-bar' },
    { label: 'Notifications', path: '/notification-centre', icon: 'lucide:bell' },
    { label: 'Settings', path: '/logistics-settings', icon: 'lucide:settings' },
  ] },
] as const;

const authenticationPaths = new Set([
  '/', '/login', '/accept-invitation', '/account-setup', '/mfa-setup',
  '/mfa-verification', '/recovery-codes', '/forgot-password',
  '/check-your-email', '/reset-password', '/password-reset-successful',
  '/reset-link-no-longer-valid', '/session-expired', '/access-denied',
]);

export default function AppNavigation() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    setAccountOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open && !accountOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setAccountOpen(false);
      }
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [open, accountOpen]);

  if (authenticationPaths.has(pathname)) return null;

  return (
    <header className="relative z-50 border-b border-border bg-card">
      <div className="flex h-14 items-center justify-between gap-3 px-4">
        <span className="font-heading font-bold text-foreground">CADNA MART <span className="font-normal text-muted-foreground">Logistics</span></span>
        <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => { setAccountOpen(false); setOpen((value) => !value); }}
          aria-expanded={open}
          aria-controls="application-navigation-links"
          className="flex min-h-11 items-center gap-2 rounded-lg border border-border px-3 text-sm font-medium text-foreground hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Icon icon={open ? 'lucide:x' : 'lucide:menu'} aria-hidden="true" />
          Menu
        </button>
        <button
          type="button"
          onClick={() => { setOpen(false); setAccountOpen((value) => !value); }}
          aria-expanded={accountOpen}
          aria-controls="application-account-links"
          className="flex min-h-11 items-center gap-2 rounded-lg border border-border px-3 text-sm font-medium text-foreground hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Icon icon="lucide:circle-user-round" aria-hidden="true" />
          Account
        </button>
        </div>
      </div>
      {open && (
        <nav id="application-navigation-links" aria-label="Application navigation" className="absolute right-3 top-14 z-50 max-h-[min(70vh,38rem)] w-[min(22rem,calc(100vw-1.5rem))] overflow-y-auto rounded-xl border border-border bg-card p-3 shadow-theme">
          {navigationGroups.map((group) => (
            <div key={group.title} className="mb-3 last:mb-0">
              <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{group.title}</p>
              {group.links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) => `flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${isActive ? 'bg-secondary font-semibold text-secondary-foreground' : 'text-foreground'}`}
                >
                  <Icon icon={link.icon} className="text-lg" aria-hidden="true" />
                  {link.label}
                </NavLink>
              ))}
            </div>
          ))}
          <div className="border-t border-border pt-2">
            <NavLink to="/my-account" className="flex min-h-10 items-center rounded-lg px-3 text-sm text-foreground hover:bg-secondary">My Account</NavLink>
          </div>
        </nav>
      )}
      {accountOpen && (
        <nav id="application-account-links" aria-label="Account navigation" className="absolute right-3 top-14 z-50 w-48 rounded-xl border border-border bg-card p-2 shadow-theme">
          <NavLink to="/my-account" className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-secondary">My Account</NavLink>
          <NavLink to="/login" className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-secondary">Login screen</NavLink>
        </nav>
      )}
    </header>
  );
}

export function SharedSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card px-3 py-5 lg:flex" aria-label="Primary navigation">
      <nav className="space-y-4 overflow-y-auto">
        {navigationGroups.map((group) => (
          <div key={group.title}>
            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{group.title}</p>
            {group.links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${isActive ? 'bg-secondary font-semibold text-secondary-foreground' : 'text-muted-foreground'}`}
              >
                <Icon icon={link.icon} className="text-lg" aria-hidden="true" />
                <span>{link.label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}

export function PageHeader({ className, ...props }: ComponentProps<'header'>) {
  return (
    <header
      {...props}
      className={twMerge(
        'flex min-w-0 items-center border-b border-border bg-card max-sm:h-auto max-sm:flex-wrap max-sm:gap-3 max-sm:px-4 max-sm:py-3',
        className,
      )}
    />
  );
}
