import { Check, Play } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PLAY_STORE_URL, WEB_APP_URL } from '../../data/links';
import { cn } from '../../lib/cn';
import { handleTabKeys } from '../../lib/tabKeys';
import { AppShot, type AppShotName } from '../shared/AppShot';
import { Button } from '../ui/Button';

// The second screen is anchored to the bottom edge: the store image of customer-home ends mid-phone.
const screens: [AppShotName, AppShotName][] = [
  ['post-job', 'customer-home'],
  ['provider-home', 'provider-bids'],
];

/** App promotion with the real Play Store screens for each side of the marketplace. */
export function AppShowcase() {
  const { t } = useLanguage();
  const [role, setRole] = useState(0);
  const tabs = [t.ui.forCustomers, t.ui.forKarigars];
  const points = role === 0 ? t.ui.customerPoints : t.ui.karigarPoints;
  const [front, back] = screens[role];

  return (
    <div
      data-reveal
      className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 to-brand-600 px-5 pt-10 text-white sm:px-10 sm:pt-14 lg:rounded-[2.5rem] lg:px-16 lg:pt-0"
    >
      <Rings className="-right-24 top-1/2 h-[46rem] w-[46rem] -translate-y-1/2" />
      <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="max-w-xl lg:py-16">
          <p className="font-display text-sm font-semibold text-brand-200">{t.home.bannerEyebrow}</p>
          <h2 className="mt-3 text-balance font-display text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.035em]">
            {t.home.bannerTitle}
          </h2>
          <p className="mt-4 text-base leading-7 text-white/85">{t.home.bannerDesc}</p>

          <div
            role="tablist"
            aria-label={t.home.bannerEyebrow}
            onKeyDown={(event) => handleTabKeys(event, role, tabs.length, setRole)}
            className="relative mt-7 grid grid-cols-2 rounded-full bg-text/20 p-1.5 sm:inline-grid"
          >
            <span
              aria-hidden="true"
              style={{ transform: `translateX(${role * 100}%)` }}
              className="absolute inset-y-1.5 left-1.5 w-[calc((100%-0.75rem)/2)] rounded-full bg-white transition-transform duration-500 ease-smooth"
            />
            {tabs.map((label, index) => (
              <button
                key={label}
                id={`app-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={index === role}
                aria-controls="app-panel"
                tabIndex={index === role ? 0 : -1}
                onClick={() => setRole(index)}
                className={cn(
                  'relative min-h-[2.75rem] rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-white sm:px-6',
                  index === role ? 'text-brand-600' : 'text-white hover:text-white/80',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <ul
            key={role}
            id="app-panel"
            role="tabpanel"
            aria-labelledby={`app-tab-${role}`}
            className="mt-6 animate-rise space-y-3"
          >
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-base leading-6">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/20">
                  <Check className="h-3 w-3" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-6">
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
              <Button asChild variant="ghost" size="lg" className="border-transparent text-brand-600">
                <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer">
                  <Play className="h-4 w-4 fill-current" />
                  {t.home.downloadAndroid}
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/40 text-white hover:border-white hover:bg-white/10"
              >
                <a href={WEB_APP_URL} target="_blank" rel="noreferrer">
                  {t.home.openWebApp}
                </a>
              </Button>
            </div>
          </div>
          <div className="mt-7 hidden items-center gap-4 lg:flex">
            <img
              src="/app/play-qr.svg"
              alt=""
              width={88}
              height={88}
              loading="lazy"
              className="rounded-2xl bg-white p-1.5"
            />
            <p className="max-w-[12rem] text-sm leading-6 text-white/85">{t.ui.scanQr}</p>
          </div>
        </div>

        {/* The panel edge crops both phones */}
        <div
          key={role}
          className="group relative mx-auto h-[23rem] w-full max-w-[30rem] sm:h-[30rem] lg:h-auto lg:min-h-[38rem]"
        >
          <div className="absolute left-0 top-0 w-[52%] animate-rise lg:top-16">
            <AppShot
              name={front}
              sizes="(min-width: 640px) 250px, 48vw"
              className="transition-transform duration-700 ease-smooth group-hover:-translate-y-3"
            />
          </div>
          <div className="absolute -bottom-5 right-0 w-[52%] animate-rise [animation-delay:90ms]">
            <AppShot
              name={back}
              sizes="(min-width: 640px) 250px, 48vw"
              className="transition-transform duration-700 ease-smooth group-hover:translate-y-3"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Concentric rings: the coverage-radius motif used on every dark panel. */
export function Rings({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={cn('pointer-events-none absolute fill-none stroke-white/10', className)}
    >
      {[28, 48, 68, 88].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} strokeWidth="0.5" />
      ))}
    </svg>
  );
}
