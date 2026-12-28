import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  Clock3,
  FileText,
  Globe,
  HelpCircle,
  KeyRound,
  Mail,
  MapPin,
  PhoneCall,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  WalletCards,
  Wrench,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaqAccordion } from '../components/home/FaqAccordion';
import { LifecycleShowcase } from '../components/home/LifecycleShowcase';
import { ProviderRadiusDemo } from '../components/home/ProviderRadiusDemo';
import { SectionHeading } from '../components/section/SectionHeading';
import { WhatsAppMark } from '../components/shared/WhatsAppMark';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { lifecycleStages } from '../data/home';
import { siteMedia } from '../data/media';
import {
  blogArticles,
  categorizedFaqs,
  guideServiceCategories,
  providerOnboardingSteps,
} from '../data/pages';
import type { RouteGroup } from '../data/routes';
import { useLanguage } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { fetchCategories, type ApiCategory } from '../lib/categoriesApi';
import { cn } from '../lib/cn';

type GenericPageProps = {
  route: RouteGroup;
};

type LegalSection = {
  heading: string;
  body: string;
};

export default function GenericPage({ route }: GenericPageProps) {
  const legal =
    route.path === '/privacy-policy' ||
    route.path === '/terms-of-service' ||
    route.path === '/cookie-policy';
  useScrollReveal(legal ? undefined : `[data-page="${route.path}"]`);

  if (route.path === '/how-it-works') return <HowItWorksPage route={route} />;
  if (route.path === '/services') return <ServicesPage route={route} />;
  if (route.path === '/for-professionals') return <ProfessionalsPage route={route} />;
  if (route.path === '/about') return <AboutPage route={route} />;
  if (route.path === '/trust-and-safety') return <TrustSafetyPage route={route} />;
  if (route.path === '/faq') return <FaqPage route={route} />;
  if (route.path === '/pricing') return <PricingPage route={route} />;
  if (route.path === '/blog') return <BlogPage route={route} />;
  if (route.path === '/contact') return <ContactPage route={route} />;
  if (route.path === '/privacy-policy')
    return (
      <LegalPage
        title="Privacy Policy"
        subtitle="How KarigarHai collects, verifies, stores, and protects personal, location, payment, and KYC records."
        sections={privacySections}
        route={route}
      />
    );
  if (route.path === '/terms-of-service')
    return (
      <LegalPage
        title="Terms of Service"
        subtitle="Marketplace rules governing Customer bookings, Provider KYC, Start OTP, extra materials, and dispute resolution."
        sections={termsSections}
        route={route}
      />
    );
  if (route.path === '/cookie-policy')
    return (
      <LegalPage
        title="Cookie Policy"
        subtitle="How KarigarHai uses essential and preference cookies for session security and multi-language settings."
        sections={cookieSections}
        route={route}
      />
    );

  return <FallbackPage route={route} />;
}

function HowItWorksPage({ route }: GenericPageProps) {
  const { t } = useLanguage();
  const customerSteps = [
    ['01', 'Mobile OTP Sign-In', 'Choose Customer or Service Provider, verify your mobile number with a 6-digit OTP, and pin your address.', siteMedia.cleaner],
    ['02', 'Post a 5-Step Job', 'Pick a category, add photos & urgency (Flexible to Emergency), set Fixed/Hourly/Daily budget, and pin the site.', siteMedia.painter],
    ['03', 'Compare Applications', 'Review nearby bids with labor, inspection fee, warranty & ratings. Negotiate or chat 1-on-1 before accepting.', siteMedia.electrician],
    ['04', 'Start with 6-Digit OTP', 'Online checkout unlocks a unique 6-digit Start OTP. Share it on-site when your provider arrives to start work.', siteMedia.plumber],
    ['05', 'Track Work & Materials', 'Follow progress updates in real time and approve or decline any mid-job extra material requests.', siteMedia.gardener],
    ['06', 'Photo Approval & Invoice', 'Inspect after-work completion photos, rate your karigar, and download your itemized PDF invoice.', siteMedia.team],
  ];

  return (
    <div data-page={route.path} className="pt-24 sm:pt-28">
      {/* Split Hero + 7-Stage Lifecycle Card */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8 lg:py-12">
        <div className="space-y-5" data-reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-amber-50/80 px-3.5 py-1.5 text-xs font-medium text-amber-800">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            Verified End-to-End Journey
          </span>
          <p className="font-display text-xs uppercase tracking-[0.34em] text-brand-500">
            {t.pages.howItWorks.eyebrow}
          </p>
          <h1 className="max-w-2xl font-display text-[2.2rem] leading-[1.04] tracking-[-0.055em] text-balance sm:text-5xl md:text-6xl">
            {t.pages.howItWorks.title}
          </h1>
          <p className="max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
            {t.pages.howItWorks.desc}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild>
              <a href="https://app.karigarhai.com/" target="_blank" rel="noreferrer">
                {t.pages.howItWorks.cta1}
              </a>
            </Button>
            <Button asChild variant="ghost">
              <Link to="/services">{t.pages.howItWorks.cta2}</Link>
            </Button>
          </div>
        </div>

        <Card className="p-5 sm:p-6" data-reveal>
          <p className="font-display text-lg font-medium text-text">The 7-Stage Lifecycle</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {lifecycleStages.map((item) => (
              <div
                key={item.stage}
                className="rounded-2xl border border-line bg-bg/90 p-3.5 transition hover:border-brand-200 hover:bg-white"
              >
                <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] text-brand-500">
                  <span>{item.stage}</span>
                  <span className="text-muted">{item.actor}</span>
                </div>
                <p className="mt-1.5 font-display text-base font-medium text-text">{item.title}</p>
                <p className="mt-1 text-xs leading-5 text-muted">{item.highlight}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* 6-Step Customer & Provider Flows with Photos */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-5 lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Step-by-Step"
            title="Customer & Provider Flows"
            description="A transparent, collaborative journey from first request to verified payout."
          />
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {customerSteps.map(([step, title, body, img]) => (
            <Card key={step} data-reveal className="group overflow-hidden p-5 transition hover:-translate-y-0.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-xs tracking-[0.28em] text-brand-500">{step}</p>
                  <h3 className="mt-2 font-display text-xl font-medium text-text">{title}</h3>
                </div>
                <img
                  src={img}
                  alt={title}
                  className="h-14 w-14 shrink-0 rounded-2xl object-cover object-top"
                />
              </div>
              <p className="mt-3 text-sm leading-7 text-muted">{body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 lg:px-8">
        <LifecycleShowcase />
      </section>

      {/* Platform Trust Foundations */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-5 lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Safeguards"
            title="Platform Trust Foundations"
          />
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Start OTP Protection', 'Work begins only when the provider enters your 6-digit Start OTP on-site.', KeyRound],
            ['Real-Time Notifications', 'Live alerts for new quotes, chat messages, material requests, and payouts.', Sparkles],
            ['Extra Material Approval', 'Mid-job parts require your explicit approval in-app before any added cost.', ShieldCheck],
            ['Dispute Resolution', 'Cancel active requests or raise a job-linked support ticket anytime.', CheckCircle2],
          ].map(([title, desc, Icon]) => {
            const TileIcon = Icon as typeof KeyRound;
            return (
              <Card key={title as string} className="p-6" data-reveal>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-500">
                  <TileIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-medium">{title as string}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{desc as string}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Warm CTA Banner matching Reference 2 */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-5 lg:px-8">
        <Card className="border-amber-200/70 bg-gradient-to-r from-amber-50/90 via-white to-brand-50/60 p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-text">
                Ready to find a trusted professional?
              </h2>
              <p className="mt-1 text-sm text-muted">
                Post your 5-step request or speak with our support team in English, Hindi, or Gujarati.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <a href="https://app.karigarhai.com/" target="_blank" rel="noreferrer">
                  Post Your Requirement
                </a>
              </Button>
              <Button asChild variant="ghost">
                <Link to="/contact">Speak with Support</Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}

function ServicesPage({ route }: GenericPageProps) {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [apiCategories, setApiCategories] = useState<ApiCategory[] | null>(null);

  useEffect(() => {
    const paramQ = searchParams.get('q') ?? '';
    setQuery(paramQ);
  }, [searchParams]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      fetchCategories(
        { q: query.trim() || undefined, sortBy: 'name', sortOrder: 'asc' },
        controller.signal,
      )
        .then((data) => {
          if (Array.isArray(data)) {
            setApiCategories(data);
          }
        })
        .catch(() => {
          setApiCategories(null);
        });
    }, 180);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const updateQuery = (val: string) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const categoryPhotoMap: Record<string, string> = {
    Electrician: siteMedia.electrician,
    Plumbing: siteMedia.plumber,
    'Appliance Repair': siteMedia.electrician,
    Painter: siteMedia.painter,
    Carpenter: siteMedia.painter,
    'Home Cleaning': siteMedia.cleaner,
    'AC & Cooling': siteMedia.electrician,
    'Mason & Civil': siteMedia.painter,
    'Welder & Fabrication': siteMedia.plumber,
    'Pest Control': siteMedia.cleaner,
    'Gardener & Outdoor': siteMedia.gardener,
    'Solar & Inverter': siteMedia.electrician,
  };

  const filteredCategories = useMemo(() => {
    if (apiCategories) {
      return apiCategories.map((cat) => {
        const subs = (cat.subcategories ?? cat.specializations ?? []).map((s) => s.name);
        return {
          name: cat.name,
          subcategories: subs.length > 0 ? subs : [cat.description || 'Verified local service'],
          pricingModes: subs.length > 0 ? `${subs.length} subcategories` : 'Fixed · Hourly',
          urgencyNote: cat.description || 'Verified local professionals',
          image: cat.imageUrl || cat.image || categoryPhotoMap[cat.name] || siteMedia.team,
        };
      });
    }
    const q = query.trim().toLowerCase();
    const base = !q
      ? guideServiceCategories
      : guideServiceCategories.filter(
          (cat) =>
            cat.name.toLowerCase().includes(q) ||
            cat.subcategories.some((sub) => sub.toLowerCase().includes(q)),
        );
    return base.map((cat) => ({
      ...cat,
      image: categoryPhotoMap[cat.name] ?? siteMedia.team,
    }));
  }, [apiCategories, query]);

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

  return (
    <div data-page={route.path} className="pt-24 sm:pt-28">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 lg:px-8 lg:py-12" data-reveal>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.34em] text-brand-500">
              {t.pages.services.eyebrow}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-[2.2rem] leading-[1.04] tracking-[-0.055em] text-balance sm:text-5xl md:text-6xl">
              {t.pages.services.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {t.pages.services.desc}
            </p>
          </div>
          <Card className="p-5 sm:p-6">
            <label className="flex items-center gap-3 rounded-2xl border border-line bg-bg px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-brand-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => updateQuery(e.target.value)}
                placeholder="Search category or service (e.g. AC Repair, Plumbing)..."
                className="w-full bg-transparent text-sm text-text placeholder:text-muted focus:outline-none"
              />
            </label>
            <div className="mt-4 flex flex-wrap gap-2">
              {['AC Repair', 'Short Circuit', 'Plumbing', 'Painter', 'Cleaning'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => updateQuery(tag)}
                  className="rounded-full border border-line bg-bg px-3 py-1.5 text-xs font-medium text-muted transition hover:border-brand-300 hover:text-text"
                >
                  {tag}
                </button>
              ))}
              {query ? (
                <button
                  type="button"
                  onClick={() => updateQuery('')}
                  className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-600"
                >
                  Clear
                </button>
              ) : null}
            </div>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((cat) => (
            <Card
              key={cat.name}
              data-reveal
              className="group flex flex-col justify-between overflow-hidden p-5 transition hover:-translate-y-0.5 hover:border-brand-200"
            >
              <div>
                <div className="flex items-center gap-3">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-14 w-14 shrink-0 rounded-2xl object-cover object-top"
                  />
                  <div className="min-w-0">
                    <h2 className="font-display text-xl font-medium text-text">{cat.name}</h2>
                    <span className="mt-1 inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-medium text-brand-600">
                      {cat.pricingModes}
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.subcategories.map((sub) => (
                    <span
                      key={sub}
                      className="rounded-xl border border-line bg-bg px-2.5 py-1 text-xs text-muted"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
                <span>{cat.urgencyNote}</span>
                <a
                  href="https://app.karigarhai.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-brand-500"
                >
                  Post job →
                </a>
              </div>
            </Card>
          ))}
        </div>
        {filteredCategories.length === 0 ? (
          <Card className="mt-6 p-8 text-center">
            <p className="font-display text-xl text-text">No matching services found</p>
            <p className="mt-2 text-sm text-muted">Try clearing your search or browsing all categories.</p>
          </Card>
        ) : null}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 pb-20 sm:px-5 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="p-6" data-reveal>
            <p className="font-display text-2xl font-medium">What’s included</p>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-6" data-reveal>
            <p className="font-display text-2xl font-medium">What’s excluded</p>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {excluded.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-warm" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-6" data-reveal>
            <p className="font-display text-2xl font-medium">Booking Flexibility</p>
            <div className="mt-4 space-y-4 text-sm text-muted">
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                <span>Urgency levels: Flexible, This Week, Today, or Emergency</span>
              </div>
              <div className="flex items-start gap-3">
                <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                <span>Pricing styles: Fixed price, Hourly, or Daily rates</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                <span>Pin any home, office, or alternate job location on the map</span>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}

function ProfessionalsPage({ route }: GenericPageProps) {
  const { t } = useLanguage();
  return (
    <div data-page={route.path} className="pt-24 sm:pt-28">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 lg:px-8 lg:py-12" data-reveal>
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.34em] text-brand-500">
              {t.pages.professionals.eyebrow}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-[2.2rem] leading-[1.04] tracking-[-0.055em] text-balance sm:text-5xl md:text-6xl">
              {t.pages.professionals.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {t.pages.professionals.desc}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <a href="https://app.karigarhai.com/" target="_blank" rel="noreferrer">
                  {t.pages.professionals.cta1}
                </a>
              </Button>
              <Button asChild variant="ghost">
                <Link to="/trust-and-safety">{t.pages.professionals.cta2}</Link>
              </Button>
            </div>
          </div>

          <Card className="p-5 sm:p-6">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-line bg-bg">
                <img
                  src={siteMedia.electrician}
                  alt="Verified electrician"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
                <div className="p-3.5">
                  <p className="font-display text-base font-medium">5–50 KM Radius</p>
                  <p className="mt-1 text-xs text-muted">Distance-tagged jobs (e.g. 3.7 km away)</p>
                </div>
              </div>
              <div className="grid gap-3.5">
                {[
                  ['Dashboard Metrics', 'Nearby Jobs, Active Bids, Ongoing Jobs & Earnings', WalletCards],
                  ['Direct Bank Payouts', 'Withdraw earnings to your verified bank account', ShieldCheck],
                ].map(([title, text, Icon]) => {
                  const TileIcon = Icon as typeof WalletCards;
                  return (
                    <div key={title as string} className="rounded-2xl border border-line bg-bg p-4">
                      <TileIcon className="h-5 w-5 text-brand-500" />
                      <p className="mt-2.5 font-display text-base font-medium">{title as string}</p>
                      <p className="mt-1 text-xs leading-5 text-muted">{text as string}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-5 lg:px-8">
        <SectionHeading
          eyebrow="7-Step Onboarding & KYC"
          title="Structured verification that builds customer trust"
          description="If an application is rejected during Admin review, you see the exact reason and can fix and resubmit immediately."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {providerOnboardingSteps.map((item) => (
            <Card key={item.step} data-reveal className="p-5">
              <p className="font-display text-xs tracking-[0.26em] text-brand-500">{item.step}</p>
              <h3 className="mt-2 font-display text-lg font-medium text-text">{item.title}</h3>
              <p className="mt-2 text-xs leading-6 text-muted">{item.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 pb-20 sm:px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card data-reveal className="p-6 sm:p-7">
            <p className="font-display text-xs uppercase tracking-[0.28em] text-brand-500">
              Interactive Coverage &amp; Schedule
            </p>
            <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.04em] sm:text-3xl">
              Control where and when you work
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Set city-only or nearby-area scope and pick your available slots from Monday to
              Sunday.
            </p>
            <ProviderRadiusDemo />
          </Card>

          <Card data-reveal className="p-6 sm:p-7">
            <p className="font-display text-xs uppercase tracking-[0.28em] text-brand-500">
              On-Site Job Execution
            </p>
            <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.04em] sm:text-3xl">
              From bid submission to bank withdrawal
            </h2>
            <div className="mt-6 space-y-3">
              {[
                ['Send Bid', 'Include labor amount, inspection fee, duration, warranty & availability.'],
                ['My Bids Tabs', 'Track Active, Accepted & Rejected bids with revision & negotiation history.'],
                ['Start OTP & Progress', 'Enter customer’s 6-digit Start OTP on-site and log progress or material requests.'],
                ['Completion & Payout', 'Upload after-work photos; once approved, withdraw earnings to your bank.'],
              ].map(([heading, desc]) => (
                <div key={heading} className="rounded-2xl border border-line bg-bg p-4">
                  <p className="font-display text-base font-medium text-text">{heading}</p>
                  <p className="mt-1 text-xs leading-6 text-muted">{desc}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}

function AboutPage({ route }: GenericPageProps) {
  const { t } = useLanguage();
  const roadmap = [
    ['Phase 01 · Foundation', 'Core Marketplace', 'Role-based sign-in, 5-step customer requests, and verified local provider discovery.'],
    ['Phase 02 · Trust Layer', 'KYC, Start OTP & Photos', 'Aadhaar/PAN/Bank verification, 6-digit Start OTP check-ins, and after-work photo approval.'],
    ['Phase 03 · Regional Access', 'Multi-Language & Areas', 'English, Hindi & Gujarati support, 5–50 km radius presets, and WhatsApp Business updates.'],
    ['Phase 04 · City Scale', 'Multi-City Operations', '2FA Admin portal, category expansion, itemized PDF invoices, and automated payout settlements.'],
  ];

  return (
    <div data-page={route.path} className="pt-24 sm:pt-28">
      {/* Split Hero with 3-Photo Collage + Overlapping Operating Principles Card (Reference 3) */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 lg:px-8 lg:py-12" data-reveal>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-brand-600">
              {t.pages.about.eyebrow}
            </span>
            <h1 className="mt-5 max-w-2xl font-display text-[2.2rem] leading-[1.04] tracking-[-0.055em] text-balance sm:text-5xl md:text-6xl">
              {t.pages.about.title}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {t.pages.about.desc}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {[
                ['3 Connected Roles', 'Customer · Provider · Admin'],
                ['5–50 KM Radius', 'Smart local matching'],
                ['3 Languages', 'EN · HI · GU'],
              ].map(([stat, sub]) => (
                <div
                  key={stat}
                  className="rounded-2xl border border-line bg-white px-4 py-2.5 shadow-sm"
                >
                  <p className="font-display text-sm font-semibold text-text">{stat}</p>
                  <p className="text-[11px] text-muted">{sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-3.5">
              <img
                src={siteMedia.electrician}
                alt="Verified electrician"
                className="aspect-[4/4.8] w-full rounded-[1.75rem] object-cover object-top shadow-soft"
              />
              <div className="grid gap-3.5">
                <img
                  src={siteMedia.painter}
                  alt="Skilled painter"
                  className="aspect-[4/3] w-full rounded-[1.5rem] object-cover object-top shadow-soft"
                />
                <img
                  src={siteMedia.gardener}
                  alt="Home gardener"
                  className="aspect-[4/3] w-full rounded-[1.5rem] object-cover object-top shadow-soft"
                />
              </div>
            </div>

            {/* Overlapping Operating Principles Card */}
            <Card className="mt-4 border-white bg-white p-5 shadow-glow sm:absolute sm:bottom-4 sm:left-4 sm:mt-0 sm:max-w-[17rem]">
              <p className="font-display text-sm font-semibold text-text">Our Operating Principles</p>
              <div className="mt-3 space-y-2.5 text-xs">
                <div>
                  <p className="font-semibold text-brand-600">• Trust</p>
                  <p className="text-muted">Aadhaar/PAN KYC &amp; 6-digit Start OTP</p>
                </div>
                <div>
                  <p className="font-semibold text-brand-600">• Growth</p>
                  <p className="text-muted">Steady local bids &amp; direct bank payouts</p>
                </div>
                <div>
                  <p className="font-semibold text-brand-600">• Balance</p>
                  <p className="text-muted">Transparent quotes &amp; material approvals</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Foundations: Mission, Vision, Values */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-5 lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Our Foundations"
            title="Mission, Vision & Values"
            description="The principles guiding every product decision on KarigarHai."
          />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            [
              'Mission',
              'Empower skilled local karigars with fair, steady jobs while giving households dependable, verified home services.',
              Sparkles,
            ],
            [
              'Vision',
              'Become India’s most trusted ecosystem for skilled trades—connecting neighborhoods through transparent pricing and accountability.',
              Globe,
            ],
            [
              'Values',
              'Dignity of skilled work, zero surprise billing, visual completion proof, and responsive dispute support.',
              ShieldCheck,
            ],
          ].map(([title, body, Icon]) => {
            const CardIcon = Icon as typeof Sparkles;
            return (
              <Card key={title as string} data-reveal className="p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-500">
                  <CardIcon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-2xl font-medium text-text">{title as string}</h2>
                <p className="mt-2.5 text-sm leading-7 text-muted">{body as string}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* The Strategic Narrative */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 lg:px-8">
        <div>
          <SectionHeading
            eyebrow="The Strategic Narrative"
            title="Why We Exist · Industry Problems · Our Solution"
          />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Card data-reveal className="border-brand-200/70 bg-brand-50/40 p-6">
            <h3 className="font-display text-xl font-medium text-text">Why We Exist</h3>
            <p className="mt-2.5 text-sm leading-7 text-muted">
              Unorganized local service hiring leaves both customers and tradespeople exposed to
              unclear pricing and no accountability.
            </p>
          </Card>
          <Card data-reveal className="border-amber-200/70 bg-amber-50/40 p-6">
            <h3 className="font-display text-xl font-medium text-text">Industry Problems</h3>
            <p className="mt-2.5 text-sm leading-7 text-muted">
              Fragmented discovery, unverified profiles, last-minute material markups, and payment
              disputes after completion.
            </p>
          </Card>
          <Card data-reveal className="border-emerald-200/70 bg-emerald-50/40 p-6">
            <h3 className="font-display text-xl font-medium text-text">Our Solution</h3>
            <p className="mt-2.5 text-sm leading-7 text-muted">
              Admin-reviewed KYC, itemized quotes with negotiation, 6-digit Start OTP, extra
              material approvals, and completion photo sign-off.
            </p>
          </Card>
        </div>
      </section>

      {/* Team & Culture with Photo */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <img
              src={siteMedia.team}
              alt="KarigarHai product and operations team"
              className="aspect-[4/3] w-full rounded-[1.5rem] object-cover shadow-soft sm:col-span-2"
            />
            <img
              src={siteMedia.cleaner}
              alt="Verified home care partner"
              className="aspect-[16/10] w-full rounded-2xl object-cover object-top shadow-sm"
            />
            <img
              src={siteMedia.plumber}
              alt="Verified plumbing partner"
              className="aspect-[16/10] w-full rounded-2xl object-cover object-top shadow-sm"
            />
          </div>

          <div data-reveal>
            <p className="font-display text-xs uppercase tracking-[0.32em] text-brand-500">
              Team &amp; Culture
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.05em] text-text md:text-4xl">
              Built with empathy, craft, and technology.
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              Developed by Astitva Technologies, our engineers, operations specialists, and support
              teams work alongside local karigars to make neighborhood services dependable.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-text">
              {['Dignity of Labor First', 'Community-Driven', 'Multi-Language Access'].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-brand-500" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Timeline */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 lg:px-8">
        <SectionHeading
          eyebrow="Roadmap"
          title="Building the future of local services"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roadmap.map(([phase, title, desc]) => (
            <Card key={phase} data-reveal className="p-5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-500" />
                <p className="font-display text-xs uppercase tracking-[0.2em] text-brand-500">
                  {phase}
                </p>
              </div>
              <h3 className="mt-3 font-display text-lg font-medium text-text">{title}</h3>
              <p className="mt-2 text-xs leading-6 text-muted">{desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Dark Teal CTA Banner matching Reference 3 */}
      <section className="mx-auto max-w-7xl px-4 py-10 pb-20 sm:px-5 lg:px-8">
        <Card className="relative overflow-hidden border-brand-600/30 p-7 sm:p-10">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-600 via-brand-500 to-slate-950" />
          <div className="relative flex flex-col items-start justify-between gap-4 text-white md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-[-0.04em] sm:text-3xl">
                Be part of our journey
              </h2>
              <p className="mt-1.5 text-sm text-white/80">
                Join KarigarHai as a Customer or Verified Service Provider today.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                variant="ghost"
                className="border-white/25 bg-white text-slate-950 hover:bg-white/90"
              >
                <a href="https://app.karigarhai.com/" target="_blank" rel="noreferrer">
                  Join as a Professional
                </a>
              </Button>
              <Button
                asChild
                variant="ghost"
                className="border-white/25 bg-white/10 text-white hover:bg-white/15"
              >
                <Link to="/contact">Contact Team</Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}

function TrustSafetyPage({ route }: GenericPageProps) {
  const { t } = useLanguage();
  const pillars = [
    ['Aadhaar & PAN KYC', 'Every provider submits Aadhaar, PAN, and bank details reviewed by an Admin before bidding.'],
    ['6-Digit Start OTP', 'Unlocked only after payment checkout; ensures the right verified provider starts work on-site.'],
    ['Extra Material Approval', 'Mid-job parts require customer review and approval in-app—zero surprise billing.'],
    ['Completion Photo Review', 'Providers upload after-work photos; customers inspect and approve before sign-off.'],
    ['2FA Admin Operations', 'Administrators sign in with two-factor authentication to monitor KYC, disputes, and payouts.'],
    ['Job-Linked Disputes & Tickets', 'Customers and providers can open support tickets tied directly to a specific Job ID.'],
  ];

  return (
    <div data-page={route.path} className="pt-24 sm:pt-28">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 lg:px-8 lg:py-12" data-reveal>
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.34em] text-brand-500">
              {t.pages.trust.eyebrow}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-[2.2rem] leading-[1.04] tracking-[-0.055em] text-balance sm:text-5xl md:text-6xl">
              {t.pages.trust.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {t.pages.trust.desc}
            </p>
          </div>
          <Card className="p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['KYC Queue', 'Manual Admin review', ShieldCheck],
                ['Start OTP', 'On-site 6-digit check', KeyRound],
                ['Photo Proof', 'Before & after review', CheckCircle2],
                ['2FA Portal', 'Admin oversight', Globe],
              ].map(([title, sub, Icon]) => {
                const TileIcon = Icon as typeof ShieldCheck;
                return (
                  <div key={title as string} className="rounded-2xl border border-line bg-bg p-4">
                    <TileIcon className="h-5 w-5 text-brand-500" />
                    <p className="mt-3 font-display text-lg font-medium">{title as string}</p>
                    <p className="mt-1 text-xs text-muted">{sub as string}</p>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 pb-20 sm:px-5 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map(([title, desc]) => (
            <Card key={title} data-reveal className="p-6">
              <p className="font-display text-xl font-medium text-text">{title}</p>
              <p className="mt-3 text-sm leading-7 text-muted">{desc}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

function FaqPage({ route }: GenericPageProps) {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [activeCat, setActiveCat] = useState<string>('All');

  const categories = ['All', ...categorizedFaqs.map((g) => g.category)];

  const visibleGroups = useMemo(() => {
    const q = search.trim().toLowerCase();
    return categorizedFaqs
      .filter((g) => activeCat === 'All' || g.category === activeCat)
      .map((g) => ({
        ...g,
        items: q
          ? g.items.filter(
              (item) =>
                item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q),
            )
          : g.items,
      }))
      .filter((g) => g.items.length > 0);
  }, [search, activeCat]);

  return (
    <div data-page={route.path} className="pt-24 sm:pt-28">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 lg:px-8 lg:py-12" data-reveal>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.34em] text-brand-500">
              {t.pages.faq.eyebrow}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-[2.2rem] leading-[1.04] tracking-[-0.055em] text-balance sm:text-5xl md:text-6xl">
              {t.pages.faq.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {t.pages.faq.desc}
            </p>
          </div>
          <Card className="p-5 sm:p-6">
            <label className="flex items-center gap-3 rounded-2xl border border-line bg-bg px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-brand-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search e.g. Start OTP, Aadhaar, invoice, refund..."
                className="w-full bg-transparent text-sm text-text placeholder:text-muted focus:outline-none"
              />
            </label>
            <div className="mt-4 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-xs font-medium transition',
                    activeCat === cat
                      ? 'border-brand-500 bg-brand-500 text-white'
                      : 'border-line bg-bg text-muted hover:text-text',
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 pb-20 sm:px-5 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {visibleGroups.map((group) => (
            <Card key={group.category} data-reveal className="p-6">
              <div className="flex items-center gap-3">
                <HelpCircle className="h-5 w-5 text-brand-500" />
                <h2 className="font-display text-xl font-medium sm:text-2xl">{group.category}</h2>
              </div>
              <FaqAccordion items={group.items} />
            </Card>
          ))}
        </div>
        {visibleGroups.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="font-display text-xl">No matching questions</p>
            <p className="mt-2 text-sm text-muted">Try another keyword or reset the category filter.</p>
          </Card>
        ) : null}
      </section>
    </div>
  );
}

function PricingPage({ route }: GenericPageProps) {
  const { t } = useLanguage();
  const pricingModes = [
    ['Fixed Price', 'Best for well-defined repairs like fan installation, tap replacement, or AC servicing.'],
    ['Hourly Rate', 'Ideal for troubleshooting short circuits, diagnostics, or flexible small tasks.'],
    ['Daily Rate', 'Built for painting, carpentry, masonry, or multi-day home renovation work.'],
  ];

  return (
    <div data-page={route.path} className="pt-24 sm:pt-28">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 lg:px-8 lg:py-12" data-reveal>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.34em] text-brand-500">
              {t.pages.pricing.eyebrow}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-[2.2rem] leading-[1.04] tracking-[-0.055em] text-balance sm:text-5xl md:text-6xl">
              {t.pages.pricing.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {t.pages.pricing.desc}
            </p>
          </div>
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-muted">Sample Quote Breakdown</p>
                <p className="mt-1 font-display text-xl font-medium">AC Servicing &amp; Check</p>
              </div>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600">
                Paid · PDF Ready
              </span>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between text-muted">
                <span>Labor Cost</span>
                <span className="font-medium text-text">₹650</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Inspection / Visiting Fee</span>
                <span className="font-medium text-text">₹200</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Service Warranty</span>
                <span className="font-medium text-brand-600">30 Days</span>
              </div>
              <div className="flex justify-between border-t border-line pt-3 font-display text-base font-medium text-text">
                <span>Total Quote</span>
                <span>₹850</span>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 pb-20 sm:px-5 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {pricingModes.map(([title, desc]) => (
            <Card key={title} data-reveal className="p-6">
              <FileText className="h-5 w-5 text-brand-500" />
              <h2 className="mt-4 font-display text-2xl font-medium">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{desc}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

function BlogPage({ route }: GenericPageProps) {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(blogArticles[0].slug);

  const blogImgs = [
    siteMedia.painter,
    siteMedia.electrician,
    siteMedia.gardener,
    siteMedia.plumber,
    siteMedia.cleaner,
    siteMedia.team,
  ];

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return blogArticles;
    return blogArticles.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q),
    );
  }, [search]);

  return (
    <div data-page={route.path} className="pt-24 sm:pt-28">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 lg:px-8 lg:py-12" data-reveal>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.34em] text-brand-500">
              {t.pages.blog.eyebrow}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-[2.2rem] leading-[1.04] tracking-[-0.055em] text-balance sm:text-5xl md:text-6xl">
              {t.pages.blog.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {t.pages.blog.desc}
            </p>
          </div>
          <Card className="p-5 sm:p-6">
            <label className="flex items-center gap-3 rounded-2xl border border-line bg-bg px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-brand-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search guides (e.g. Start OTP, KYC, quotes)..."
                className="w-full bg-transparent text-sm text-text placeholder:text-muted focus:outline-none"
              />
            </label>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 pb-20 sm:px-5 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, idx) => {
            const expanded = expandedSlug === post.slug;
            return (
              <Card key={post.slug} data-reveal className="flex flex-col justify-between overflow-hidden p-5 sm:p-6">
                <div>
                  <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-2xl">
                    <img
                      src={blogImgs[idx % blogImgs.length]}
                      alt={post.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 font-medium text-brand-600">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-medium leading-snug text-text">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-7 text-muted">{post.excerpt}</p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setExpandedSlug(expanded ? null : post.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-500"
                  >
                    {expanded ? 'Hide takeaways' : 'Read key takeaways'}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <AnimatePresence initial={false}>
                    {expanded ? (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="mt-4 space-y-2 overflow-hidden border-t border-line pt-4 text-xs leading-6 text-muted"
                      >
                        {post.takeaways.map((t) => (
                          <li key={t} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </motion.ul>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function ContactPage({ route }: GenericPageProps) {
  const { t } = useLanguage();
  const [selectedTopic, setSelectedTopic] = useState('Booking & Start OTP');

  const topics = [
    ['Booking & Start OTP', 'Help with posting a 5-step request, quotes, or 6-digit Start OTP.'],
    ['Payments & Refunds', 'Checkout issues, itemized PDF invoices, or wallet refund tracking.'],
    ['Provider KYC Review', 'Aadhaar, PAN, or bank verification status and resubmission help.'],
    ['Job Dispute', 'Support tickets linked to an active or completed Job ID.'],
  ];

  return (
    <div data-page={route.path} className="pt-24 sm:pt-28">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 lg:px-8 lg:py-12" data-reveal>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.34em] text-brand-500">
              {t.pages.contact.eyebrow}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-[2.2rem] leading-[1.04] tracking-[-0.055em] text-balance sm:text-5xl md:text-6xl">
              {t.pages.contact.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {t.pages.contact.desc}
            </p>
          </div>
          <Card className="p-5 sm:p-6">
            <p className="text-xs uppercase tracking-[0.24em] text-muted">Select Support Topic</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {topics.map(([title, desc]) => {
                const active = selectedTopic === title;
                return (
                  <button
                    key={title}
                    type="button"
                    onClick={() => setSelectedTopic(title)}
                    className={cn(
                      'rounded-2xl border p-4 text-left transition',
                      active
                        ? 'border-brand-400 bg-brand-50/70'
                        : 'border-line bg-bg hover:border-brand-200',
                    )}
                  >
                    <p className="font-display text-base font-medium text-text">{title}</p>
                    <p className="mt-1 text-xs leading-5 text-muted">{desc}</p>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 pb-20 sm:px-5 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <Card className="p-6" data-reveal>
            <p className="font-display text-xs uppercase tracking-[0.32em] text-brand-500">
              Direct Channels
            </p>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.04em] sm:text-4xl">
              Fastest ways to reach us
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Selected topic: <span className="font-medium text-text">{selectedTopic}</span>. Use any
              channel below for direct assistance.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href={`mailto:hello@karigarhai.com?subject=${encodeURIComponent(selectedTopic)}`}
                className="flex items-center gap-3 rounded-2xl border border-line bg-bg px-4 py-4 text-sm font-medium text-text transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-500">
                  <Mail className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.28em] text-muted">Email</span>
                  hello@karigarhai.com
                </span>
              </a>
              <a
                href="tel:+919099807800"
                className="flex items-center gap-3 rounded-2xl border border-line bg-bg px-4 py-4 text-sm font-medium text-text transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-500">
                  <PhoneCall className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.28em] text-muted">Helpline</span>
                  +91 9099 807 800
                </span>
              </a>
              <a
                href="https://wa.me/919099807800"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-line bg-bg px-4 py-4 text-sm font-medium text-text transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-500">
                  <WhatsAppMark className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.28em] text-muted">WhatsApp Business</span>
                  Chat with KarigarHai Support
                </span>
              </a>
            </div>
          </Card>

          <Card className="p-6" data-reveal>
            <p className="font-display text-xs uppercase tracking-[0.32em] text-brand-500">
              In-App Support Features
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                ['Job-Linked Tickets', 'Create support tickets directly from any active or past service request.'],
                ['Ticket Conversations', 'Reply to support agents in-app and track resolution updates in real time.'],
                ['WhatsApp Notifications', 'Receive timely booking, bid, and payout alerts via WhatsApp Business.'],
                ['Multi-Language Help', 'Support and FAQs available in English, Hindi, and Gujarati.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-line bg-bg p-4">
                  <p className="font-display text-lg font-medium">{title}</p>
                  <p className="mt-2 text-xs leading-6 text-muted">{text}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}

function LegalPage({
  title,
  subtitle,
  sections,
  route,
}: {
  title: string;
  subtitle: string;
  sections: LegalSection[];
  route: RouteGroup;
}) {
  return (
    <div data-page={route.path} className="pt-24 sm:pt-28">
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-5 lg:px-8">
        <div className="space-y-4">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-brand-500">{title}</p>
          <h1 className="font-display text-3xl tracking-[-0.05em] text-balance sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="text-sm leading-7 text-muted">{subtitle}</p>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            Developed by <span className="text-text">Astitva Technologies</span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-5 lg:px-8">
        <div className="grid gap-4">
          {sections.map((section, index) => (
            <Card key={section.heading} className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-lg font-medium sm:text-2xl">{section.heading}</p>
                <span className="text-xs uppercase tracking-[0.28em] text-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-muted">{section.body}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

function FallbackPage({ route }: GenericPageProps) {
  return (
    <div data-page={route.path} className="pt-24 sm:pt-28">
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-5 lg:px-8">
        <Card className="p-8">
          <h1 className="font-display text-3xl tracking-[-0.05em] text-balance sm:text-5xl">
            {route.title}
          </h1>
          <p className="mt-4 text-sm leading-7 text-muted">
            Explore our core flows on the Home or How It Works pages.
          </p>
        </Card>
      </section>
    </div>
  );
}

const privacySections: LegalSection[] = [
  { heading: 'Information collected', body: 'We collect only the details needed to create accounts, process bookings, and provide support.' },
  { heading: 'Personal data', body: 'This includes your name, phone number, email, saved addresses, and profile details you choose to share.' },
  { heading: 'Identity documents', body: 'Provider KYC requires Aadhaar, PAN, professional profile, and bank account details for verification and payouts.' },
  { heading: 'Location', body: 'Location data is used to pin job sites, match nearby providers within 5–50 km, and show distance indicators.' },
  { heading: 'Payments & Wallet', body: 'Payment and payout transactions are processed securely for online checkout, invoices, refunds, and bank withdrawals.' },
  { heading: 'Communications', body: 'In-app chats, support tickets, and notifications are stored to coordinate jobs and resolve disputes.' },
  { heading: 'Security & Retention', body: 'We use access controls and encryption safeguards to protect records for operational and legal compliance.' },
  { heading: 'Contact information', body: 'Questions about privacy can be sent to hello@karigarhai.com or via the Contact page.' },
];

const termsSections: LegalSection[] = [
  { heading: 'Eligibility & Accounts', body: 'Users sign in via mobile number and 6-digit OTP and must provide accurate profile and location details.' },
  { heading: 'Marketplace Role', body: 'KarigarHai connects Customers with KYC-verified Service Providers, overseen by Platform Administration.' },
  { heading: 'Bidding & Negotiation', body: 'Providers submit itemized bids (labor, inspection fee, warranty); customers may negotiate or accept before checkout.' },
  { heading: 'Start OTP & Execution', body: 'Online checkout unlocks a 6-digit Start OTP which the customer shares on-site to begin work.' },
  { heading: 'Extra Materials & Completion', body: 'Mid-job extra material requests require customer approval. Completion photos must be reviewed and approved by the customer.' },
  { heading: 'Cancellations, Refunds & Disputes', body: 'Active requests may be cancelled or disputed in-app; refunds and disputes are reviewed using job logs, chats, and photos.' },
  { heading: 'Contact information', body: 'Questions about these terms can be sent to hello@karigarhai.com or via the Contact page.' },
];

const cookieSections: LegalSection[] = [
  { heading: 'Cookie overview', body: 'Cookies help the site remember sessions, language preferences (English, Hindi, Gujarati), and usability settings.' },
  { heading: 'Essential cookies', body: 'Required for basic navigation, authentication state, and security protections.' },
  { heading: 'Functional & Preference cookies', body: 'Remember display preferences and active service locations.' },
  { heading: 'Browser controls', body: 'You can clear or block cookies anytime in your browser settings.' },
];
