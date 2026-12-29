import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { languageOptions } from '../../data/translations';
import { cn } from '../../lib/cn';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.karigar.hai';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();

  const navItems = [
    { label: t.nav.howItWorks, href: '/how-it-works' },
    { label: t.nav.services, href: '/services' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.blog, href: '/blog' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const closeMenu = () => {
    setOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[150] border-b transition-[background-color,border-color,box-shadow] duration-300',
          scrolled ? 'border-line bg-panel/92 shadow-soft backdrop-blur-xl' : 'border-transparent',
        )}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center gap-3 px-4 sm:px-5 lg:px-8">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display text-[1.4rem] font-bold tracking-[-0.02em] sm:text-2xl"
          >
            <span className="text-text">Karigar</span>
            <span className="text-brand-500">Hai</span>
          </Link>

          <nav aria-label="Main" className="ml-4 hidden flex-1 items-center lg:flex xl:ml-8 xl:gap-1">
            {navItems.map((item) => (
              <NavLink key={item.href} href={item.href} active={location.pathname === item.href}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto hidden items-center gap-3 md:flex">
            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center rounded-full border border-line bg-panel p-1"
            >
              {languageOptions.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  lang={opt.code}
                  title={opt.label}
                  aria-label={opt.label}
                  aria-pressed={lang === opt.code}
                  onClick={() => setLang(opt.code)}
                  className={cn(
                    'h-8 min-w-[2.25rem] rounded-full px-2.5 text-xs font-semibold transition',
                    lang === opt.code ? 'bg-brand-500 text-white' : 'text-muted hover:text-text',
                  )}
                >
                  {opt.short}
                </button>
              ))}
            </div>
            <a
              className="inline-flex h-11 items-center whitespace-nowrap rounded-full border border-line bg-panel px-4 text-sm font-semibold text-text transition duration-200 ease-smooth hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-600"
              href="https://app.karigarhai.com/"
              target="_blank"
              rel="noreferrer"
            >
              {t.home.openWebApp}
            </a>
            <a
              className="inline-flex h-11 items-center whitespace-nowrap rounded-full bg-brand-500 px-5 text-sm font-semibold text-white transition duration-200 ease-smooth hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-lift active:scale-[0.98]"
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noreferrer"
            >
              {t.nav.downloadApp}
            </a>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-line bg-panel transition hover:border-brand-300 md:ml-0 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <MobileMenu open={open} onClose={closeMenu} />
    </>
  );
}

function NavLink({ href, active, children }: { href: string; active?: boolean; children: string }) {
  return (
    <Link
      to={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group relative whitespace-nowrap px-3 py-3 text-sm font-medium transition-colors xl:px-4',
        active ? 'text-brand-600' : 'text-muted hover:text-text',
      )}
    >
      {children}
      <span
        className={cn(
          'absolute inset-x-3 bottom-1.5 h-0.5 origin-left rounded-full bg-brand-500 transition-transform duration-300 ease-smooth xl:inset-x-4',
          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
        )}
      />
    </Link>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang, setLang, t } = useLanguage();
  const location = useLocation();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const mobileLinks = [
    { label: t.nav.howItWorks, href: '/how-it-works' },
    { label: t.nav.services, href: '/services' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.blog, href: '/blog' },
    { label: t.nav.forProfessionals, href: '/for-professionals' },
    { label: t.nav.pricing, href: '/pricing' },
    { label: t.nav.trustAndSafety, href: '/trust-and-safety' },
    { label: t.nav.faq, href: '/faq' },
    { label: t.nav.contact, href: '/contact' },
  ];

  // While open: lock page scroll, move focus in, and close on Escape or when the desktop nav takes over.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const close = () => onCloseRef.current();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    // The panel only becomes focusable once its visibility transition has started.
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus({ preventScroll: true }), 60);
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', close);
    return () => {
      window.clearTimeout(focusTimer);
      document.documentElement.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <div data-lenis-prevent className="lg:hidden">
      <div
        className={cn(
          'fixed inset-0 z-[160] bg-text/40 transition-opacity duration-300',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={onClose}
      />
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={cn(
          'fixed inset-y-0 right-0 z-[170] flex w-[88vw] max-w-sm flex-col overflow-y-auto overscroll-contain bg-panel px-5 pb-6 shadow-lift transition-[transform,visibility] duration-300 ease-smooth',
          open ? 'visible translate-x-0' : 'invisible translate-x-full',
        )}
      >
        <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
          <span className="font-display text-[1.4rem] font-bold tracking-[-0.02em]">
            <span className="text-text">Karigar</span>
            <span className="text-brand-500">Hai</span>
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-panel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div role="group" aria-label="Language selector" className="flex shrink-0 gap-1 rounded-full bg-brand-50 p-1">
          {languageOptions.map((opt) => (
            <button
              key={opt.code}
              type="button"
              lang={opt.code}
              aria-pressed={lang === opt.code}
              onClick={() => setLang(opt.code)}
              className={cn(
                'h-11 flex-1 rounded-full text-sm font-semibold transition',
                lang === opt.code ? 'bg-brand-500 text-white' : 'text-muted hover:text-text',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <nav aria-label="Mobile" className="mt-4">
          <ul className="divide-y divide-line">
            {mobileLinks.map((item) => {
              const active = location.pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'group flex min-h-[3.25rem] items-center justify-between py-2 text-base font-medium transition-colors hover:text-brand-600',
                      active ? 'text-brand-600' : 'text-text',
                    )}
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 text-brand-500 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto pt-6">
          <p className="mb-3 text-sm text-muted">Quick action</p>
          <div className="flex flex-col gap-2">
            <a
              href="https://app.karigarhai.com/"
              target="_blank"
              rel="noreferrer"
              onClick={onClose}
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-line bg-panel text-sm font-semibold text-text transition hover:border-brand-300"
            >
              {t.home.openWebApp}
            </a>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noreferrer"
              onClick={onClose}
            className="flex h-12 w-full items-center justify-center rounded-full bg-brand-500 px-4 text-sm font-semibold text-white transition hover:bg-brand-600 active:scale-[0.98]"
          >
            {t.nav.downloadApp}
          </a>
          </div>
        </div>
      </div>
    </div>
  );
}
