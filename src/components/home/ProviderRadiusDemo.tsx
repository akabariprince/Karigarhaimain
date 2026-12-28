import { motion } from 'framer-motion';
import { Clock3, MapPin } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/cn';

const radiusOptions = [
  { km: 10, jobs: 8, scale: 0.45 },
  { km: 20, jobs: 19, scale: 0.65 },
  { km: 30, jobs: 34, scale: 0.82 },
  { km: 50, jobs: 58, scale: 1 },
];

const slots = ['Morning (9–12)', 'Afternoon (12–4)', 'Evening (4–7)'];

export function ProviderRadiusDemo() {
  const [selectedRadius, setSelectedRadius] = useState(radiusOptions[1]);
  const [activeSlots, setActiveSlots] = useState<string[]>(['Morning (9–12)', 'Afternoon (12–4)']);

  const toggleSlot = (slot: string) => {
    setActiveSlots((prev) =>
      prev.includes(slot) ? (prev.length > 1 ? prev.filter((s) => s !== slot) : prev) : [...prev, slot],
    );
  };

  return (
    <div className="mt-8 space-y-5">
      {/* Radius Preset Selector + Animated Radar */}
      <div className="rounded-[1.5rem] border border-line bg-bg p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-muted">
            <MapPin className="h-3.5 w-3.5 text-brand-500" />
            Coverage Radius (5–50 km)
          </div>
          <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-600">
            {selectedRadius.jobs} nearby jobs
          </span>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <div className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-full border border-brand-200 bg-white">
            <motion.div
              animate={{ scale: selectedRadius.scale }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              className="h-16 w-16 rounded-full border border-brand-400/50 bg-brand-300/20"
            />
            <span className="absolute h-2.5 w-2.5 rounded-full bg-brand-500 shadow-sm" />
          </div>

          <div className="flex flex-wrap gap-2">
            {radiusOptions.map((option) => {
              const active = option.km === selectedRadius.km;
              return (
                <button
                  key={option.km}
                  type="button"
                  onClick={() => setSelectedRadius(option)}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-xs font-medium transition',
                    active
                      ? 'border-brand-500 bg-brand-500 text-white shadow-sm'
                      : 'border-line bg-white text-text hover:border-brand-300',
                  )}
                >
                  {option.km} km
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Weekly Availability Slots */}
      <div className="rounded-[1.5rem] border border-line bg-bg p-4">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-muted">
          <Clock3 className="h-3.5 w-3.5 text-brand-500" />
          Daily Time Slots (Mon–Sun)
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {slots.map((slot) => {
            const active = activeSlots.includes(slot);
            return (
              <button
                key={slot}
                type="button"
                onClick={() => toggleSlot(slot)}
                className={cn(
                  'rounded-xl border px-3 py-2 text-xs font-medium transition',
                  active
                    ? 'border-brand-300 bg-brand-50 text-brand-600'
                    : 'border-line bg-white text-muted hover:text-text',
                )}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
