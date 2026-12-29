import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import { cn } from '../../lib/cn';

type FaqItem = {
  q: string;
  a: string;
};

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="mt-6 divide-y divide-line border-y border-line">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `${baseId}-q${idx}`;
        const panelId = `${baseId}-a${idx}`;
        return (
          <div key={item.q}>
            <button
              id={buttonId}
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="group flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span
                className={cn(
                  'text-base font-semibold leading-6 transition-colors group-hover:text-brand-600',
                  isOpen ? 'text-brand-600' : 'text-text',
                )}
              >
                {item.q}
              </span>
              <span
                className={cn(
                  'grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-300 ease-smooth',
                  isOpen
                    ? 'rotate-180 bg-brand-500 text-white'
                    : 'bg-brand-50 text-brand-500 group-hover:bg-brand-100',
                )}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            {/* Closed answers stay in the DOM (crawlable, animatable) but are inert. */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-300 ease-smooth',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-[68ch] pb-6 pr-12 text-base leading-7 text-muted">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
