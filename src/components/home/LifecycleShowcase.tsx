import { ArrowLeft, ArrowRight, Check, Shield, UserCheck, Wrench } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { lifecycleStages, roleHighlights } from '../../data/home';
import { cn } from '../../lib/cn';
import { handleTabKeys } from '../../lib/tabKeys';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

type RoleKey = keyof typeof roleHighlights;

const roleTabs: { key: RoleKey; label: string; icon: typeof UserCheck }[] = [
  { key: 'customer', label: 'Customer', icon: UserCheck },
  { key: 'provider', label: 'Service Provider', icon: Wrench },
  { key: 'admin', label: 'Admin Oversight', icon: Shield },
];

const headingClass =
  'mt-2.5 text-balance font-display text-[clamp(1.75rem,3.6vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-text';

export function LifecycleShowcase() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <StageExplorer />
      <RoleSwitcher />
    </div>
  );
}

function StageExplorer() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const stage = lifecycleStages[active];
  const last = lifecycleStages.length - 1;

  // On small screens the stages scroll sideways: keep the active one centred without moving the page.
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelectorAll<HTMLElement>('[role="tab"]')[active];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: 'smooth',
    });
  }, [active]);

  return (
    <Card data-reveal className="overflow-hidden py-7 sm:py-9 lg:py-11">
      <div className="flex flex-col gap-4 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-11">
        <div>
          <p className="eyebrow">{t.lifecycle.eyebrow}</p>
          <h2 className={headingClass}>{t.lifecycle.title}</h2>
        </div>
        <p className="max-w-md text-base leading-7 text-muted">{t.lifecycle.hint}</p>
      </div>

      <div
        ref={listRef}
        role="tablist"
        aria-label={t.lifecycle.eyebrow}
        onKeyDown={(event) => handleTabKeys(event, active, lifecycleStages.length, setActive)}
        className="no-scrollbar relative mt-8 snap-x overflow-x-auto px-2 py-1 sm:px-5 lg:mt-10 lg:px-6"
      >
        <div className="relative grid w-[56rem] grid-cols-7 lg:w-full">
          {/* Track runs from the centre of the first stage to the centre of the last one. */}
          <div className="absolute left-[7.143%] right-[7.143%] top-[1.3rem] h-0.5 bg-line">
            <div
              className="h-full origin-left bg-brand-500 transition-transform duration-500 ease-smooth"
              style={{ transform: `scaleX(${active / last})` }}
            />
          </div>
          {lifecycleStages.map((item, index) => {
            const isActive = index === active;
            const isDone = index < active;
            return (
              <button
                key={item.stage}
                id={`stage-tab-${item.stage}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="stage-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActive(index)}
                className="group relative flex snap-center flex-col items-center rounded-2xl px-1.5 pb-2 text-center"
              >
                <span
                  className={cn(
                    'grid h-11 w-11 place-items-center rounded-full border-2 font-display text-sm font-semibold transition duration-300 ease-smooth',
                    isActive && 'scale-110 border-brand-500 bg-brand-500 text-white',
                    isDone && 'border-brand-500 bg-brand-50 text-brand-600',
                    !isActive &&
                      !isDone &&
                      'border-line bg-panel text-muted group-hover:border-brand-300 group-hover:text-brand-600',
                  )}
                >
                  {item.stage}
                </span>
                <span
                  className={cn(
                    'mt-3 text-sm font-semibold leading-snug transition-colors',
                    isActive ? 'text-text' : 'text-muted group-hover:text-text',
                  )}
                >
                  {item.title}
                </span>
                <span className="mt-1 text-xs text-muted">{item.actor}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 px-5 sm:px-8 lg:mt-8 lg:px-11">
        <div className="rounded-2xl bg-brand-50 p-5 sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div
              key={stage.stage}
              id="stage-panel"
              role="tabpanel"
              aria-labelledby={`stage-tab-${stage.stage}`}
              className="grid animate-rise gap-5 sm:min-h-[8.5rem] lg:flex-1 lg:grid-cols-[1fr_16rem] lg:items-center lg:gap-10"
            >
              <div>
                <p className="text-sm font-semibold text-brand-500">
                  Stage {stage.stage} · {stage.actor}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.025em] text-text">
                  {stage.title}
                </h3>
                <p className="mt-2 max-w-[62ch] text-base leading-7 text-muted">{stage.summary}</p>
              </div>
              <div className="border-l-2 border-brand-300 pl-4">
                <p className="text-sm text-muted">{t.lifecycle.keyOutcome}</p>
                <p className="mt-0.5 font-display text-lg font-semibold leading-snug text-brand-600">
                  {stage.highlight}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => setActive((s) => Math.max(0, s - 1))}
                disabled={active === 0}
                className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-panel px-5 text-sm font-semibold text-text transition hover:border-brand-300 disabled:opacity-40 lg:flex-none"
              >
                <ArrowLeft className="h-4 w-4" />
                {t.lifecycle.prev}
              </button>
              <button
                type="button"
                onClick={() => setActive((s) => Math.min(last, s + 1))}
                disabled={active === last}
                className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-brand-500 px-5 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-40 lg:flex-none"
              >
                {t.lifecycle.next}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function RoleSwitcher() {
  const [activeRole, setActiveRole] = useState<RoleKey>('customer');
  const { t } = useLanguage();
  const role = roleHighlights[activeRole];
  const activeIndex = roleTabs.findIndex((tab) => tab.key === activeRole);

  return (
    <Card data-reveal className="p-5 py-7 sm:p-8 lg:p-11">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">{t.lifecycle.rolesEyebrow}</p>
          <h2 className={headingClass}>{t.lifecycle.rolesTitle}</h2>
        </div>

        <div
          role="tablist"
          aria-label={t.lifecycle.rolesEyebrow}
          onKeyDown={(event) =>
            handleTabKeys(event, activeIndex, roleTabs.length, (i) => setActiveRole(roleTabs[i].key))
          }
          className="relative grid grid-cols-3 rounded-3xl bg-brand-50 p-1.5 sm:inline-grid sm:self-start sm:rounded-full lg:self-auto"
        >
          <span
            aria-hidden="true"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
            className="absolute inset-y-1.5 left-1.5 w-[calc((100%-0.75rem)/3)] rounded-[1.1rem] bg-brand-500 transition-transform duration-500 ease-smooth sm:rounded-full"
          />
          {roleTabs.map((tab) => {
            const Icon = tab.icon;
            const selected = activeRole === tab.key;
            return (
              <button
                key={tab.key}
                id={`role-tab-${tab.key}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="role-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveRole(tab.key)}
                className={cn(
                  'relative flex min-h-[2.75rem] flex-col items-center justify-center gap-1 rounded-[1.1rem] px-2 py-2 text-center text-xs font-semibold leading-tight transition-colors sm:flex-row sm:gap-2 sm:rounded-full sm:px-5 sm:text-sm',
                  selected ? 'text-white' : 'text-muted hover:text-text',
                )}
              >
                <Icon className="relative h-4 w-4 shrink-0" />
                <span className="relative">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={activeRole}
        id="role-panel"
        role="tabpanel"
        aria-labelledby={`role-tab-${activeRole}`}
        className="mt-8 grid animate-rise gap-8 border-t border-line pt-8 lg:grid-cols-2 lg:gap-16"
      >
        <div>
          <p className="text-sm font-semibold text-brand-500">{role.badge}</p>
          <h3 className="mt-2 max-w-[24ch] text-balance font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-text sm:text-[1.75rem]">
            {role.title}
          </h3>
          <p className="mt-4 max-w-[58ch] text-base leading-7 text-muted">{role.description}</p>
          <Button asChild className="mt-6 w-full sm:w-auto">
            <Link to={role.ctaHref}>
              {role.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <ul className="divide-y divide-line self-center">
          {role.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-600">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span className="text-base leading-7 text-text">{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
