import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { languageOptions } from '../../data/translations';
import { cn } from '../../lib/cn';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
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

  const navClass = useMemo(
    () =>
      cn(
        'fixed left-0 right-0 top-0 z-[150] transition-all duration-300',
        scrolled ? 'border-b border-line bg-panel/92 backdrop-blur-2xl' : 'bg-transparent',
      ),
    [scrolled],
  );

  return (
    <>
      <header className={navClass}>
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-4 lg:px-8">
          <Link to="/" className="group flex items-center gap-3">
            <div className="leading-tight">
              <p className="font-display text-xl font-semibold tracking-[0.02em] sm:text-2xl lg:text-2xl">
                <span className="text-text">Karigar</span>
                <span className="text-brand-500">Hai</span>
              </p>
            </div>
          </Link>

          <nav className="ml-8 hidden flex-1 items-center gap-1 xl:flex">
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
              className="inline-flex items-center rounded-full border border-line bg-panel/90 p-1 shadow-sm"
            >
              {languageOptions.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={cn(
                    'rounded-full px-2.5 py-1 text-xs font-medium transition',
                    lang === opt.code
                      ? 'bg-brand-500 text-white'
                      : 'text-muted hover:text-text',
                  )}
                >
                  {opt.short}
                </button>
              ))}
            </div>
            <a
              className="rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-medium text-white shadow-soft transition-transform hover:-translate-y-0.5"
              href="https://play.google.com/store/apps/details?id=com.karigar.hai"
              target="_blank"
              rel="noreferrer"
            >
              {t.nav.downloadApp}
            </a>
          </div>

          <button
            className={cn(
              'ml-auto grid h-11 w-11 place-items-center rounded-2xl border border-line bg-panel shadow-soft transition-opacity xl:hidden',
              open ? 'pointer-events-none opacity-0' : 'opacity-100',
            )}
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function NavLink({ href, active, children }: { href: string; active?: boolean; children: string }) {
  return (
    <Link
      to={href}
      className={cn(
        'rounded-full px-4 py-2 text-sm transition',
        active ? 'bg-panel text-text shadow-sm' : 'text-muted hover:bg-panel hover:text-text',
      )}
    >
      {children}
    </Link>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang, setLang, t } = useLanguage();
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

  return (
    <>
      <div
        className={cn('fixed inset-0 z-[110] bg-slate-950/20 backdrop-blur-sm transition-opacity xl:hidden', open ? 'opacity-100' : 'pointer-events-none opacity-0')}
        onClick={onClose}
      />
      <aside
        className={cn(
          'fixed right-0 top-0 z-[130] flex h-full w-[92vw] max-w-sm flex-col overflow-y-auto border-l border-white/40 bg-[linear-gradient(180deg,rgba(255,255,255,0.97),rgba(243,248,248,0.94))] p-5 shadow-[0_24px_80px_rgba(7,19,22,0.18)] backdrop-blur-[30px] transition-all duration-300 xl:hidden',
          open ? 'translate-x-0 opacity-100 visible' : 'translate-x-[calc(100%+24px)] opacity-0 invisible',
        )}
      >
        <div className="flex items-start justify-between gap-4 pr-12">
          <div className="min-w-0">
            <span className="block font-display text-xl font-semibold tracking-[0.02em] sm:text-2xl">
              <span className="text-text">Karigar</span>
              <span className="text-brand-500">Hai</span>
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/95 backdrop-blur-xl"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-4 flex items-center gap-1.5 rounded-2xl border border-line bg-white/90 p-1.5">
          {languageOptions.map((opt) => (
            <button
              key={opt.code}
              type="button"
              onClick={() => setLang(opt.code)}
              className={cn(
                'flex-1 rounded-xl py-2 text-xs font-medium transition',
                lang === opt.code
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'text-muted hover:text-text',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <div className="mt-4 space-y-2">
          {mobileLinks.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              onClick={onClose}
              className="flex items-center justify-between rounded-2xl border border-white/70 bg-white/92 px-4 py-3.5 text-sm font-medium text-text transition hover:-translate-y-0.5 hover:bg-white hover:shadow-soft"
            >
              {item.label}
              <ArrowRight className="h-4 w-4 text-brand-500" />
            </Link>
          ))}
        </div>
        <div className="mt-6 rounded-[1.5rem] border border-white/70 bg-white/92 p-4 backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.28em] text-muted">Quick action</p>
          <a
            href="https://play.google.com/store/apps/details?id=com.karigar.hai"
            target="_blank"
            rel="noreferrer"
            onClick={onClose}
            className="mt-3 inline-flex w-full items-center justify-center rounded-2xl bg-brand-500 px-4 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-brand-600"
          >
            {t.nav.downloadApp}
          </a>
        </div>
      </aside>
    </>
  );
}
