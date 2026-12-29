import { Search } from 'lucide-react';
import { type FormEvent, type KeyboardEvent, useId, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import type { ServiceCategory } from '../../hooks/useCategories';
import { cn } from '../../lib/cn';
import { searchServices } from '../../lib/serviceSearch';
import { CategoryImage } from '../shared/CategoryImage';
import { Button } from '../ui/Button';

type Suggestion = { id: string; label: string; detail: string; image?: string };

/** Hero search with live suggestions taken from the API categories and services. */
export function ServiceSearch({ categories }: { categories: ServiceCategory[] | null }) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const listId = useId();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const suggestions = useMemo<Suggestion[]>(() => {
    if (!categories || query.trim().length < 2) return [];
    return searchServices(categories, query)
      .flatMap(({ category, hits }) => {
        const own: Suggestion = {
          id: category.id,
          label: category.name,
          detail: `${category.services.length} ${t.ui.services}`,
          image: category.image,
        };
        const services = category.services
          .filter((service) => hits.has(service.id))
          .slice(0, 2)
          .map((service) => ({
            id: service.id,
            label: service.name,
            detail: category.name,
            image: category.image,
          }));
        return services.length > 0 ? [...services, own] : [own];
      })
      .slice(0, 6);
  }, [categories, query, t]);

  const showList = open && suggestions.length > 0;

  const go = (text: string) => {
    const q = text.trim();
    navigate(q ? `/services?q=${encodeURIComponent(q)}` : '/services');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    go(showList && active >= 0 ? suggestions[active].label : query);
  };

  const handleKeys = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setOpen(false);
      setActive(-1);
      return;
    }
    if (suggestions.length === 0 || (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')) return;
    event.preventDefault();
    setOpen(true);
    const step = event.key === 'ArrowDown' ? 1 : -1;
    // -1 is the text field itself, so the arrows cycle through it as well.
    const count = suggestions.length + 1;
    setActive((current) => ((current + 1 + step + count) % count) - 1);
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      className="relative z-20 mt-7 flex max-w-[40rem] flex-col gap-2 rounded-[1.75rem] border border-line bg-panel p-2 shadow-lift transition-[border-color,box-shadow] duration-300 focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-400/15 sm:flex-row sm:items-center sm:rounded-full"
    >
      <label className="flex h-12 min-w-0 flex-1 items-center gap-2.5 pl-3">
        <Search className="h-5 w-5 shrink-0 text-brand-500" />
        <span className="sr-only">{t.home.searchPlaceholder}</span>
        <input
          type="search"
          role="combobox"
          enterKeyHint="search"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={showList}
          aria-controls={listId}
          aria-activedescendant={showList && active >= 0 ? `${listId}-${active}` : undefined}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeys}
          placeholder={t.home.searchPlaceholder}
          className="w-full min-w-0 text-ellipsis bg-transparent text-base text-text placeholder:text-muted focus:outline-none sm:text-sm"
        />
      </label>

      <Button type="submit" className="w-full shrink-0 px-5 sm:w-auto">
        {t.home.searchBtn}
      </Button>

      <ul
        id={listId}
        role="listbox"
        aria-label={t.home.allServices}
        data-lenis-prevent
        hidden={!showList}
        className="absolute inset-x-0 top-full mt-2 max-h-[22rem] overflow-y-auto rounded-3xl border border-line bg-panel p-2 shadow-lift"
      >
        {suggestions.map((item, index) => (
          <li
            key={item.id}
            id={`${listId}-${index}`}
            role="option"
            aria-selected={index === active}
            // Keeps focus in the field so the list is still open when the click arrives.
            onMouseDown={(event) => event.preventDefault()}
            onMouseEnter={() => setActive(index)}
            onClick={() => go(item.label)}
            className={cn(
              'flex min-h-[3.25rem] cursor-pointer items-center gap-3 rounded-2xl px-3 py-1.5 transition-colors',
              index === active && 'bg-brand-50',
            )}
          >
            <CategoryImage src={item.image} name={item.label} className="h-10 w-10 shrink-0 rounded-xl text-base" />
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-text">{item.label}</span>
              <span className="block truncate text-[0.8125rem] text-muted">{item.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </form>
  );
}
