import { type ComponentType, Suspense, lazy, useEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { SiteShell } from './components/layout/SiteShell';
import { Seo } from './components/seo/Seo';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { routeGroups } from './data/routes';
import { useLenis } from './hooks/useLenis';
import HomePage from './pages/HomePage';

const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));

const pages: Record<string, ComponentType> = {
  '/how-it-works': lazy(() => import('./pages/HowItWorksPage')),
  '/services': lazy(() => import('./pages/ServicesPage')),
  '/for-professionals': lazy(() => import('./pages/ProfessionalsPage')),
  '/about': lazy(() => import('./pages/AboutPage')),
  '/trust-and-safety': lazy(() => import('./pages/TrustSafetyPage')),
  '/faq': lazy(() => import('./pages/FaqPage')),
  '/pricing': lazy(() => import('./pages/PricingPage')),
  '/blog': lazy(() => import('./pages/BlogPage')),
  '/contact': lazy(() => import('./pages/ContactPage')),
  '/privacy-policy': LegalPage,
  '/terms-of-service': LegalPage,
  '/cookie-policy': LegalPage,
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/for-customers" element={<Navigate to="/services" replace />} />
      <Route path="/for-providers" element={<Navigate to="/for-professionals" replace />} />
      <Route path="/safety-verification" element={<Navigate to="/trust-and-safety" replace />} />
      <Route path="/terms" element={<Navigate to="/terms-of-service" replace />} />
      <Route path="/cookies-policy" element={<Navigate to="/cookie-policy" replace />} />
      <Route path="/refund-policy" element={<Navigate to="/terms-of-service" replace />} />
      <Route path="/support" element={<Navigate to="/contact" replace />} />
      <Route path="/careers" element={<Navigate to="/about" replace />} />
      {routeGroups.map(({ path }) => {
        const PageComponent = pages[path] ?? NotFoundPage;
        return <Route key={path} path={path} element={<PageComponent />} />;
      })}
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function AppLoader() {
  return (
    <div className="fixed inset-0 z-[200] grid place-items-center bg-bg text-text">
      <div className="relative flex flex-col items-center gap-6">
        <div className="space-y-1 text-center">
          <p className="font-display text-2xl font-semibold tracking-[0.03em] sm:text-3xl">
            <span className="text-text">Karigar</span>
            <span className="text-brand-500">Hai</span>
          </p>
          <div className="mx-auto h-1.5 w-36 overflow-hidden rounded-full bg-brand-100 sm:w-44">
            <div className="h-full w-full animate-shimmer rounded-full bg-gradient-to-r from-brand-300 via-brand-500 to-warm" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const legalPages = new Set(['/privacy-policy', '/terms-of-service', '/cookie-policy']);
  const noPageMotion = legalPages.has(location.pathname);
  const knownPaths = new Set([
    '/',
    '/home',
    '/for-customers',
    '/for-providers',
    '/safety-verification',
    '/terms',
    '/cookies-policy',
    '/refund-policy',
    '/support',
    '/careers',
    ...routeGroups.map((route) => route.path),
  ]);
  const isKnownPath = knownPaths.has(location.pathname);

  useLenis();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  // Animate route changes only, so the first paint is never held back by an entrance.
  const initialPath = useRef(location.pathname);
  const animatePage = !noPageMotion && location.pathname !== initialPath.current;

  return (
    <div className="min-h-screen bg-bg text-text antialiased">
      <Seo noindex={!isKnownPath} />
      <ScrollProgress />
      <SiteShell>
        <div key={location.pathname} className={animatePage ? 'min-h-screen animate-rise' : 'min-h-screen'}>
          <Suspense fallback={<AppLoader />}>
            <AppRoutes />
          </Suspense>
        </div>
      </SiteShell>
    </div>
  );
}
