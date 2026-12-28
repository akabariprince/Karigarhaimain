import type { ComponentType } from 'react';
import { ArrowUpRight, Mail, PhoneCall, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { WhatsAppMark } from '../shared/WhatsAppMark';

export function Footer() {
  const { t } = useLanguage();

  const footerLinks = {
    [t.footer.company]: [
      [t.nav.about, '/about'],
      [t.nav.howItWorks, '/how-it-works'],
      [t.nav.services, '/services'],
      [t.nav.blog, '/blog'],
    ],
    [t.footer.users]: [
      [t.nav.contact, '/contact'],
      [t.nav.forProfessionals, '/for-professionals'],
      [t.nav.pricing, '/pricing'],
      [t.nav.trustAndSafety, '/trust-and-safety'],
      [t.nav.faq, '/faq'],
    ],
    [t.footer.legal]: [
      ['Terms', '/terms-of-service'],
      ['Privacy', '/privacy-policy'],
      ['Cookies', '/cookie-policy'],
    ],
  };
  return (
    <footer className="relative mt-12 border-t border-line bg-panel/60 sm:mt-20 lg:mt-24">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div>
                <p className="font-display text-base font-semibold tracking-[0.04em]">
                  <span className="text-text">Karigar</span>
                  <span className="text-brand-500">Hai</span>
                </p>
              </div>
            </div>
            <p className="max-w-xl text-sm leading-7 text-muted">{t.footer.tagline}</p>
            <div className="flex flex-wrap gap-3">
              <IconButton href="mailto:hello@karigarhai.com" icon={Mail} label="hello@karigarhai.com" />
              <IconButton href="tel:+919099807800" icon={PhoneCall} label="+91 9099 807 800" />
              <IconButton href="https://wa.me/919099807800" icon={WhatsAppMark} label="WhatsApp" />
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group} className="space-y-4">
                <h3 className="font-display text-xs tracking-[0.28em] text-text">{group}</h3>
                <ul className="space-y-2 text-sm text-muted">
                  {links.map(([label, href]) => (
                    <li key={href}>
                      <Link className="inline-flex items-center gap-1 transition hover:text-text" to={href}>
                        {label} <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.madeIn}</p>
        </div>
      </div>
    </footer>
  );
}

type IconComponent = ComponentType<{ className?: string }>;

function IconButton({ href, icon: Icon, label }: { href: string; icon: IconComponent; label: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-sm text-text transition hover:-translate-y-0.5 hover:shadow-soft"
    >
      <Icon className="h-4 w-4" />
      {label}
    </a>
  );
}
