import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Shield, UserCheck, Wrench } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { lifecycleStages, roleHighlights } from '../../data/home';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

type RoleKey = keyof typeof roleHighlights;

const roleTabs: { key: RoleKey; label: string; icon: typeof UserCheck }[] = [
  { key: 'customer', label: 'Customer', icon: UserCheck },
  { key: 'provider', label: 'Service Provider', icon: Wrench },
  { key: 'admin', label: 'Admin Oversight', icon: Shield },
];

export function LifecycleShowcase() {
  const [activeStage, setActiveStage] = useState(0);
  const [activeRole, setActiveRole] = useState<RoleKey>('customer');
  const { t } = useLanguage();

  const stage = lifecycleStages[activeStage];
  const role = roleHighlights[activeRole];

  return (
    <div className="space-y-12">
      {/* Interactive 7-Stage End-to-End Job Lifecycle */}
      <Card data-reveal className="overflow-hidden p-6 md:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.32em] text-brand-500">
              {t.lifecycle.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.05em] text-text md:text-4xl">
              {t.lifecycle.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted">{t.lifecycle.hint}</p>
        </div>

        {/* Progress bar */}
        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-line">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600"
            animate={{ width: `${((activeStage + 1) / lifecycleStages.length) * 100}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          />
        </div>

        {/* All 7 Stage Pills */}
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {lifecycleStages.map((item, idx) => {
            const isActive = idx === activeStage;
            return (
              <button
                key={item.stage}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={cn(
                  'relative rounded-2xl border px-3 py-2.5 text-left transition',
                  isActive
                    ? 'border-brand-300 text-text'
                    : 'border-line bg-bg/70 text-muted hover:border-brand-200 hover:text-text',
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="lifecycle-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 z-0 rounded-2xl bg-brand-50 shadow-sm"
                  />
                ) : null}
                <span className="relative z-10 block font-display text-[10px] uppercase tracking-[0.2em] text-brand-500">
                  {item.stage} · {item.actor}
                </span>
                <span className="relative z-10 mt-1 block text-xs font-medium leading-snug sm:text-sm">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Stage Detail Panel */}
        <div className="mt-6 overflow-hidden rounded-[1.75rem] border border-line bg-bg/80 p-6 md:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.stage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-medium text-brand-600">
                  Stage {stage.stage} · {stage.actor}
                </div>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.04em] text-text md:text-3xl">
                  {stage.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-muted md:text-base">
                  {stage.summary}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:items-end">
                <div className="rounded-2xl border border-line bg-white px-5 py-4 shadow-sm">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
                    {t.lifecycle.keyOutcome}
                  </p>
                  <p className="mt-1 font-display text-base font-medium text-brand-600">
                    {stage.highlight}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveStage((s) => Math.max(0, s - 1))}
                    disabled={activeStage === 0}
                    className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-text transition hover:border-brand-300 disabled:opacity-40"
                  >
                    {t.lifecycle.prev}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStage((s) => Math.min(lifecycleStages.length - 1, s + 1))
                    }
                    disabled={activeStage === lifecycleStages.length - 1}
                    className="rounded-full bg-brand-500 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-brand-600 disabled:opacity-40"
                  >
                    {t.lifecycle.next}
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Card>

      {/* Role Switcher: Customer / Service Provider / Admin */}
      <Card data-reveal className="overflow-hidden p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.32em] text-brand-500">
              {t.lifecycle.rolesEyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.05em] text-text md:text-4xl">
              {t.lifecycle.rolesTitle}
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-line bg-bg p-1.5">
            {roleTabs.map((tab) => {
              const Icon = tab.icon;
              const selected = activeRole === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveRole(tab.key)}
                  className={cn(
                    'relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition',
                    selected ? 'text-white' : 'text-muted hover:text-text',
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="role-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 shadow-soft"
                    />
                  ) : null}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeRole}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center"
          >
            <div>
              <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-brand-600">
                {role.badge}
              </span>
              <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.04em] text-text md:text-3xl">
                {role.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted md:text-base">{role.description}</p>
              <Button asChild className="mt-6">
                <Link to={role.ctaHref}>
                  {role.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid gap-3">
              {role.bullets.map((bullet, index) => (
                <motion.div
                  key={bullet}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.25 }}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-bg/80 px-4 py-3.5"
                >
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-500">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-6 text-text">{bullet}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </Card>
    </div>
  );
}
