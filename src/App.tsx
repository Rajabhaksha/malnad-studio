import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProgramsPage } from './pages/ProgramsPage';
import type { NavigateOptions, PageRoute } from './types/navigation';

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  about: '/about',
  programs: '/programs',
  contact: '/contact',
};

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Malnad Studio — Architecture Rooted in Community Craft',
  about: 'About — Malnad Studio',
  programs: 'Programs — Malnad Studio',
  contact: 'Contact — Malnad Studio',
};

function parseRouteFromPathname(pathname: string): PageRoute {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (normalized === '/about' || normalized.endsWith('/about.html')) return 'about';
  if (normalized === '/programs' || normalized.endsWith('/programs.html')) return 'programs';
  if (normalized === '/contact' || normalized.endsWith('/contact.html')) return 'contact';
  return 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() =>
    parseRouteFromPathname(window.location.pathname)
  );
  const [inquirySubject, setInquirySubject] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title = PAGE_TITLES[activeRoute];
  }, [activeRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setActiveRoute(parseRouteFromPathname(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((route: PageRoute, options?: NavigateOptions) => {
    if (options?.inquirySubject) {
      setInquirySubject(options.inquirySubject);
    }
    const targetPath = ROUTE_PATHS[route];
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <Layout activeRoute={activeRoute} onNavigate={handleNavigate}>
      {activeRoute === 'home' && <HomePage onNavigate={handleNavigate} />}
      {activeRoute === 'about' && <AboutPage />}
      {activeRoute === 'programs' && <ProgramsPage onNavigate={handleNavigate} />}
      {activeRoute === 'contact' && (
        <ContactPage
          initialSubject={inquirySubject}
          onClearInitialSubject={() => setInquirySubject(undefined)}
        />
      )}
    </Layout>
  );
}
