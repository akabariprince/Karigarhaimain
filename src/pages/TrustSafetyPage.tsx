import { Camera, KeyRound, LifeBuoy, PackageCheck, ShieldCheck, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Rings } from '../components/home/AppShowcase';
import {
  CtaBand,
  ctaPrimary,
  ctaSecondary,
  IconTile,
  Page,
  PageHero,
  revealDelay,
  Section,
} from '../components/page/PageParts';
import { SectionHeading } from '../components/section/SectionHeading';
import { Button } from '../components/ui/Button';
import { Photo } from '../components/ui/Photo';
import { useLanguage } from '../context/LanguageContext';
import { siteMedia } from '../data/media';

/** The same six safeguards, grouped by when they protect the customer. */
const phases = [
  {
    when: 'Before work',
    title: 'Only verified people can bid',
    items: [
      [UserCheck, 'Aadhaar & PAN KYC', 'Every provider submits Aadhaar, PAN, and bank details reviewed by an Admin before bidding.'],
      [ShieldCheck, '2FA Admin Operations', 'Administrators sign in with two-factor authentication to monitor KYC, disputes, and payouts.'],
    ],
  },
  {
    when: 'During work',
    title: 'Nothing happens without your say',
    items: [
      [KeyRound, '6-Digit Start OTP', 'Unlocked only after payment checkout; ensures the right verified provider starts work on-site.'],
      [PackageCheck, 'Extra Material Approval', 'Mid-job parts require customer review and approval in-app, zero surprise billing.'],
    ],
  },
  {
    when: 'After work',
    title: 'You sign off on the result',
    items: [
      [Camera, 'Completion Photo Review', 'Providers upload after-work photos; customers inspect and approve before sign-off.'],
      [LifeBuoy, 'Job-Linked Disputes & Tickets', 'Customers and providers can open support tickets tied directly to a specific Job ID.'],
    ],
  },
] as const;

const checks = [
  ['KYC Queue', 'Manual Admin review'],
  ['Start OTP', 'On-site 6-digit check'],
  ['Photo Proof', 'Before & after review'],
  ['2FA Portal', 'Admin oversight'],
];

export default function TrustSafetyPage() {
  const { t } = useLanguage();

  return (
    <Page>
      <PageHero
        eyebrow={t.pages.trust.eyebrow}
        title={t.pages.trust.title}
        description={t.pages.trust.desc}
        visual={
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 to-brand-600 p-5 text-white sm:rounded-[2.5rem] sm:p-8">
            <Rings className="-right-24 -top-24 h-96 w-96" />
            <div className="relative flex items-center gap-4">
              <Photo
                src={siteMedia.electrician}
                alt="Verified electrician"
                priority
                sizes="96px"
                className="h-20 w-20 rounded-3xl object-cover object-top sm:h-24 sm:w-24"
              />
              <div>
                <p className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">Every provider, every job</p>
                <p className="mt-1 text-base text-white/80">Four checks that always apply</p>
              </div>
            </div>
            <ul className="relative mt-6 divide-y divide-white/15 border-t border-white/15 sm:mt-8">
              {checks.map(([title, detail]) => (
                <li key={title} className="flex items-center gap-3 py-4">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-brand-300" />
                  <span className="flex-1 font-semibold">{title}</span>
                  <span className="text-right text-sm text-white/80">{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <Section tone="panel">
        <div data-reveal>
          <SectionHeading eyebrow="Safeguards" title="Protected at every stage of the job" />
        </div>
        <div className="mt-10 divide-y divide-line border-t border-line lg:mt-14">
          {phases.map((phase) => (
            <div key={phase.when} className="grid gap-7 py-9 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16 lg:py-12">
              <div data-reveal>
                <p className="text-base font-semibold text-brand-500">{phase.when}</p>
                <h3 className="mt-1 max-w-[16ch] text-balance font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-text">
                  {phase.title}
                </h3>
              </div>
              <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
                {phase.items.map(([icon, title, copy], index) => (
                  <div key={title} data-reveal style={revealDelay(index)} className="group flex gap-4 sm:block">
                    <IconTile icon={icon} />
                    <div>
                      <h4 className="font-display text-lg font-semibold tracking-[-0.02em] text-text sm:mt-4">{title}</h4>
                      <p className="mt-1.5 text-base leading-7 text-muted">{copy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <div className="pt-14 sm:pt-20 lg:pt-24">
        <CtaBand
          title="Need help with a booking?"
          copy="Raise a job-linked ticket in the app, or reach our support team in English, Hindi, or Gujarati."
        >
          <Button asChild variant="ghost" size="lg" className={ctaPrimary}>
            <Link to="/contact">{t.nav.contact}</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className={ctaSecondary}>
            <Link to="/faq">{t.ui.allFaqs}</Link>
          </Button>
        </CtaBand>
      </div>
    </Page>
  );
}
