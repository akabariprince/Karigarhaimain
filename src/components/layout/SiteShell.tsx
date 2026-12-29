import { ArrowUp } from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../lib/cn';
import { WhatsAppMark } from '../shared/WhatsAppMark';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

type SiteShellProps = {
  children: ReactNode;
};

const floatingButton =
  'fixed bottom-4 z-[140] grid h-12 w-12 place-items-center rounded-full text-white shadow-lift transition duration-300 ease-smooth hover:-translate-y-1 sm:bottom-6';

export function SiteShell({ children }: SiteShellProps) {
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    // overflow-x-clip (not hidden) keeps position: sticky working inside pages.
    <div className="relative isolate overflow-x-clip">
      <a
        href="#main"
        className="fixed left-4 top-3 z-[200] -translate-y-20 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        {t.nav.skipToContent}
      </a>
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[44rem] bg-gradient-to-b from-brand-100/70 via-brand-50/60 to-transparent" />
      <Navbar />
      <main id="main" tabIndex={-1} className="relative z-0 outline-none">
        {children}
      </main>
      <Footer />
      <a
        href="https://wa.me/919099807800"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp support"
        title="WhatsApp support"
        className={cn(floatingButton, 'left-4 bg-emerald-600 hover:bg-emerald-700 sm:left-6')}
      >
        <WhatsAppMark className="h-6 w-6" />
      </a>
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Move to top"
        className={cn(
          floatingButton,
          'right-4 bg-brand-500 hover:bg-brand-600 sm:right-6',
          !visible && 'pointer-events-none invisible translate-y-4 opacity-0',
        )}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}
