import type { ComponentType } from 'react';
import { ArrowUpRight, Mail, PhoneCall, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useCategories } from '../../hooks/useCategories';
import {
  PLAY_STORE_URL,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
  SUPPORT_TEL,
  WEB_APP_URL,
  WHATSAPP_URL,
} from '../../data/links';
import { WhatsAppMark } from '../shared/WhatsAppMark';

const linkClass =
  'inline-block py-2 text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-white';

export function Footer() {
  const { t } = useLanguage();
  const { categories } = useCategories();

  const groups: [string, [string, string][]][] = [
    [
      t.footer.company,
      [
        [t.nav.about, '/about'],
        [t.nav.howItWorks, '/how-it-works'],
        [t.nav.services, '/services'],
        [t.nav.blog, '/blog'],
      ],
    ],
    [
      t.footer.users,
      [
        [t.nav.contact, '/contact'],
        [t.nav.forProfessionals, '/for-professionals'],
        [t.nav.pricing, '/pricing'],
        [t.nav.trustAndSafety, '/trust-and-safety'],
        [t.nav.faq, '/faq'],
      ],
    ],
    [
      t.footer.legal,
      [
        ['Terms', '/terms-of-service'],
        ['Privacy', '/privacy-policy'],
        ['Cookies', '/cookie-policy'],
      ],
    ],
  ];

  if (categories?.length) {
    groups.unshift([
      t.home.catEyebrow,
      categories
        .slice(0, 5)
        .map((category) => [category.name, `/services?q=${encodeURIComponent(category.name)}`]),
    ]);
  }

  return (
    <footer className="bg-brand-600 text-white">
      {/* Extra bottom padding below xl keeps the floating buttons clear of the copyright line. */}
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-5 lg:px-8 lg:pt-20 xl:pb-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <p className="font-display text-3xl font-bold tracking-[-0.03em]">
              Karigar<span className="text-brand-300">Hai</span>
            </p>
            <p className="mt-4 max-w-md text-base leading-7 text-white/80">{t.footer.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-brand-600 transition duration-200 hover:-translate-y-0.5 hover:bg-brand-50 focus-visible:outline-white"
              >
                <Play className="h-4 w-4 fill-current" />
                {t.nav.downloadApp}
              </a>
              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 px-5 text-sm font-semibold transition hover:border-white hover:bg-white/10 focus-visible:outline-white"
              >
                {t.home.openWebApp}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-4">
            {groups.map(([group, links]) => (
              <div key={group}>
                <h2 className="font-display text-sm font-semibold">{group}</h2>
                <ul className="mt-3 text-sm">
                  {links.map(([label, href]) => (
                    <li key={href}>
                      <Link className={linkClass} to={href}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <ul className="mt-12 flex flex-col border-y border-white/15 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:py-3">
          <ContactLink href={`mailto:${SUPPORT_EMAIL}`} icon={Mail} label={SUPPORT_EMAIL} />
          <ContactLink href={SUPPORT_TEL} icon={PhoneCall} label={SUPPORT_PHONE} />
          <ContactLink href={WHATSAPP_URL} icon={WhatsAppMark} label="WhatsApp" />
        </ul>

        <div className="mt-6 flex flex-col gap-2 text-sm leading-6 text-white/75 md:flex-row md:items-center md:justify-between">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.madeIn}</p>
        </div>
      </div>
    </footer>
  );
}

type IconComponent = ComponentType<{ className?: string }>;

function ContactLink({ href, icon: Icon, label }: { href: string; icon: IconComponent; label: string }) {
  return (
    <li className="border-b border-white/15 last:border-0 sm:border-0">
      <a
        href={href}
        className="inline-flex min-h-[3rem] items-center gap-2.5 text-sm font-medium transition-colors hover:text-brand-200 focus-visible:outline-white"
      >
        <Icon className="h-4 w-4 text-brand-300" />
        {label}
      </a>
    </li>
  );
}
