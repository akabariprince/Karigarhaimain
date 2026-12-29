import { Banknote, Gauge, KeyRound, ListChecks, MapPinned, RotateCcw, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProviderRadiusDemo } from '../components/home/ProviderRadiusDemo';
import {
  CtaBand,
  ctaPrimary,
  ctaSecondary,
  IconTile,
  Page,
  PageHero,
  Section,
} from '../components/page/PageParts';
import { SectionHeading } from '../components/section/SectionHeading';
import { AppShot } from '../components/shared/AppShot';
import { Button } from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';
import { PLAY_STORE_URL, WEB_APP_URL } from '../data/links';
import { providerOnboardingSteps } from '../data/pages';

const highlights = [
  [MapPinned, '5–50 KM Radius', 'Distance-tagged jobs (e.g. 3.7 km away)'],
  [Gauge, 'Dashboard Metrics', 'Nearby Jobs, Active Bids, Ongoing Jobs & Earnings'],
  [Banknote, 'Direct Bank Payouts', 'Withdraw earnings to your verified bank account'],
] as const;

const execution = [
  [Send, 'Send Bid', 'Include labor amount, inspection fee, duration, warranty & availability.'],
  [ListChecks, 'My Bids Tabs', 'Track Active, Accepted & Rejected bids with revision & negotiation history.'],
  [KeyRound, 'Start OTP & Progress', 'Enter customer’s 6-digit Start OTP on-site and log progress or material requests.'],
  [Banknote, 'Completion & Payout', 'Upload after-work photos; once approved, withdraw earnings to your bank.'],
] as const;

export default function ProfessionalsPage() {
  const { t } = useLanguage();

  return (
    <Page>
      <PageHero
        eyebrow={t.pages.professionals.eyebrow}
        title={t.pages.professionals.title}
        description={t.pages.professionals.desc}
        visual={
          <div className="relative h-[22rem] overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 to-brand-600 sm:h-[30rem] sm:rounded-[2.5rem]">
            <AppShot
              name="provider-home"
              priority
              sizes="270px"
              className="absolute left-[7%] top-10 w-[42%] max-w-[17rem] sm:left-[9%]"
            />
            <AppShot
              name="provider-bids"
              priority
              sizes="270px"
              className="absolute right-[7%] top-24 w-[42%] max-w-[17rem] sm:right-[9%] sm:top-32"
            />
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href={WEB_APP_URL} target="_blank" rel="noreferrer">
              {t.pages.professionals.cta1}
            </a>
          </Button>
          <Button asChild variant="ghost">
            <Link to="/trust-and-safety">{t.pages.professionals.cta2}</Link>
          </Button>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-5 sm:pb-20 lg:px-8">
        <ul
          data-reveal
          className="grid divide-y divide-line rounded-3xl border border-line bg-panel shadow-soft md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {highlights.map(([Icon, title, copy]) => (
            <li key={title} className="group flex items-center gap-4 p-5 sm:p-6">
              <IconTile icon={Icon} />
              <div>
                <h2 className="font-display text-lg font-semibold tracking-[-0.02em]">{title}</h2>
                <p className="mt-0.5 text-sm leading-6 text-muted">{copy}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Section tone="panel">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="7-Step Onboarding & KYC"
              title="Structured verification that builds customer trust"
            />
            <p className="mt-6 flex items-start gap-3 rounded-2xl bg-brand-50 p-4 text-base leading-7 text-text">
              <RotateCcw className="mt-1 h-5 w-5 shrink-0 text-brand-500" />
              If an application is rejected during Admin review, you see the exact reason and can fix
              and resubmit immediately.
            </p>
          </div>
          <ol>
            {providerOnboardingSteps.map((item, index) => (
              <li key={item.step} data-reveal className="group relative flex gap-5 pb-9 last:pb-0 sm:gap-7">
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-[1.375rem] top-12 w-px bg-brand-200 group-last:hidden"
                />
                <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-brand-500 bg-panel font-display text-base font-semibold text-brand-600 transition-colors duration-300 group-last:bg-brand-500 group-last:text-white group-hover:bg-brand-500 group-hover:text-white">
                  {index + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-text">{item.title}</h3>
                  <p className="mt-1.5 text-base leading-7 text-muted">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div data-reveal className="rounded-3xl border border-line bg-panel p-5 py-7 shadow-soft sm:p-8 lg:p-11">
            <SectionHeading
              eyebrow="Interactive Coverage & Schedule"
              title="Control where and when you work"
              description="Set city-only or nearby-area scope and pick your available slots from Monday to Sunday."
            />
            <ProviderRadiusDemo />
          </div>
          <div data-reveal className="rounded-3xl bg-brand-600 p-5 py-7 text-white sm:p-8 lg:p-11">
            <p className="font-display text-sm font-semibold text-brand-200">On-Site Job Execution</p>
            <h2 className="mt-2.5 text-balance font-display text-[clamp(1.75rem,3.4vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
              From bid submission to bank withdrawal
            </h2>
            <ol className="mt-8 divide-y divide-white/15">
              {execution.map(([Icon, title, copy]) => (
                <li key={title} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                  <Icon className="mt-0.5 h-6 w-6 shrink-0 text-brand-300" />
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-snug">{title}</h3>
                    <p className="mt-1 text-base leading-7 text-white/80">{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <CtaBand
        title={t.home.providerTitle}
        copy="Create your profile, complete KYC once, and start bidding on jobs near you."
      >
        <Button asChild variant="ghost" size="lg" className={ctaPrimary}>
          <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer">
            {t.home.downloadAndroid}
          </a>
        </Button>
        <Button asChild variant="outline" size="lg" className={ctaSecondary}>
          <Link to="/faq">{t.ui.allFaqs}</Link>
        </Button>
      </CtaBand>
    </Page>
  );
}
