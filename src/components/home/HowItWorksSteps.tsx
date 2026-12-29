import { CheckCircle2 } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { AppShot } from '../shared/AppShot';

/** Three steps, each illustrated with what the customer actually sees at that point. */
export function HowItWorksSteps() {
  const { t } = useLanguage();
  const visuals: ReactNode[] = [
    <AppShot
      key="post"
      name="post-job"
      sizes="224px"
      className="mx-auto mt-8 w-56 transition-transform duration-700 ease-smooth group-hover:-translate-y-6"
    />,
    <QuotePreview key="quotes" />,
    <OtpPreview key="otp" />,
  ];

  return (
    <ol className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-7">
      {t.home.steps.map((step, index) => (
        <li
          key={step.title}
          data-reveal
          style={{ '--reveal-delay': `${index * 90}ms` } as CSSProperties}
          className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-bg transition-[border-color,box-shadow] duration-300 hover:border-brand-300 hover:shadow-lift"
        >
          <div className="h-60 overflow-hidden bg-gradient-to-b from-brand-100 to-brand-50 sm:h-64">
            {visuals[index]}
          </div>
          <div className="flex-1 p-5 sm:p-6 lg:p-7">
            <p className="font-display text-sm font-semibold text-brand-500">
              {t.ui.step} {index + 1}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug tracking-[-0.025em] text-text sm:text-[1.375rem]">
              {step.title}
            </h3>
            <p className="mt-2.5 text-base leading-7 text-muted">{step.copy}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function QuotePreview() {
  const { t } = useLanguage();
  const quotes = [
    { labor: 650, inspection: 200, best: true },
    { labor: 780, inspection: 150, best: false },
  ];
  return (
    <div className="flex h-full flex-col justify-center px-5 sm:px-6">
      <p className="text-[0.8125rem] font-medium text-muted">{t.ui.sampleQuotes}</p>
      <div className="mt-2.5 space-y-2.5">
        {quotes.map((quote) => (
          <div
            key={quote.labor}
            className={
              quote.best
                ? 'flex items-center justify-between gap-3 rounded-2xl border border-brand-400 bg-panel p-3.5 shadow-soft transition-transform duration-500 ease-smooth group-hover:scale-[1.03]'
                : 'flex items-center justify-between gap-3 rounded-2xl border border-line bg-panel/80 p-3.5'
            }
          >
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold leading-none text-text">
                ₹{quote.labor + quote.inspection}
              </p>
              <p className="mt-1.5 text-[0.8125rem] leading-5 text-muted">
                {t.ui.labor} ₹{quote.labor} · {t.ui.inspection} ₹{quote.inspection}
              </p>
            </div>
            {quote.best ? (
              <span className="shrink-0 rounded-full bg-brand-500 px-3 py-1.5 text-[0.8125rem] font-semibold text-white">
                {t.ui.accept}
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function OtpPreview() {
  const { t } = useLanguage();
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-4">
      <p className="text-sm font-medium text-muted">{t.ui.shareOtp}</p>
      <div className="flex gap-1.5" role="img" aria-label="Sample Start OTP">
        {[...'482916'].map((digit, index) => (
          <span
            key={index}
            style={{ transitionDelay: `${index * 45}ms` }}
            className="grid h-12 w-10 place-items-center rounded-xl border border-brand-200 bg-panel font-display text-xl font-semibold text-brand-600 shadow-soft transition-transform duration-300 ease-smooth group-hover:-translate-y-1.5"
          >
            {digit}
          </span>
        ))}
      </div>
      <p className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white">
        <CheckCircle2 className="h-4 w-4" />
        {t.ui.workStarted}
      </p>
    </div>
  );
}
