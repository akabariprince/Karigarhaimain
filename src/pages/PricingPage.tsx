import { CalendarDays, Clock3, FileCheck2, MessagesSquare, Tag, WalletCards } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CtaBand,
  ctaPrimary,
  ctaSecondary,
  Feature,
  Page,
  PageHero,
  revealDelay,
  Section,
} from '../components/page/PageParts';
import { SectionHeading } from '../components/section/SectionHeading';
import { Button } from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';
import { WEB_APP_URL } from '../data/links';

const modes = [
  [Tag, 'Fixed Price', 'Best for well-defined repairs like fan installation, tap replacement, or AC servicing.'],
  [Clock3, 'Hourly Rate', 'Ideal for troubleshooting short circuits, diagnostics, or flexible small tasks.'],
  [CalendarDays, 'Daily Rate', 'Built for painting, carpentry, masonry, or multi-day home renovation work.'],
] as const;

export default function PricingPage() {
  const { t } = useLanguage();

  return (
    <Page>
      <PageHero
        eyebrow={t.pages.pricing.eyebrow}
        title={t.pages.pricing.title}
        description={t.pages.pricing.desc}
        visual={<SampleQuote />}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href={WEB_APP_URL} target="_blank" rel="noreferrer">
              {t.ui.postRequest}
            </a>
          </Button>
          <Button asChild variant="ghost">
            <Link to="/services">{t.ui.viewAll}</Link>
          </Button>
        </div>
      </PageHero>

      <Section tone="panel">
        <div data-reveal>
          <SectionHeading eyebrow="Budget styles" title="Choose how you want to pay" />
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-7">
          {modes.map(([Icon, title, copy], index) => (
            <li
              key={title}
              data-reveal
              style={revealDelay(index)}
              className="group relative overflow-hidden rounded-3xl bg-brand-50 p-6 transition-colors duration-300 hover:bg-brand-100 sm:p-8"
            >
              <Icon
                aria-hidden="true"
                className="h-12 w-12 stroke-[1.25] text-brand-500 transition-transform duration-500 ease-smooth group-hover:-translate-y-1"
              />
              <h3 className="mt-10 font-display text-2xl font-semibold tracking-[-0.03em] text-text">{title}</h3>
              <p className="mt-2 text-base leading-7 text-muted">{copy}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div data-reveal>
          <SectionHeading eyebrow="No surprises" title="What happens to the price after you post" />
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-3 lg:gap-14">
          {(
            [
              [MessagesSquare, 'Negotiate first', 'Ask for revised pricing or terms, or chat with the provider, before you accept a quote.'],
              [WalletCards, 'Approve extras', 'The provider sends item details and cost for extra materials. You approve or decline each one.'],
              [FileCheck2, 'Get it in writing', 'Every paid booking generates an itemized invoice, ready to print or save as PDF.'],
            ] as const
          ).map(([icon, title, copy], index) => (
            <div key={title} data-reveal style={revealDelay(index)}>
              <Feature icon={icon} title={title} copy={copy} />
            </div>
          ))}
        </div>
      </Section>

      <CtaBand title="See what your job would cost" copy="Post a request with photos and compare itemized bids from karigars nearby.">
        <Button asChild variant="ghost" size="lg" className={ctaPrimary}>
          <a href={WEB_APP_URL} target="_blank" rel="noreferrer">
            {t.ui.postRequest}
          </a>
        </Button>
        <Button asChild variant="outline" size="lg" className={ctaSecondary}>
          <Link to="/faq">{t.ui.allFaqs}</Link>
        </Button>
      </CtaBand>
    </Page>
  );
}

function SampleQuote() {
  const rows = [
    ['Labor Cost', '₹650'],
    ['Inspection / Visiting Fee', '₹200'],
    ['Service Warranty', '30 Days'],
  ];
  return (
    <div className="rounded-[2rem] bg-gradient-to-br from-brand-200 to-brand-100 p-5 sm:rounded-[2.5rem] sm:p-12">
      <div className="mx-auto max-w-md rounded-3xl bg-panel p-6 shadow-lift sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted">Sample Quote Breakdown</p>
            <p className="mt-1 font-display text-xl font-semibold tracking-[-0.02em]">AC Servicing &amp; Check</p>
          </div>
          <span className="shrink-0 rounded-full bg-brand-100 px-3 py-1.5 text-[0.8125rem] font-semibold text-brand-600">
            Paid · PDF Ready
          </span>
        </div>
        <dl className="mt-6 divide-y divide-line border-y border-line text-base">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-3.5">
              <dt className="text-muted">{label}</dt>
              <dd className="font-semibold text-text">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex items-baseline justify-between">
          <span className="font-display text-lg font-semibold">Total Quote</span>
          <span className="font-display text-4xl font-semibold tracking-[-0.04em] text-brand-600">₹850</span>
        </div>
      </div>
    </div>
  );
}
