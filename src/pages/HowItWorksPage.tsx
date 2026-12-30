import {
  BellRing,
  CalendarClock,
  Camera,
  ClipboardCheck,
  KeyRound,
  LayoutGrid,
  LifeBuoy,
  MapPin,
  PackageCheck,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LifecycleShowcase } from '../components/home/LifecycleShowcase';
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
import { AppShot } from '../components/shared/AppShot';
import { Button } from '../components/ui/Button';
import { Photo } from '../components/ui/Photo';
import { useLanguage } from '../context/LanguageContext';
import { postRequestSteps } from '../data/home';
import { WEB_APP_URL } from '../data/links';
import { siteMedia } from '../data/media';
import { cn } from '../lib/cn';
import { handleTabKeys } from '../lib/tabKeys';

const stepIcons = [LayoutGrid, Camera, CalendarClock, MapPin, ClipboardCheck];

const journey = [
  ['Mobile OTP Sign-In', 'Choose Customer or Service Provider, verify your mobile number with a 6-digit OTP, and pin your address.', siteMedia.flowStep1],
  ['Post a 5-Step Job', 'Pick a category, add photos & urgency (Flexible to Emergency), set Fixed/Hourly/Daily budget, and pin the site.', siteMedia.flowStep2],
  ['Compare Applications', 'Review nearby bids with labor, inspection fee, warranty & ratings. Negotiate or chat 1-on-1 before accepting.', siteMedia.flowStep3],
  ['Start with 6-Digit OTP', 'Online checkout unlocks a unique 6-digit Start OTP. Share it on-site when your provider arrives to start work.', siteMedia.flowStep4],
  ['Track Work & Materials', 'Follow progress updates in real time and approve or decline any mid-job extra material requests.', siteMedia.flowStep5],
  ['Photo Approval & Invoice', 'Inspect after-work completion photos, rate your karigar, and download your itemized PDF invoice.', siteMedia.flowStep6],
];

export default function HowItWorksPage() {
  const { t } = useLanguage();

  return (
    <Page>
      <PageHero
        eyebrow={t.pages.howItWorks.eyebrow}
        title={t.pages.howItWorks.title}
        description={t.pages.howItWorks.desc}
        visual={
          <div className="relative h-[22rem] overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-200 to-brand-100 sm:h-[28rem] sm:rounded-[2.5rem]">
            <AppShot
              name="post-job"
              priority
              sizes="260px"
              className="absolute left-[7%] top-10 w-[42%] max-w-[16rem] sm:left-[9%]"
            />
            <AppShot
              name="customer-home"
              priority
              sizes="260px"
              className="absolute right-[7%] top-24 w-[42%] max-w-[16rem] sm:right-[9%] sm:top-28"
            />
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href={WEB_APP_URL} target="_blank" rel="noreferrer">
              {t.pages.howItWorks.cta1}
            </a>
          </Button>
          <Button asChild variant="ghost">
            <Link to="/services">{t.pages.howItWorks.cta2}</Link>
          </Button>
        </div>
      </PageHero>

      <Section tone="panel">
        <div data-reveal>
          <SectionHeading eyebrow={t.home.fiveStepEyebrow} title={t.home.fiveStepTitle} />
        </div>
        <RequestStepper />
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="Step by step"
              title="Customer & Provider Flows"
              description="A transparent, collaborative journey from first request to verified payout."
            />
          </div>
          <ol className="space-y-9 sm:space-y-0">
            {journey.map(([title, copy, photo], index) => (
              <li key={title} data-reveal className="group relative grid gap-5 sm:grid-cols-[3rem_1fr] sm:gap-7 sm:pb-12 sm:last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-6 top-14 hidden w-px bg-brand-200 sm:block sm:group-last:hidden"
                />
                <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-500 font-display text-lg font-semibold text-white">
                  {index + 1}
                </span>
                <div className="grid gap-5 sm:grid-cols-[1fr_12rem] sm:items-start sm:gap-7">
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-text sm:pt-2 sm:text-2xl">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-base leading-7 text-muted">{copy}</p>
                  </div>
                  <div className="order-first aspect-[16/9] overflow-hidden rounded-2xl bg-brand-100 sm:order-none sm:aspect-[4/3]">
                    <Photo
                      src={photo}
                      alt=""
                      sizes="(min-width: 640px) 192px, 100vw"
                      className="h-full w-full object-cover object-[50%_15%] transition-transform duration-700 ease-smooth group-hover:scale-105"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <LifecycleShowcase />
      </Section>

      <Section tone="panel">
        <div data-reveal>
          <SectionHeading eyebrow="Safeguards" title="Platform Trust Foundations" />
        </div>
        <div className="mt-10 grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              ['Start OTP Protection', 'Work begins only when the provider enters your 6-digit Start OTP on-site.', KeyRound],
              ['Real-Time Notifications', 'Live alerts for new quotes, chat messages, material requests, and payouts.', BellRing],
              ['Extra Material Approval', 'Mid-job parts require your explicit approval in-app before any added cost.', PackageCheck],
              ['Dispute Resolution', 'Cancel active requests or raise a job-linked support ticket anytime.', LifeBuoy],
            ] as const
          ).map(([title, copy, icon], index) => (
            <div key={title} data-reveal style={revealDelay(index)}>
              <Feature icon={icon} title={title} copy={copy} />
            </div>
          ))}
        </div>
      </Section>

      <div className="pt-14 sm:pt-20 lg:pt-24">
        <CtaBand
          title="Ready to find a trusted professional?"
          copy="Post your 5-step request or speak with our support team in English, Hindi, or Gujarati."
        >
          <Button asChild variant="ghost" size="lg" className={ctaPrimary}>
            <a href={WEB_APP_URL} target="_blank" rel="noreferrer">
              Post Your Requirement
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className={ctaSecondary}>
            <Link to="/contact">Speak with Support</Link>
          </Button>
        </CtaBand>
      </div>
    </Page>
  );
}

/** The five screens of the posting flow. Every title is visible; the panel explains the chosen one. */
function RequestStepper() {
  const [active, setActive] = useState(0);
  const step = postRequestSteps[active];
  const ActiveIcon = stepIcons[active];

  return (
    <div data-reveal className="mt-10 grid gap-5 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
      <div
        role="tablist"
        aria-label="Request steps"
        aria-orientation="vertical"
        onKeyDown={(event) => handleTabKeys(event, active, postRequestSteps.length, setActive, true)}
        className="space-y-1.5"
      >
        {postRequestSteps.map((item, index) => {
          const Icon = stepIcons[index];
          const selected = index === active;
          return (
            <button
              key={item.step}
              id={`request-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="request-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={cn(
                'flex min-h-[3.5rem] w-full items-center gap-4 rounded-2xl px-4 text-left font-display text-base font-semibold transition-colors duration-300 sm:text-lg',
                selected ? 'bg-brand-500 text-white' : 'text-muted hover:bg-brand-50 hover:text-text',
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="flex-1">{item.title}</span>
              <span className={cn('text-sm', selected ? 'text-white/80' : 'text-muted')}>{index + 1}/5</span>
            </button>
          );
        })}
      </div>
      <div
        key={active}
        id="request-panel"
        role="tabpanel"
        aria-labelledby={`request-tab-${active}`}
        className="flex min-h-[15rem] flex-col justify-between rounded-3xl bg-gradient-to-br from-brand-100 to-brand-50 p-6 sm:p-9"
      >
        <ActiveIcon aria-hidden="true" className="h-14 w-14 animate-rise stroke-[1.25] text-brand-500 sm:h-20 sm:w-20" />
        <div className="mt-10 animate-rise [animation-delay:60ms]">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-text sm:text-3xl">{step.title}</h3>
          <p className="mt-3 max-w-[52ch] text-base leading-7 text-text/80 sm:text-lg sm:leading-8">{step.detail}</p>
        </div>
      </div>
    </div>
  );
}
