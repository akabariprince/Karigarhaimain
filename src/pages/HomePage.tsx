import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { useState, type CSSProperties, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  FileText,
  KeyRound,
  Languages,
  MessagesSquare,
  PackageCheck,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { AppShowcase } from '../components/home/AppShowcase';
import { FaqAccordion } from '../components/home/FaqAccordion';
import { HeroStage } from '../components/home/HeroStage';
import { HowItWorksSteps } from '../components/home/HowItWorksSteps';
import { LifecycleShowcase } from '../components/home/LifecycleShowcase';
import { PopularCategories } from '../components/home/PopularCategories';
import { ProviderRadiusDemo } from '../components/home/ProviderRadiusDemo';
import { ServiceSearch } from '../components/home/ServiceSearch';
import { SectionHeading } from '../components/section/SectionHeading';
import { Marquee } from '../components/shared/Marquee';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Photo } from '../components/ui/Photo';
import { useLanguage } from '../context/LanguageContext';
import { statItems } from '../data/home';
import { siteMedia } from '../data/media';
import { blogArticles } from '../data/pages';
import { useCategories } from '../hooks/useCategories';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { cn } from '../lib/cn';

const container = 'mx-auto max-w-7xl px-4 sm:px-5 lg:px-8';
const whyIcons = [ShieldCheck, FileText, MessagesSquare, KeyRound, PackageCheck, Languages];
const guidePhotos = [siteMedia.painter, siteMedia.electrician, siteMedia.gardener];

const revealDelay = (index: number) => ({ '--reveal-delay': `${index * 70}ms` }) as CSSProperties;

/** First letter with its vowel signs, and the whole cluster for Hindi and Gujarati conjuncts. */
const initial = (name: string) => name.match(/^\P{M}(?:[\u094D\u0ACD]\P{M}|\p{M})*/u)?.[0] ?? '';

const heroBubbles = [
  { left: '8%', top: '22%', size: 8, duration: 5.5, delay: 0 },
  { left: '16%', top: '68%', size: 12, duration: 7, delay: 0.8 },
  { left: '28%', top: '35%', size: 6, duration: 6, delay: 1.4 },
  { left: '38%', top: '78%', size: 10, duration: 6.5, delay: 0.4 },
  { left: '48%', top: '18%', size: 7, duration: 5.8, delay: 1.1 },
  { left: '58%', top: '62%', size: 11, duration: 7.2, delay: 0.6 },
  { left: '72%', top: '24%', size: 9, duration: 6.2, delay: 1.8 },
  { left: '82%', top: '74%', size: 13, duration: 7.5, delay: 0.2 },
  { left: '90%', top: '42%', size: 7, duration: 5.4, delay: 1.5 },
  { left: '22%', top: '14%', size: 6, duration: 6.8, delay: 2.0 },
];

export default function HomePage() {
  const { t } = useLanguage();
  const { categories, failed, retry } = useCategories();
  const [heroHovered, setHeroHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28 });
  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(23, 87, 98, 0.16), transparent 70%)`;

  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
    if (!heroHovered) setHeroHovered(true);
  };

  useScrollReveal('[data-home-root]');

  return (
    <div data-home-root>
      {/* Hero */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setHeroHovered(false)}
        className="relative overflow-hidden"
      >
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          animate={{ opacity: heroHovered ? 1 : 0 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute inset-0 -z-10"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {heroBubbles.map((b, i) => (
            <motion.span
              key={i}
              style={{ left: b.left, top: b.top, width: b.size, height: b.size }}
              animate={{
                y: [0, -26, 0],
                opacity: [0.18, 0.52, 0.18],
                scale: [1, 1.18, 1],
              }}
              transition={{
                duration: b.duration,
                delay: b.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-brand-500/25 ring-1 ring-brand-400/30"
            />
          ))}
        </div>
        <div
          className={cn(
            container,
            'grid items-center gap-10 pb-12 pt-28 sm:pb-16 sm:pt-32 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pb-20',
          )}
        >
        <div className="min-w-0 animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-panel py-1.5 pl-2.5 pr-3.5 text-sm font-semibold text-brand-600">
            <BadgeCheck className="h-4 w-4 shrink-0 text-brand-500" />
            {t.home.heroBadge}
          </p>

          <h1 className="mt-5 font-display text-[clamp(1.85rem,9.2vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-text lg:text-[clamp(2.75rem,4.4vw,3.9rem)]">
            <span className="block">{t.home.heroTitle1}</span>
            <span className="block text-brand-500">{t.home.heroTitle2}</span>
            <span className="block">{t.home.heroTitle3}</span>
          </h1>

          <p className="mt-5 max-w-[34rem] text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {t.home.heroCopy}
          </p>

          <ServiceSearch categories={categories} />

          <div className="mt-5 flex min-h-[2.25rem] flex-wrap items-center gap-2 text-sm">
            {categories?.length ? (
              <>
                <span className="mr-1 font-semibold text-text">{t.home.popular}</span>
                {categories.slice(0, 4).map((category) => (
                  <Link
                    key={category.id}
                    to={`/services?q=${encodeURIComponent(category.name)}`}
                    className="inline-flex h-9 animate-rise items-center rounded-full border border-line bg-panel px-3.5 font-medium text-muted transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600"
                  >
                    {category.name}
                  </Link>
                ))}
              </>
            ) : null}
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {t.home.trustPills.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-brand-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <HeroStage />
        </div>
      </section>

      <Marquee items={statItems} />

      {/* Service categories */}
      <section className={cn(container, 'py-16 sm:py-20 lg:py-28')}>
        <div
          data-reveal
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <SectionHeading
            eyebrow={t.home.catEyebrow}
            title={t.home.catTitle}
            description={t.home.catDesc}
          />
          <Button asChild variant="ghost" className="w-fit shrink-0">
            <Link to="/services">
              {t.ui.viewAll} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <PopularCategories categories={categories} failed={failed} onRetry={retry} />
      </section>

      {/* How it works */}
      <section className="border-y border-line bg-panel">
        <div className={cn(container, 'py-16 sm:py-20 lg:py-28')}>
          <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow={t.home.hiwEyebrow}
              title={t.home.hiwTitle}
              description={t.home.hiwDesc}
            />
            <Button asChild variant="ghost" className="w-fit shrink-0">
              <Link to="/how-it-works">
                {t.home.seeWalkthrough} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <HowItWorksSteps />
        </div>
      </section>

      {/* Mobile app */}
      <section className={cn(container, 'pt-16 sm:pt-20 lg:pt-28')}>
        <AppShowcase />
      </section>

      {/* Why KarigarHai */}
      <section
        className={cn(
          container,
          'grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28',
        )}
      >
        <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow={t.home.whyEyebrow} title={t.home.whyTitle} />
          <Button asChild variant="ghost" className="mt-7">
            <Link to="/about">
              {t.home.exploreStory} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:gap-y-12">
          {t.ui.whyItems.map(([title, copy], index) => {
            const Icon = whyIcons[index];
            return (
              <li key={title} data-reveal style={revealDelay(index % 2)} className="group">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand-600 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                  <Icon className="h-[1.375rem] w-[1.375rem]" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-text">
                  {title}
                </h3>
                <p className="mt-1.5 text-base leading-7 text-muted">{copy}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Job lifecycle and role switcher */}
      <section className={cn(container, 'pb-16 sm:pb-20 lg:pb-28')}>
        <LifecycleShowcase />
      </section>

      {/* Provider tools and payment protection */}
      <section className={cn(container, 'pb-16 sm:pb-20 lg:pb-28')}>
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Card data-reveal className="p-5 py-7 sm:p-8 lg:p-11">
            <SectionHeading
              eyebrow={t.home.providerEyebrow}
              title={t.home.providerTitle}
              description={t.home.providerDesc}
            />
            <ProviderRadiusDemo />
          </Card>

          <div
            data-reveal
            style={revealDelay(1)}
            className="rounded-3xl bg-brand-600 p-5 py-7 text-white sm:p-8 lg:p-11"
          >
            <p className="font-display text-sm font-semibold text-brand-200">{t.home.payEyebrow}</p>
            <h2 className="mt-2.5 text-balance font-display text-[clamp(1.75rem,3.4vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
              {t.home.payTitle}
            </h2>
            <p className="mt-4 text-base leading-7 text-white/80">{t.home.payDesc}</p>
            <ol className="mt-8">
              {t.home.paymentSteps.map(([num, heading, body]) => (
                <li
                  key={num}
                  className="relative flex gap-4 pb-7 before:absolute before:bottom-0 before:left-[1.2rem] before:top-10 before:w-px before:bg-white/25 last:pb-0 last:before:hidden"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/30 font-display text-sm font-semibold">
                    {num}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="font-display text-lg font-semibold leading-snug">{heading}</h3>
                    <p className="mt-1 text-[0.9375rem] leading-6 text-white/80">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-line bg-panel">
        <div className={cn(container, 'py-16 sm:py-20 lg:py-28')}>
          <div data-reveal>
            <SectionHeading eyebrow={t.home.testiEyebrow} title={t.home.testiTitle} />
          </div>
          {/* Swipeable on phones, three columns from md up */}
          <div className="no-scrollbar -mx-4 mt-9 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:-mx-5 sm:scroll-px-5 sm:px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 lg:mt-12 lg:gap-7">
            {t.home.testimonials.map(([quote, name, role], index) => (
              <figure
                key={name}
                data-reveal
                style={revealDelay(index)}
                className="flex w-[84%] shrink-0 snap-start flex-col justify-between gap-8 rounded-3xl bg-brand-50 p-6 transition-colors duration-300 hover:bg-brand-100 sm:w-[60%] md:w-auto lg:p-8"
              >
                <div>
                  <div role="img" aria-label="5 out of 5 stars" className="flex gap-1 text-amber-400">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-pretty font-display text-lg font-medium leading-8 tracking-[-0.01em] text-text lg:text-xl lg:leading-8">
                    “{quote}”
                  </blockquote>
                </div>
                <figcaption className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-500 font-display text-lg font-semibold text-white"
                  >
                    {initial(name)}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-text">{name}</span>
                    <span className="block text-sm text-muted">{role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className={cn(container, 'pt-16 sm:pt-20 lg:pt-28')}>
        <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={t.home.guidesEyebrow}
            title={t.home.guidesTitle}
            description={t.home.guidesDesc}
          />
          <Button asChild variant="ghost" className="w-fit shrink-0">
            <Link to="/blog">
              {t.ui.readGuides} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <ul className="mt-9 grid gap-x-7 gap-y-9 md:grid-cols-3 lg:mt-12">
          {blogArticles.slice(0, 3).map((post, index) => (
            <li key={post.slug} data-reveal style={revealDelay(index)}>
              <Link to={`/blog?post=${post.slug}`} className="group block">
                <div className="aspect-[16/10] overflow-hidden rounded-3xl bg-brand-100">
                  <Photo
                    src={guidePhotos[index]}
                    alt=""
                    sizes="(min-width: 768px) 400px, 100vw"
                    className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-smooth group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 text-sm text-muted">
                  <span className="font-semibold text-brand-500">{post.category}</span> · {post.readTime}
                </p>
                <h3 className="mt-1.5 text-balance font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-text transition-colors group-hover:text-brand-600 sm:text-xl">
                  {post.title}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section
        className={cn(
          container,
          'grid gap-2 py-16 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:py-28',
        )}
      >
        <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow={t.home.faqEyebrow} title={t.home.faqTitle} />
          <Button asChild variant="ghost" className="mt-6">
            <Link to="/faq">
              {t.ui.allFaqs} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div data-reveal>
          <FaqAccordion items={t.home.faqs} />
        </div>
      </section>
    </div>
  );
}
