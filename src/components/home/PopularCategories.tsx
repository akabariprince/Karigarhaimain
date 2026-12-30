import { ArrowUpRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import type { ServiceCategory } from '../../hooks/useCategories';
import { CategoryImage } from '../shared/CategoryImage';
import { LoadError } from '../shared/LoadError';

const COUNT = 8;
const grid = 'mt-9 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-12 lg:grid-cols-4';

type Props = {
  categories: ServiceCategory[] | null;
  failed: boolean;
  onRetry: () => void;
};

/** The eight most popular categories, exactly as the API returns them. */
export function PopularCategories({ categories, failed, onRetry }: Props) {
  const { t } = useLanguage();

  if (failed) return <LoadError onRetry={onRetry} />;

  if (!categories) {
    return (
      <div role="status" aria-label="Loading services" className={grid}>
        {Array.from({ length: COUNT }, (_, i) => (
          <div
            key={i}
            className="h-[13.5rem] animate-pulse rounded-3xl border border-line bg-panel p-4 sm:h-[17.5rem] sm:p-5"
          >
            <div className="h-24 rounded-2xl bg-brand-50 sm:h-36" />
            <div className="mt-5 h-4 w-2/3 rounded-full bg-brand-100" />
            <div className="mt-3 h-3 w-full rounded-full bg-brand-50" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className={grid}>
      {categories.slice(0, COUNT).map((category, index) => (
        <li
          key={category.id}
          className="animate-rise"
          style={{ animationDelay: `${index * 50}ms` } as CSSProperties}
        >
          <Link
            to={`/services?q=${encodeURIComponent(category.name)}`}
            className="group relative flex h-full flex-col justify-between gap-3 overflow-hidden rounded-[1.5rem] border border-line/80 bg-gradient-to-br from-white via-panel to-brand-50/45 p-3.5 shadow-[0_10px_30px_rgba(7,19,22,0.05)] transition-all duration-300 ease-smooth hover:-translate-y-1.5 hover:border-brand-300/80 hover:shadow-[0_22px_50px_rgba(16,106,117,0.13)] sm:gap-4 sm:rounded-[1.75rem] sm:p-5"
          >
            {/* Top row: Category title + top-right arrow */}
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-[0.9375rem] font-semibold leading-snug tracking-[-0.02em] text-text transition-colors group-hover:text-brand-600 sm:text-lg">
                {category.name}
              </h3>
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line/80 bg-bg/90 text-brand-500 transition-all duration-300 group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white">
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>

            {/* Bottom row: Service count pill + icon */}
            <div className="flex items-end justify-between gap-2">
              {category.services.length > 0 ? (
                <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-brand-50/90 px-2.5 py-0.5 text-[11px] font-semibold text-brand-600 ring-1 ring-brand-200/60">
                  {category.services.length} {t.ui.services}
                </span>
              ) : (
                <span />
              )}
              <div className="relative shrink-0">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 scale-110 rounded-full bg-brand-200/35 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <CategoryImage
                  src={category.image}
                  name={category.name}
                  className="h-11 w-11 object-contain drop-shadow-[0_8px_16px_rgba(7,19,22,0.08)] transition-transform duration-500 ease-smooth group-hover:-translate-y-0.5 group-hover:scale-110 sm:h-16 sm:w-16"
                />
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
