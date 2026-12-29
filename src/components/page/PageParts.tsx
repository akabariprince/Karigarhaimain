import type { LucideIcon } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { cn } from '../../lib/cn';
import { Rings } from '../home/AppShowcase';

export const container = 'mx-auto max-w-7xl px-4 sm:px-5 lg:px-8';

export const revealDelay = (index: number) =>
  ({ '--reveal-delay': `${index * 70}ms` }) as CSSProperties;

export function Page({ children }: { children: ReactNode }) {
  useScrollReveal('[data-page]');
  return (
    <div data-page className="pt-24 sm:pt-28">
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  tone = 'plain',
}: {
  children: ReactNode;
  className?: string;
  /** "panel" is a full-width white band between the tinted sections. */
  tone?: 'plain' | 'panel';
}) {
  const inner = <div className={cn(container, 'py-14 sm:py-20 lg:py-24', className)}>{children}</div>;
  return tone === 'panel' ? (
    <section className="border-y border-line bg-panel">{inner}</section>
  ) : (
    <section>{inner}</section>
  );
}

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  /** Shown beside the text on desktop and below it on phones. */
  visual?: ReactNode;
  className?: string;
};

export function PageHero({ eyebrow, title, description, children, visual, className }: PageHeroProps) {
  return (
    <section className={cn(container, 'pb-10 pt-6 sm:pt-8 lg:pb-14', className)}>
      <div className={cn('grid gap-10 lg:items-center lg:gap-16', visual && 'lg:grid-cols-[1.05fr_0.95fr]')}>
        <div className="min-w-0 animate-rise">
          <p className="eyebrow">{eyebrow.replace(/^\+\s*/, '')}</p>
          <h1 className="mt-3 max-w-[22ch] text-balance font-display text-[clamp(2rem,8vw,3rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-text lg:text-[clamp(2.75rem,4.2vw,3.6rem)]">
            {title}
          </h1>
          <p className="mt-5 max-w-[60ch] text-base leading-7 text-muted sm:text-lg sm:leading-8">{description}</p>
          {children ? <div className="mt-7">{children}</div> : null}
        </div>
        {visual ? <div className="min-w-0 animate-rise [animation-delay:120ms]">{visual}</div> : null}
      </div>
    </section>
  );
}

/** Closing call to action. */
export function CtaBand({ title, copy, children }: { title: string; copy: string; children: ReactNode }) {
  return (
    <section className={cn(container, 'pb-16 sm:pb-20 lg:pb-28')}>
      <div
        data-reveal
        className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 to-brand-600 px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-16"
      >
        <Rings className="-right-20 -top-1/2 h-[34rem] w-[34rem]" />
        <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="max-w-[24ch] text-balance font-display text-[clamp(1.75rem,3.6vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
              {title}
            </h2>
            <p className="mt-3 max-w-[56ch] text-base leading-7 text-white/85">{copy}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">{children}</div>
        </div>
      </div>
    </section>
  );
}

export const ctaPrimary = 'border-transparent text-brand-600';
export const ctaSecondary = 'border-white/40 text-white hover:border-white hover:bg-white/10';

export function IconTile({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      className={cn(
        'grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-600 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white',
        className,
      )}
    >
      <Icon className="h-[1.375rem] w-[1.375rem]" />
    </span>
  );
}

export function Feature({ icon, title, copy }: { icon: LucideIcon; title: string; copy: string }) {
  return (
    <div className="group">
      <IconTile icon={icon} />
      <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-text">{title}</h3>
      <p className="mt-1.5 text-base leading-7 text-muted">{copy}</p>
    </div>
  );
}

export function SearchField({
  value,
  onChange,
  placeholder,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  className?: string;
}) {
  return (
    <label
      className={cn(
        'flex h-14 items-center gap-3 rounded-full border border-line bg-panel px-5 shadow-soft transition focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-400/15',
        className,
      )}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 fill-none stroke-brand-500 stroke-2">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" strokeLinecap="round" />
      </svg>
      <span className="sr-only">{placeholder}</span>
      <input
        type="search"
        enterKeyHint="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full min-w-0 text-ellipsis bg-transparent text-base text-text placeholder:text-muted focus:outline-none"
      />
    </label>
  );
}

/** Pill filter row that scrolls sideways on phones. */
export function FilterPills({
  options,
  value,
  onChange,
  label,
}: {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
          className={cn(
            'h-11 shrink-0 whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition',
            option === value
              ? 'border-brand-500 bg-brand-500 text-white'
              : 'border-line bg-panel text-muted hover:border-brand-300 hover:text-brand-600',
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
