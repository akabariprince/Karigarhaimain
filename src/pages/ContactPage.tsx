import {
  ArrowUpRight,
  BellRing,
  CalendarCheck,
  IdCard,
  Languages,
  Mail,
  MessagesSquare,
  PhoneCall,
  Scale,
  Ticket,
  WalletCards,
} from 'lucide-react';
import { useState } from 'react';
import {
  container,
  Feature,
  Page,
  PageHero,
  revealDelay,
  Section,
} from '../components/page/PageParts';
import { SectionHeading } from '../components/section/SectionHeading';
import { WhatsAppMark } from '../components/shared/WhatsAppMark';
import { useLanguage } from '../context/LanguageContext';
import { SUPPORT_EMAIL, SUPPORT_PHONE, SUPPORT_TEL, WHATSAPP_URL } from '../data/links';
import { cn } from '../lib/cn';

const topics = [
  [CalendarCheck, 'Booking & Start OTP', 'Help with posting a 5-step request, quotes, or 6-digit Start OTP.'],
  [WalletCards, 'Payments & Refunds', 'Checkout issues, itemized PDF invoices, or wallet refund tracking.'],
  [IdCard, 'Provider KYC Review', 'Aadhaar, PAN, or bank verification status and resubmission help.'],
  [Scale, 'Job Dispute', 'Support tickets linked to an active or completed Job ID.'],
] as const;

const inApp = [
  [Ticket, 'Job-Linked Tickets', 'Create support tickets directly from any active or past service request.'],
  [MessagesSquare, 'Ticket Conversations', 'Reply to support agents in-app and track resolution updates in real time.'],
  [BellRing, 'WhatsApp Notifications', 'Receive timely booking, bid, and payout alerts via WhatsApp Business.'],
  [Languages, 'Multi-Language Help', 'Support and FAQs available in English, Hindi, and Gujarati.'],
] as const;

export default function ContactPage() {
  const { t } = useLanguage();
  const [topic, setTopic] = useState<string>(topics[0][1]);

  // The chosen topic is filled in for the visitor, so support knows what the message is about.
  const channels = [
    {
      icon: WhatsAppMark,
      label: 'WhatsApp Business',
      value: 'Chat with KarigarHai Support',
      href: `${WHATSAPP_URL}?text=${encodeURIComponent(`Hello KarigarHai, I need help with: ${topic}`)}`,
      external: true,
    },
    { icon: PhoneCall, label: 'Helpline', value: SUPPORT_PHONE, href: SUPPORT_TEL },
    {
      icon: Mail,
      label: 'Email',
      value: SUPPORT_EMAIL,
      href: `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(topic)}`,
    },
  ];

  return (
    <Page>
      <PageHero
        eyebrow={t.pages.contact.eyebrow}
        title={t.pages.contact.title}
        description={t.pages.contact.desc}
      />

      <section className={cn(container, 'pb-14 sm:pb-20 lg:pb-24')}>
        <div className="grid overflow-hidden rounded-[2rem] border border-line bg-panel shadow-soft lg:grid-cols-[1.1fr_0.9fr]">
          <fieldset className="min-w-0 p-5 sm:p-9 lg:p-11">
            <legend className="float-left w-full font-display text-2xl font-semibold tracking-[-0.03em] text-text">
              What do you need help with?
            </legend>
            <div className="clear-both space-y-3 pt-6">
              {topics.map(([Icon, title, copy]) => {
                const selected = topic === title;
                return (
                  <label
                    key={title}
                    className={cn(
                      'flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-500 sm:p-5',
                      selected ? 'border-brand-500 bg-brand-50' : 'border-line hover:border-brand-300',
                    )}
                  >
                    <input
                      type="radio"
                      name="topic"
                      value={title}
                      checked={selected}
                      onChange={() => setTopic(title)}
                      className="sr-only"
                    />
                    <Icon
                      aria-hidden="true"
                      className={cn('mt-0.5 h-6 w-6 shrink-0', selected ? 'text-brand-500' : 'text-muted')}
                    />
                    <span>
                      <span className="block font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-text">
                        {title}
                      </span>
                      <span className="mt-1 block text-base leading-6 text-muted">{copy}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="bg-gradient-to-br from-brand-500 to-brand-600 p-5 py-8 text-white sm:p-9 lg:p-11">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">Fastest ways to reach us</h2>
            <p aria-live="polite" className="mt-2 text-base leading-7 text-white/80">
              Selected topic: <span className="font-semibold text-white">{topic}</span>
            </p>
            <ul className="mt-6 space-y-3">
              {channels.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    className="group flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition duration-300 ease-smooth hover:-translate-y-0.5 hover:bg-white hover:text-brand-600 focus-visible:outline-white sm:p-5"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-brand-600 transition-colors group-hover:bg-brand-100">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm opacity-80">{label}</span>
                      <span className="block break-words font-semibold leading-6">{value}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 opacity-70" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Section tone="panel">
        <div data-reveal>
          <SectionHeading eyebrow="In-App Support Features" title="Help is built into every job" />
        </div>
        <div className="mt-10 grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {inApp.map(([icon, title, copy], index) => (
            <div key={title} data-reveal style={revealDelay(index)}>
              <Feature icon={icon} title={title} copy={copy} />
            </div>
          ))}
        </div>
      </Section>
    </Page>
  );
}
