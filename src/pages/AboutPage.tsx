import { Check, Compass, HandHeart, Target } from 'lucide-react';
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
import { Photo } from '../components/ui/Photo';
import { useLanguage } from '../context/LanguageContext';
import { WEB_APP_URL } from '../data/links';
import { siteMedia } from '../data/media';

const facts = [
  ['3 Connected Roles', 'Customer · Provider · Admin'],
  ['5–50 KM Radius', 'Smart local matching'],
  ['3 Languages', 'EN · HI · GU'],
];

const principles = [
  ['Trust', 'Aadhaar/PAN KYC & 6-digit Start OTP'],
  ['Growth', 'Steady local bids & direct bank payouts'],
  ['Balance', 'Transparent quotes & material approvals'],
];

const foundations = [
  [Target, 'Mission', 'Empower skilled local karigars with fair, steady jobs while giving households dependable, verified home services.'],
  [Compass, 'Vision', 'Become India’s most trusted ecosystem for skilled trades, connecting neighborhoods through transparent pricing and accountability.'],
  [HandHeart, 'Values', 'Dignity of skilled work, zero surprise billing, visual completion proof, and responsive dispute support.'],
] as const;

const narrative = [
  ['Why We Exist', 'Unorganized local service hiring leaves both customers and tradespeople exposed to unclear pricing and no accountability.'],
  ['Industry Problems', 'Fragmented discovery, unverified profiles, last-minute material markups, and payment disputes after completion.'],
  ['Our Solution', 'Admin-reviewed KYC, itemized quotes with negotiation, 6-digit Start OTP, extra material approvals, and completion photo sign-off.'],
];

const roadmap = [
  ['Foundation', 'Core Marketplace', 'Role-based sign-in, 5-step customer requests, and verified local provider discovery.'],
  ['Trust Layer', 'KYC, Start OTP & Photos', 'Aadhaar/PAN/Bank verification, 6-digit Start OTP check-ins, and after-work photo approval.'],
  ['Regional Access', 'Multi-Language & Areas', 'English, Hindi & Gujarati support, 5–50 km radius presets, and WhatsApp Business updates.'],
  ['City Scale', 'Multi-City Operations', '2FA Admin portal, category expansion, itemized PDF invoices, and automated payout settlements.'],
];

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <Page>
      <PageHero
        eyebrow={t.pages.about.eyebrow}
        title={t.pages.about.title}
        description={t.pages.about.desc}
        visual={
          <div className="grid h-[22rem] grid-cols-[1.15fr_1fr] grid-rows-2 gap-3 sm:h-[31rem] sm:gap-4">
            <Photo
              src={siteMedia.electrician}
              alt="Verified electrician"
              priority
              sizes="(min-width: 1024px) 300px, 50vw"
              className="row-span-2 h-full w-full rounded-[2rem] object-cover object-top"
            />
            <Photo
              src={siteMedia.painter}
              alt="Skilled painter"
              sizes="(min-width: 1024px) 260px, 45vw"
              className="h-full w-full rounded-[2rem] object-cover object-top"
            />
            <Photo
              src={siteMedia.gardener}
              alt="Home gardener"
              sizes="(min-width: 1024px) 260px, 45vw"
              className="h-full w-full rounded-[2rem] object-cover object-top"
            />
          </div>
        }
      >
        <dl className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {facts.map(([fact, detail]) => (
            <div key={fact} className="border-l-2 border-brand-300 pl-4">
              <dt className="font-display text-base font-semibold text-text">{fact}</dt>
              <dd className="mt-0.5 text-sm leading-6 text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <Section tone="panel">
        <div data-reveal>
          <SectionHeading
            eyebrow="Our Foundations"
            title="Mission, Vision & Values"
            description="The principles guiding every product decision on KarigarHai."
          />
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-3 lg:gap-14">
          {foundations.map(([icon, title, copy], index) => (
            <div key={title} data-reveal style={revealDelay(index)}>
              <Feature icon={icon} title={title} copy={copy} />
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading eyebrow="The Strategic Narrative" title="Why We Exist · Industry Problems · Our Solution" />
          </div>
          <div className="divide-y divide-line border-y border-line">
            {narrative.map(([title, copy]) => (
              <div key={title} data-reveal className="py-8 sm:py-10">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-brand-600">{title}</h3>
                <p className="mt-3 max-w-[56ch] text-lg leading-8 text-text/80">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <section className="relative overflow-hidden bg-brand-600 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-5 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:px-8 lg:py-24">
          <div data-reveal className="grid grid-cols-2 gap-3 sm:gap-4">
            <Photo
              src={siteMedia.team}
              alt="KarigarHai product and operations team"
              sizes="(min-width: 1024px) 620px, 100vw"
              className="col-span-2 aspect-[16/9] w-full rounded-3xl object-cover"
            />
            <Photo
              src={siteMedia.cleaner}
              alt="Verified home care partner"
              sizes="(min-width: 1024px) 300px, 50vw"
              className="aspect-[16/10] w-full rounded-3xl object-cover object-top"
            />
            <Photo
              src={siteMedia.plumber}
              alt="Verified plumbing partner"
              sizes="(min-width: 1024px) 300px, 50vw"
              className="aspect-[16/10] w-full rounded-3xl object-cover object-top"
            />
          </div>
          <div data-reveal>
            <p className="font-display text-sm font-semibold text-brand-200">Team &amp; Culture</p>
            <h2 className="mt-2.5 text-balance font-display text-[clamp(1.85rem,4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
              Built with empathy, craft, and technology.
            </h2>
            <p className="mt-4 text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              Developed by Astitva Technologies, our engineers, operations specialists, and support teams
              work alongside local karigars to make neighborhood services dependable.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-base font-medium">
              {['Dignity of Labor First', 'Community-Driven', 'Multi-Language Access'].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-brand-300" />
                  {item}
                </li>
              ))}
            </ul>
            <h3 className="mt-9 font-display text-lg font-semibold">Our Operating Principles</h3>
            <dl className="mt-3 divide-y divide-white/15 border-y border-white/15">
              {principles.map(([name, detail]) => (
                <div key={name} className="grid gap-x-4 py-3 sm:grid-cols-[6rem_1fr]">
                  <dt className="font-semibold text-brand-200">{name}</dt>
                  <dd className="text-white/85">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Section>
        <div data-reveal>
          <SectionHeading eyebrow="Roadmap" title="Building the future of local services" />
        </div>
        <ol className="mt-12 grid gap-0 lg:grid-cols-4 lg:gap-8">
          {roadmap.map(([phase, title, copy], index) => (
            <li
              key={phase}
              data-reveal
              style={revealDelay(index)}
              className="relative border-l-2 border-brand-200 pb-9 pl-7 last:pb-0 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pt-8"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[0.5625rem] top-1 h-4 w-4 rounded-full border-4 border-bg bg-brand-500 lg:-top-[0.5625rem] lg:left-0"
              />
              <p className="text-sm font-semibold text-brand-500">
                Phase {index + 1} · {phase}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.025em] text-text">{title}</h3>
              <p className="mt-2 text-base leading-7 text-muted">{copy}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand
        title="Be part of our journey"
        copy="Join KarigarHai as a Customer or Verified Service Provider today."
      >
        <Button asChild variant="ghost" size="lg" className={ctaPrimary}>
          <a href={WEB_APP_URL} target="_blank" rel="noreferrer">
            Join as a Professional
          </a>
        </Button>
        <Button asChild variant="outline" size="lg" className={ctaSecondary}>
          <Link to="/contact">Contact Team</Link>
        </Button>
      </CtaBand>
    </Page>
  );
}
