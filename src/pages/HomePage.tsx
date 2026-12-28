import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Check,
  CircleDot,
  FileText,
  Globe,
  KeyRound,
  MapPin,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroStage } from '../components/home/HeroStage';
import { LifecycleShowcase } from '../components/home/LifecycleShowcase';
import { ProviderRadiusDemo } from '../components/home/ProviderRadiusDemo';
import { FaqAccordion } from '../components/home/FaqAccordion';
import { PhoneShowcaseBanner } from '../components/home/PhoneShowcaseBanner';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Marquee } from '../components/shared/Marquee';
import { SectionHeading } from '../components/section/SectionHeading';
import {
  blogHighlights,
  categoryItems,
  faqPreviewItems,
  featureItems,
  postRequestSteps,
  statItems,
} from '../data/home';
import { siteMedia } from '../data/media';
import { useLanguage } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { fetchCategories, type ApiCategory } from '../lib/categoriesApi';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const [heroQuery, setHeroQuery] = useState('');
  const [city, setCity] = useState('Ahmedabad');
  const [apiCategories, setApiCategories] = useState<ApiCategory[] | null>(null);
  const { t } = useLanguage();

  useScrollReveal('[data-home-root]');

  useEffect(() => {
    const controller = new AbortController();
    fetchCategories({ limit: 8, sortBy: 'name', sortOrder: 'asc' }, controller.signal)
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setApiCategories(data);
        }
      })
      .catch(() => {
        // Fallback to local categoryItems when API is unavailable
      });
    return () => controller.abort();
  }, []);

  const displayedCategories = useMemo(() => {
    if (!apiCategories) return categoryItems;
    return apiCategories.map((cat, idx) => {
      const fallback = categoryItems[idx % categoryItems.length];
      const subs = (cat.subcategories ?? cat.specializations ?? []).map((s) => s.name);
      return {
        label: cat.name,
        subcategories: subs.length > 0 ? subs.join(', ') : cat.description || fallback.subcategories,
        tag: subs.length > 0 ? `${subs.length} services` : fallback.tag,
        image: cat.imageUrl || cat.image || fallback.image,
        icon: fallback.icon,
      };
    });
  }, [apiCategories]);

  useEffect(() => {
    if (!heroRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const compact = window.matchMedia('(max-width: 767px)').matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
      tl.from('[data-hero-kicker]', { opacity: 0, y: 12, duration: 0.4 })
        .from('[data-hero-title] span', { opacity: 0, y: 16, stagger: 0.03, duration: 0.4 }, '-=0.2')
        .from('[data-hero-copy]', { opacity: 0, y: 10, duration: 0.35 }, '-=0.2')
        .from('[data-hero-search]', { opacity: 0, y: 10, duration: 0.35 }, '-=0.15')
        .from('[data-hero-stage]', { opacity: 0, y: 16, duration: 0.5 }, '-=0.25');

      if (!compact) {
        gsap.fromTo(
          '[data-hero-float]',
          { y: 0 },
          {
            y: -5,
            repeat: -1,
            yoyo: true,
            duration: 4.5,
            ease: 'sine.inOut',
          },
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim();
    navigate(q ? `/services?q=${encodeURIComponent(q)}` : '/services');
  };

  return (
    <div data-home-root>
      {/* Hero Section */}
      <section ref={heroRef} className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(235,246,247,0.55)),radial-gradient(circle_at_14%_18%,rgba(47,140,151,0.14),transparent_28%),radial-gradient(circle_at_82%_20%,rgba(216,128,77,0.09),transparent_20%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 pb-10 pt-20 sm:gap-8 sm:px-5 sm:pb-12 sm:pt-24 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-8 lg:pb-16 lg:pt-28">
          <div className="relative z-10 flex max-w-[40rem] flex-col">
            <div
              data-hero-kicker
              className="inline-flex w-fit items-center gap-2 rounded-full border border-line/70 bg-white/90 px-3.5 py-1.5 backdrop-blur-xl"
            >
              <CircleDot className="h-3.5 w-3.5 text-brand-500" />
              <span className="font-display text-[0.65rem] uppercase tracking-[0.28em] text-brand-600">
                {t.home.heroBadge}
              </span>
            </div>

            <h1
              data-hero-title
              className="mt-5 font-display text-[clamp(2.15rem,8vw,4.35rem)] font-medium leading-[0.98] tracking-[-0.055em] text-text text-balance"
            >
              <span className="block">{t.home.heroTitle1}</span>
              <span className="block text-brand-500">{t.home.heroTitle2}</span>
              <span className="block">{t.home.heroTitle3}</span>
            </h1>

            <p
              data-hero-copy
              className="mt-4 max-w-[33rem] text-sm leading-7 text-muted sm:text-base"
            >
              {t.home.heroCopy}
            </p>

            {/* Interactive Search Bar matching reference */}
            <form
              data-hero-search
              onSubmit={handleHeroSearch}
              className="mt-6 flex flex-col gap-2 rounded-2xl border border-line bg-white p-2 shadow-soft sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-2.5 px-2.5">
                <Search className="h-4 w-4 shrink-0 text-brand-500" />
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder={t.home.searchPlaceholder}
                  className="w-full bg-transparent py-1.5 text-sm text-text placeholder:text-muted focus:outline-none"
                />
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-line pt-2 sm:border-l sm:border-t-0 sm:pl-2 sm:pt-0">
                <label className="flex items-center gap-1.5 px-2 text-xs font-medium text-text">
                  <MapPin className="h-3.5 w-3.5 text-brand-500" />
                  <select
                    aria-label="Select city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="bg-transparent text-xs font-medium text-text focus:outline-none"
                  >
                    {['Ahmedabad', 'Surat', 'Mumbai', 'Vadodara', 'Rajkot'].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
                <Button type="submit" size="sm" className="shrink-0">
                  {t.home.searchBtn}
                </Button>
              </div>
            </form>

            {/* Popular Tags + CTAs */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted">
              <span className="font-medium text-text">{t.home.popular}</span>
              {['Plumber', 'Electrician', 'AC Repair', 'Painter', 'Carpenter'].map((tag) => (
                <Link
                  key={tag}
                  to={`/services?q=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-line bg-white/85 px-3 py-1 transition hover:border-brand-300 hover:text-brand-600"
                >
                  {tag}
                </Link>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-muted sm:gap-5">
              {t.home.trustPills.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-brand-500" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <HeroStage />
        </div>
      </section>

      <Marquee items={statItems} />

      {/* Category Cards with Real Photo Thumbnails */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-5 sm:py-16 lg:px-8 lg:py-20">
        <div data-reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={t.home.catEyebrow}
            title={t.home.catTitle}
            description={t.home.catDesc}
          />
          <Button asChild variant="ghost" className="w-fit shrink-0">
            <Link to="/services">
              {t.home.allServices} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {displayedCategories.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={`/services?q=${encodeURIComponent(item.label)}`}
                className="block"
              >
                <Card
                  data-reveal
                  className="group flex h-full items-center justify-between gap-3 p-4 transition hover:-translate-y-1 hover:border-brand-200"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-500">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="rounded-full bg-bg px-2 py-0.5 text-[10px] font-medium text-muted">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-medium tracking-[-0.03em] text-text group-hover:text-brand-600">
                      {item.label}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted">
                      {item.subcategories}
                    </p>
                  </div>
                  <img
                    src={item.image}
                    alt={item.label}
                    className="h-20 w-20 shrink-0 rounded-2xl object-cover object-top transition group-hover:scale-105"
                  />
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3 Simple Steps + 5-Step Request Flow */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-14 lg:px-8 lg:py-16">
        <div data-reveal>
          <SectionHeading
            eyebrow={t.home.hiwEyebrow}
            title={t.home.hiwTitle}
            description={t.home.hiwDesc}
          />
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {[
            ['01', t.home.steps[0].title, t.home.steps[0].copy, siteMedia.painter],
            ['02', t.home.steps[1].title, t.home.steps[1].copy, siteMedia.plumber],
            ['03', t.home.steps[2].title, t.home.steps[2].copy, siteMedia.cleaner],
          ].map(([step, title, copy, img]) => (
            <Card key={title} data-reveal className="group overflow-hidden p-5 transition hover:-translate-y-1">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-bg">
                <img
                  src={img}
                  alt={title}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/92 px-3 py-1 font-display text-xs font-semibold tracking-[0.2em] text-brand-600 shadow-sm">
                  STEP {step}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.04em] text-text sm:text-2xl">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-muted">{copy}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Interactive End-to-End Lifecycle & Role Switcher */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 lg:px-8">
        <LifecycleShowcase />
      </section>

      {/* Interactive Provider Experience & Start OTP Payments */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card data-reveal className="overflow-hidden p-6 sm:p-7">
            <p className="font-display text-xs uppercase tracking-[0.32em] text-brand-500">
              {t.home.providerEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.055em] text-text md:text-4xl">
              {t.home.providerTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">{t.home.providerDesc}</p>
            <ProviderRadiusDemo />
          </Card>

          <Card data-reveal className="overflow-hidden p-6 sm:p-7">
            <p className="font-display text-xs uppercase tracking-[0.32em] text-brand-500">
              {t.home.payEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.055em] text-text md:text-4xl">
              {t.home.payTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">{t.home.payDesc}</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {t.home.paymentSteps.map(([num, heading, body]) => (
                <div
                  key={num}
                  className="rounded-2xl border border-line bg-bg p-4 transition hover:border-brand-200 hover:bg-white"
                >
                  <p className="text-xs uppercase tracking-[0.28em] text-brand-500">{num}</p>
                  <p className="mt-2 font-display text-base font-medium text-text">{heading}</p>
                  <p className="mt-1.5 text-xs leading-6 text-muted">{body}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Social Proof with Real Avatars */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-14 lg:px-8 lg:py-16">
        <Card data-reveal className="p-6 sm:p-7">
          <p className="font-display text-xs uppercase tracking-[0.32em] text-brand-500">
            {t.home.testiEyebrow}
          </p>
          <h2 className="mt-3 max-w-[18ch] font-display text-3xl font-medium tracking-[-0.055em] text-text md:text-4xl">
            {t.home.testiTitle}
          </h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {t.home.testimonials.map(([quote, name, role], idx) => {
              const avatars = [siteMedia.cleaner, siteMedia.electrician, siteMedia.plumber];
              const avatar = avatars[idx % avatars.length];
              return (
              <div
                key={name}
                className="flex flex-col justify-between rounded-2xl border border-line bg-bg p-4"
              >
                <div>
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-text">“{quote}”</p>
                </div>
                <div className="mt-4 flex items-center gap-2.5 border-t border-line pt-3">
                  <img
                    src={avatar}
                    alt={name}
                    className="h-8 w-8 rounded-full object-cover object-top"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-text">{name}</p>
                    <p className="truncate text-[11px] text-muted">{role}</p>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </Card>
      </section>

      {/* Dark Teal Phone Showcase Banner */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-5 lg:px-8">
        <PhoneShowcaseBanner />
      </section>

      {/* Interactive FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-10 pb-16 sm:px-5 sm:py-14 sm:pb-20 lg:px-8 lg:py-16 lg:pb-24">
        <Card data-reveal className="p-6 sm:p-8">
          <SectionHeading eyebrow={t.home.faqEyebrow} title={t.home.faqTitle} />
          <FaqAccordion items={t.home.faqs} />
        </Card>
      </section>
    </div>
  );
}
