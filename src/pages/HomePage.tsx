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

const floatingHeroCircles = [
  { name: 'Electrician', image: siteMedia.electrician, href: '/services?q=Electrician', pos: 'left-4 top-24 lg:left-8 lg:top-28', size: 'h-20 w-20 xl:h-24 xl:w-24' },
  { name: 'Plumbing', image: siteMedia.plumber, href: '/services?q=Plumbing', pos: 'right-4 top-24 lg:right-8 lg:top-28', size: 'h-20 w-20 xl:h-24 xl:w-24' },
  { name: 'AC Repair', image: siteMedia.ac, href: '/services?q=AC%20Repair%20%26%20Services', pos: 'left-2 top-1/2 -translate-y-1/2 xl:left-6', size: 'h-24 w-24 xl:h-28 xl:w-28' },
  { name: 'Carpenter', image: siteMedia.carpenter, href: '/services?q=Carpenter', pos: 'right-2 top-1/2 -translate-y-1/2 xl:right-6', size: 'h-24 w-24 xl:h-28 xl:w-28' },
  { name: 'Home Cleaning', image: siteMedia.cleaner, href: '/services?q=Home%20Cleaning', pos: 'left-10 bottom-10 xl:left-16', size: 'h-24 w-24 xl:h-28 xl:w-28' },
  { name: 'Painting', image: siteMedia.painter, href: '/services?q=Painter', pos: 'right-10 bottom-10 xl:right-16', size: 'h-24 w-24 xl:h-28 xl:w-28' },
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
        {/* Desktop floating circular category bubbles around centered hero */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {floatingHeroCircles.map((item, idx) => (
            <motion.div
              key={item.name}
              animate={{ y: [0, idx % 2 === 0 ? -10 : 10, 0] }}
              transition={{ duration: 5 + idx * 0.6, repeat: Infinity, ease: 'easeInOut' }}
              className={cn('pointer-events-auto absolute', item.pos)}
            >
              <Link to={item.href} className="group relative block">
                <div
                  className={cn(
                    'overflow-hidden rounded-full border-2 border-white bg-white p-1 shadow-[0_18px_45px_rgba(7,19,22,0.12)] transition-transform duration-300 group-hover:scale-105',
                    item.size,
                  )}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                </div>
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line/80 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-text shadow-sm">
                  {item.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        <div
          className={cn(
            container,
            'relative z-10 flex flex-col items-center pb-12 pt-24 text-center sm:pb-16 sm:pt-28 lg:pb-24 lg:pt-32',
          )}
        >
          {/* Top social-proof avatar pill */}
          <div className="inline-flex items-center gap-3 rounded-full border border-line/90 bg-white/95 py-1.5 pl-2 pr-4 shadow-[0_10px_30px_rgba(7,19,22,0.06)] backdrop-blur-md">
            <div className="flex -space-x-2">
              {[siteMedia.electrician, siteMedia.plumber, siteMedia.cleaner].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Verified Karigar"
                  className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
                />
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 sm:text-sm">
              <BadgeCheck className="h-4 w-4 shrink-0 text-brand-500" />
              {t.home.heroBadge}
            </span>
          </div>

          <h1 className="mt-6 max-w-3xl font-display text-[clamp(2rem,8.5vw,4.1rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-text">
            <span>{t.home.heroTitle1} </span>
            <span className="text-brand-500">{t.home.heroTitle2} </span>
            <span>{t.home.heroTitle3}</span>
          </h1>

          <p className="mt-5 max-w-[38rem] text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {t.home.heroCopy}
          </p>

          <div className="w-full max-w-[40rem]">
            <ServiceSearch categories={categories} />
          </div>

          <div className="mt-5 flex min-h-[2.25rem] flex-wrap items-center justify-center gap-2 text-sm">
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

          {/* Mobile & tablet circular category strip */}
          <div className="mt-8 grid w-full max-w-md grid-cols-3 gap-4 lg:hidden">
            {floatingHeroCircles.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="group flex flex-col items-center gap-1.5"
              >
                <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-white bg-white p-1 shadow-[0_12px_30px_rgba(7,19,22,0.1)] transition group-hover:scale-105 sm:h-24 sm:w-24">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                </div>
                <span className="text-xs font-medium text-text">{item.name}</span>
              </Link>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted sm:text-sm">
            {t.home.trustPills.map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-brand-500" />
                {item}
              </span>
            ))}
          </div>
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
