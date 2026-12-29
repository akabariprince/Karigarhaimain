import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaqAccordion } from '../components/home/FaqAccordion';
import {
  container,
  CtaBand,
  ctaPrimary,
  ctaSecondary,
  FilterPills,
  Page,
  PageHero,
  SearchField,
} from '../components/page/PageParts';
import { Button } from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';
import { WHATSAPP_URL } from '../data/links';
import { categorizedFaqs } from '../data/pages';
import { cn } from '../lib/cn';

const ALL = 'All';
const filters = [ALL, ...categorizedFaqs.map((group) => group.category)];

export default function FaqPage() {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(ALL);

  const groups = useMemo(() => {
    const q = search.trim().toLowerCase();
    return categorizedFaqs
      .filter((group) => category === ALL || group.category === category)
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) => !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [search, category]);

  return (
    <Page>
      <PageHero eyebrow={t.pages.faq.eyebrow} title={t.pages.faq.title} description={t.pages.faq.desc}>
        <SearchField
          value={search}
          onChange={setSearch}
          placeholder={t.pages.faq.searchPlaceholder}
          className="max-w-2xl"
        />
        <div className="mt-4">
          <FilterPills options={filters} value={category} onChange={setCategory} label="FAQ category" />
        </div>
      </PageHero>

      <section className={cn(container, 'pb-16 sm:pb-20 lg:pb-28')}>
        <div className="divide-y divide-line border-t border-line">
          {groups.map((group) => (
            <div key={group.category} className="grid gap-x-16 py-10 lg:grid-cols-[0.55fr_1.45fr] lg:py-14">
              <h2 className="text-balance font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-text lg:sticky lg:top-32 lg:self-start">
                {group.category}
              </h2>
              <div className="lg:-mt-6">
                {/* Remounting on search opens the first match */}
                <FaqAccordion key={search} items={group.items} />
              </div>
            </div>
          ))}
        </div>
        {groups.length === 0 ? (
          <div className="flex flex-col items-center py-14 text-center">
            <p className="font-display text-xl font-semibold">No matching questions</p>
            <p className="mt-2 text-base text-muted">Try another keyword or reset the category filter.</p>
            <Button
              variant="ghost"
              className="mt-6"
              onClick={() => {
                setSearch('');
                setCategory(ALL);
              }}
            >
              {t.ui.clear}
            </Button>
          </div>
        ) : null}
      </section>

      <CtaBand title="Still have a question?" copy={t.pages.contact.desc}>
        <Button asChild variant="ghost" size="lg" className={ctaPrimary}>
          <Link to="/contact">{t.nav.contact}</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className={ctaSecondary}>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </Button>
      </CtaBand>
    </Page>
  );
}
