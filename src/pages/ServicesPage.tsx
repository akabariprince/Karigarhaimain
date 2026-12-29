import {
  ArrowUpRight,
  BadgeCheck,
  CalendarClock,
  Check,
  ChevronDown,
  MapPin,
  ShieldAlert,
  WalletCards,
} from 'lucide-react';
import { memo, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  container,
  CtaBand,
  ctaPrimary,
  ctaSecondary,
  Feature,
  Page,
  revealDelay,
  SearchField,
  Section,
} from '../components/page/PageParts';
import { SectionHeading } from '../components/section/SectionHeading';
import { CategoryImage } from '../components/shared/CategoryImage';
import { LoadError } from '../components/shared/LoadError';
import { Button } from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';
import { PLAY_STORE_URL, WEB_APP_URL } from '../data/links';
import { type ServiceCategory, useCategories } from '../hooks/useCategories';
import { cn } from '../lib/cn';
import { searchServices } from '../lib/serviceSearch';

const included = [
  'Photo & description review before bidding',
  'Aadhaar & PAN verified nearby professionals',
  '6-digit Start OTP on-site arrival check',
  'In-app extra material approval workflow',
  'After-work completion photos for sign-off',
  'Itemized PDF invoice & warranty details',
];

const excluded = [
  'Unverified or unapproved service providers',
  'Hidden charges without material approval',
  'Unapproved off-platform work changes',
  'Starting jobs without customer Start OTP',
];

const gridClass = 'mt-6 grid items-start gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3';

export default function ServicesPage() {
  const { t } = useLanguage();
  const { categories, failed, retry } = useCategories();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(urlQuery);
  const [sort, setSort] = useState<'popular' | 'name'>('popular');
  const deferredQuery = useDeferredValue(query);

  // Follow links that change ?q= while this page is already open.
  useEffect(() => setQuery(urlQuery), [urlQuery]);

  const updateQuery = (value: string) => {
    setQuery(value);
    setSearchParams(value.trim() ? { q: value } : {}, { replace: true, preventScrollReset: true });
  };

  const matches = useMemo(() => {
    const found = searchServices(categories ?? [], deferredQuery);
    return sort === 'name'
      ? [...found].sort((a, b) => a.category.name.localeCompare(b.category.name))
      : found;
  }, [categories, deferredQuery, sort]);

  const serviceTotal = useMemo(
    () => matches.reduce((sum, match) => sum + match.category.services.length, 0),
    [matches],
  );
  const searching = deferredQuery.trim().length > 0;

  return (
    <Page>
      <section className={cn(container, 'pb-8 pt-6 text-center sm:pt-10')}>
        <div className="animate-rise">
          <p className="eyebrow">{t.pages.services.eyebrow}</p>
          <h1 className="mx-auto mt-3 max-w-[20ch] text-balance font-display text-[clamp(2rem,8vw,3rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-text lg:text-[3.5rem]">
            {t.pages.services.title}
          </h1>
          <p className="mx-auto mt-5 max-w-[62ch] text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {t.pages.services.desc}
          </p>
        </div>
      </section>

      {/* The search stays reachable while the long list scrolls */}
      <div className="sticky top-[4.5rem] z-30 border-b border-line bg-bg/92 backdrop-blur-xl">
        <div className={cn(container, 'flex flex-col gap-3 py-3 md:flex-row md:items-center md:gap-5')}>
          <SearchField
            value={query}
            onChange={updateQuery}
            placeholder={t.pages.services.searchPlaceholder}
            className="h-12 shrink-0 md:flex-1"
          />
          <div className="flex items-center justify-between gap-4">
            <p aria-live="polite" className="text-[0.8125rem] text-muted sm:text-sm">
              {categories ? (
                <>
                  <span className="font-semibold text-text">{matches.length}</span> {t.ui.categories} ·{' '}
                  <span className="font-semibold text-text">{serviceTotal}</span> {t.ui.services}
                </>
              ) : null}
            </p>
            <div
              role="group"
              aria-label={t.ui.sortBy}
              className="flex shrink-0 rounded-full border border-line bg-panel p-1"
            >
              {(
                [
                  ['popular', t.ui.sortPopular],
                  ['name', t.ui.sortName],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={sort === value}
                  onClick={() => setSort(value)}
                  className={cn(
                    'h-10 rounded-full px-3 text-sm font-semibold transition sm:px-4',
                    sort === value ? 'bg-brand-500 text-white' : 'text-muted hover:text-text',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className={cn(container, 'pb-14 sm:pb-20')}>
        <h2 className="sr-only">{t.home.allServices}</h2>

        {/* Quick filters come from the most popular categories in the API */}
        {categories ? (
          <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {searching ? (
              <button
                type="button"
                onClick={() => updateQuery('')}
                className="h-11 shrink-0 rounded-full bg-brand-500 px-4 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                {t.ui.clear}
              </button>
            ) : null}
            {categories.slice(0, 7).map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={query === category.name}
                onClick={() => updateQuery(category.name)}
                className={cn(
                  'inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border bg-panel pl-1.5 pr-4 text-sm font-medium transition hover:border-brand-300 hover:text-brand-600',
                  query === category.name ? 'border-brand-400 text-brand-600' : 'border-line text-muted',
                )}
              >
                <CategoryImage
                  src={category.image}
                  name={category.name}
                  className="h-8 w-8 rounded-full bg-brand-50 text-sm"
                />
                {category.name}
              </button>
            ))}
          </div>
        ) : null}

        {failed ? <LoadError onRetry={retry} /> : null}

        {!categories && !failed ? (
          <div role="status" aria-label="Loading services" className={gridClass}>
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i} className="animate-pulse rounded-3xl border border-line bg-panel p-5 sm:h-[25rem]">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-2xl bg-brand-100" />
                  <div className="h-4 w-1/2 rounded-full bg-brand-100" />
                </div>
                <div className="mt-6 hidden space-y-4 sm:block">
                  {Array.from({ length: 7 }, (_, n) => (
                    <div key={n} className="h-3 rounded-full bg-brand-50" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {categories && matches.length > 0 ? (
          <ul className={gridClass}>
            {matches.map(({ category, hits }) => (
              <li
                key={category.id}
                className="h-full [contain-intrinsic-size:auto_26rem] sm:[content-visibility:auto]"
              >
                <CategoryCard category={category} hits={hits} />
              </li>
            ))}
          </ul>
        ) : null}

        {categories && matches.length === 0 ? (
          <div className="mt-8 flex flex-col items-center rounded-3xl border border-line bg-panel px-5 py-14 text-center">
            <p className="font-display text-xl font-semibold text-text">{t.ui.noMatch}</p>
            <p className="mt-2 max-w-md text-base leading-7 text-muted">{t.ui.noMatchHint}</p>
            <Button variant="ghost" className="mt-6" onClick={() => updateQuery('')}>
              {t.ui.clear}
            </Button>
          </div>
        ) : null}
      </section>

      <Section tone="panel">
        <div data-reveal>
          <SectionHeading eyebrow="Every booking" title="What you can count on" />
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">What’s included</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 py-3.5 text-base leading-6 text-text">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={revealDelay(1)}>
            <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">What’s excluded</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {excluded.map((item) => (
                <li key={item} className="flex items-start gap-3 py-3.5 text-base leading-6 text-muted">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-muted" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 grid gap-9 md:grid-cols-3" data-reveal>
          <Feature icon={CalendarClock} title="Pick the urgency" copy="Flexible, This Week, Today, or Emergency." />
          <Feature icon={WalletCards} title="Pick the budget style" copy="Fixed price, Hourly, or Daily rates." />
          <Feature
            icon={MapPin}
            title="Pin the location"
            copy="Home, office, or any alternate job location on the map."
          />
        </div>
      </Section>

      <div className="pt-14 sm:pt-20">
        <CtaBand title={t.home.bannerTitle} copy={t.home.bannerDesc}>
          <Button asChild variant="ghost" size="lg" className={ctaPrimary}>
            <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer">
              {t.home.downloadAndroid}
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className={ctaSecondary}>
            <a href={WEB_APP_URL} target="_blank" rel="noreferrer">
              {t.home.openWebApp}
            </a>
          </Button>
        </CtaBand>
      </div>
    </Page>
  );
}

/** All services are collapsed by default so categories stay scannable across web and mobile. */
const CategoryCard = memo(function CategoryCard({
  category,
  hits,
}: {
  category: ServiceCategory;
  hits: Set<string>;
}) {
  const { t } = useLanguage();
  const [toggled, setToggled] = useState<boolean | null>(null);
  const open = toggled ?? hits.size > 0;
  const panelId = `services-${category.id}`;

  return (
    <article className="group flex h-full flex-col rounded-3xl border border-line bg-panel p-4 shadow-soft transition-[box-shadow,border-color] duration-300 hover:border-brand-300 hover:shadow-lift sm:p-6">
      <div className="relative flex items-center gap-4">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 sm:h-20 sm:w-20">
          <CategoryImage
            src={category.image}
            name={category.name}
            className="h-12 w-12 transition-transform duration-500 ease-smooth group-hover:scale-110 sm:h-16 sm:w-16"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-text sm:text-xl">
            {category.name}
          </h3>
          <p className="mt-1 text-sm text-muted">
            {category.services.length} {t.ui.services}
          </p>
        </div>
        {/* Covers the whole header row, so the tap/click target is the card top */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${open ? t.ui.hideServices : t.ui.showServices}: ${category.name}`}
          onClick={() => setToggled(!open)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-500 after:absolute after:inset-0"
        >
          <ChevronDown className={cn('h-5 w-5 transition-transform duration-300', open && 'rotate-180')} />
        </button>
      </div>

      <div id={panelId} className={cn('flex-1 flex-col', open ? 'flex' : 'hidden')}>
        {category.description ? (
          <p className="mt-4 text-sm leading-6 text-muted">{category.description}</p>
        ) : null}
        <ul className="mb-5 mt-4 space-y-2.5">
          {category.services.map((service) => {
            const hit = hits.has(service.id);
            return (
              <li
                key={service.id}
                className={cn(
                  'flex items-start gap-2.5 text-[0.9375rem] leading-6',
                  hit ? 'font-semibold text-brand-600' : 'text-text',
                )}
              >
                <Check className={cn('mt-1 h-4 w-4 shrink-0', hit ? 'text-brand-600' : 'text-brand-400')} />
                {service.name}
              </li>
            );
          })}
        </ul>
        <a
          href={WEB_APP_URL}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t.ui.postJob}: ${category.name}`}
          className="mt-auto inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-brand-200 text-sm font-semibold text-brand-600 transition duration-200 hover:border-brand-500 hover:bg-brand-500 hover:text-white"
        >
          {t.ui.postJob}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
});
