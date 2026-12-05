import { useState, type ReactNode } from 'react';
import type { NavigateOptions, PageRoute } from '../types/navigation';

interface LayoutProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, options?: NavigateOptions) => void;
  children: ReactNode;
}

const NAV_ITEMS: Array<{ route: PageRoute; label: string; href: string }> = [
  { route: 'home', label: 'Home', href: '/' },
  { route: 'about', label: 'About', href: '/about' },
  { route: 'programs', label: 'Programs', href: '/programs' },
  { route: 'contact', label: 'Contact', href: '/contact' },
];

export function Layout({ activeRoute, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
    options?: NavigateOptions
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route, options);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Top Utility Strip */}
      <div className="bg-light-primary text-light-on-primary py-2 px-4 text-center">
        <p className="font-body text-body-sm">
          2026 Monsoon Fellowship applications open · Shivamogga &amp; Mysuru field studios
        </p>
      </div>

      {/* Main Navigation Header */}
      <header className="bg-light-surface border-b border-light-outline-variant sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
          >
            <span className="w-9 h-9 rounded-DEFAULT bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                foundation
              </span>
            </span>
            <span className="font-headline text-title-lg text-light-on-surface whitespace-nowrap">
              Malnad Studio
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, item.route)}
                  className={
                    isActive
                      ? 'font-label text-label-lg text-light-primary border-b-2 border-accent pb-1 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary'
                      : 'font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary'
                  }
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Partner with us</span>
            </a>
          </div>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden border-t border-light-outline-variant bg-light-surface px-4 py-4"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, item.route)}
                    className={
                      isActive
                        ? 'font-label text-label-lg text-light-primary py-2 whitespace-nowrap'
                        : 'font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-2 whitespace-nowrap'
                    }
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap"
              >
                Partner with us
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Shared Footer */}
      <footer className="mt-auto bg-light-surface-container-low border-t border-light-outline-variant py-10 px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-sm bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  foundation
                </span>
              </span>
              <span className="font-headline text-title-md text-light-on-surface">
                Malnad Studio
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              © 2026 Malnad Studio. Built in Karnataka.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.route}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.route)}
                className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/programs"
              onClick={(e) => handleNavClick(e, 'programs')}
              aria-label="Explore studio programs and updates"
              className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-primary hover:border-light-outline transition-colors duration-state-change ease-state-change flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                public
              </span>
            </a>
            <a
              href="/about"
              onClick={(e) => handleNavClick(e, 'about')}
              aria-label="Field craft story"
              className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-primary hover:border-light-outline transition-colors duration-state-change ease-state-change flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                photo_camera
              </span>
            </a>
            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              aria-label="Email Malnad Studio"
              className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-primary hover:border-light-outline transition-colors duration-state-change ease-state-change flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                mail
              </span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
