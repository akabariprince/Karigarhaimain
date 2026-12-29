import { Check, Clock3, MapPin } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/cn';

const radiusOptions = [
  { km: 10, jobs: 8 },
  { km: 20, jobs: 19 },
  { km: 30, jobs: 34 },
  { km: 50, jobs: 58 },
];

const slots = ['Morning (9–12)', 'Afternoon (12–4)', 'Evening (4–7)'];

const PX_PER_KM = 1.9;

// One dot per nearby job, placed inside the ring that first covers it, so the map always matches the count.
const jobDots = radiusOptions.flatMap(({ km, jobs }, ring) => {
  const inner = ring === 0 ? 3 : radiusOptions[ring - 1].km;
  const first = ring === 0 ? 0 : radiusOptions[ring - 1].jobs;
  return Array.from({ length: jobs - first }, (_, i) => {
    const angle = (first + i) * 2.39996;
    const distance = inner + (km - inner) * (0.2 + 0.65 * ((i * 0.618) % 1));
    return {
      km,
      x: 100 + Math.cos(angle) * distance * PX_PER_KM,
      y: 100 + Math.sin(angle) * distance * PX_PER_KM,
    };
  });
});

export function ProviderRadiusDemo() {
  const [selected, setSelected] = useState(radiusOptions[1]);
  const [activeSlots, setActiveSlots] = useState<string[]>(['Morning (9–12)', 'Afternoon (12–4)']);

  const toggleSlot = (slot: string) => {
    setActiveSlots((prev) =>
      prev.includes(slot) ? (prev.length > 1 ? prev.filter((s) => s !== slot) : prev) : [...prev, slot],
    );
  };

  return (
    <div className="mt-8">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
        <svg viewBox="0 0 200 200" aria-hidden="true" className="w-52 shrink-0 sm:w-56">
          {radiusOptions.map(({ km }) => (
            <circle
              key={km}
              cx="100"
              cy="100"
              r={km * PX_PER_KM}
              fill="none"
              strokeDasharray="2 4"
              className="stroke-brand-200"
            />
          ))}
          <circle
            cx="100"
            cy="100"
            r={50 * PX_PER_KM}
            className="fill-brand-400/15 stroke-brand-500 transition-transform duration-500 ease-smooth"
            vectorEffect="non-scaling-stroke"
            strokeWidth="1.5"
            style={{ transform: `scale(${selected.km / 50})`, transformOrigin: '100px 100px' }}
          />
          {jobDots.map((dot, i) => (
            <circle
              key={i}
              cx={dot.x}
              cy={dot.y}
              r="2.6"
              className={cn(
                'transition-[fill,opacity] duration-500',
                dot.km <= selected.km ? 'fill-brand-500' : 'fill-brand-300 opacity-40',
              )}
            />
          ))}
          <circle cx="100" cy="100" r="6" strokeWidth="3" className="fill-brand-600 stroke-white" />
        </svg>

        <div className="w-full">
          <p className="flex items-center gap-2 text-sm font-medium text-muted">
            <MapPin className="h-4 w-4 shrink-0 text-brand-500" />
            Coverage Radius (5–50 km)
          </p>
          <p aria-live="polite" className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-text">
            {selected.jobs} nearby jobs
          </p>
          <div role="group" aria-label="Coverage radius" className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {radiusOptions.map((option) => {
              const active = option.km === selected.km;
              return (
                <button
                  key={option.km}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(option)}
                  className={cn(
                    'h-11 whitespace-nowrap rounded-full border px-2 text-sm font-semibold transition',
                    active
                      ? 'border-brand-500 bg-brand-500 text-white'
                      : 'border-line bg-panel text-text hover:border-brand-300 hover:text-brand-600',
                  )}
                >
                  {option.km} km
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-7 border-t border-line pt-6">
        <p className="flex items-center gap-2 text-sm font-medium text-muted">
          <Clock3 className="h-4 w-4 shrink-0 text-brand-500" />
          Daily Time Slots (Mon–Sun)
        </p>
        <div role="group" aria-label="Daily time slots" className="mt-3 flex flex-wrap gap-2">
          {slots.map((slot) => {
            const active = activeSlots.includes(slot);
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={active}
                onClick={() => toggleSlot(slot)}
                className={cn(
                  'inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition',
                  active
                    ? 'border-brand-300 bg-brand-50 text-brand-600'
                    : 'border-line bg-panel text-muted hover:border-brand-300 hover:text-text',
                )}
              >
                <Check
                  className={cn('h-4 w-4 transition-opacity', active ? 'opacity-100' : 'opacity-20')}
                />
                {slot}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
