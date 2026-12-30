import { Check, ChevronDown } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { container, FilterPills, Page, PageHero, SearchField } from '../components/page/PageParts';
import { Button } from '../components/ui/Button';
import { Photo } from '../components/ui/Photo';
import { useLanguage } from '../context/LanguageContext';
import { siteMedia } from '../data/media';
import { blogArticles, type BlogPost } from '../data/pages';
import { cn } from '../lib/cn';

const ALL = 'All';
const filters = [ALL, ...new Set(blogArticles.map((post) => post.category))];

const photos = [
  siteMedia.flowStep1,
  siteMedia.flowStep2,
  siteMedia.flowStep3,
  siteMedia.flowStep4,
  siteMedia.flowStep5,
  siteMedia.flowStep6,
];
const photoFor = (post: BlogPost) => photos[blogArticles.indexOf(post) % photos.length];

export default function BlogPage() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const linked = searchParams.get('post');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(ALL);
  const [open, setOpen] = useState<string | null>(linked ?? blogArticles[0].slug);

  // Home page cards link to one guide: bring it into view already expanded.
  useEffect(() => {
    if (!linked) return;
    const frame = requestAnimationFrame(() =>
      document.getElementById(linked)?.scrollIntoView({ block: 'start' }),
    );
    return () => cancelAnimationFrame(frame);
  }, [linked]);

  const posts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return blogArticles.filter(
      (post) =>
        (category === ALL || post.category === category) &&
        (!q || [post.title, post.category, post.excerpt].some((text) => text.toLowerCase().includes(q))),
    );
  }, [search, category]);

  const toggle = (slug: string) => setOpen((current) => (current === slug ? null : slug));
  const filtered = search.trim() !== '' || category !== ALL;
  const [featured, ...rest] = posts;

  return (
    <Page>
      <PageHero eyebrow={t.pages.blog.eyebrow} title={t.pages.blog.title} description={t.pages.blog.desc}>
        <SearchField
          value={search}
          onChange={setSearch}
          placeholder={t.pages.blog.searchPlaceholder}
          className="max-w-2xl"
        />
        <div className="mt-4">
          <FilterPills options={filters} value={category} onChange={setCategory} label="Guide category" />
        </div>
      </PageHero>

      <section className={cn(container, 'pb-16 sm:pb-20 lg:pb-28')}>
        {featured && !filtered ? (
          <article
            id={featured.slug}
            className="group mb-12 grid scroll-mt-28 overflow-hidden rounded-[2rem] border border-line bg-panel shadow-soft lg:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="aspect-[16/9] overflow-hidden bg-brand-100 lg:aspect-auto">
              <Photo
                src={photoFor(featured)}
                alt=""
                priority
                sizes="(min-width: 1024px) 680px, 100vw"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 sm:p-9 lg:p-11">
              <PostText post={featured} open={open === featured.slug} onToggle={toggle} large />
            </div>
          </article>
        ) : null}

        <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {(filtered ? posts : rest).map((post) => (
            <article key={post.slug} id={post.slug} className="group scroll-mt-28">
              <div className="mb-5 aspect-[16/10] overflow-hidden rounded-3xl bg-brand-100">
                <Photo
                  src={photoFor(post)}
                  alt=""
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                  className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-smooth group-hover:scale-105"
                />
              </div>
              <PostText post={post} open={open === post.slug} onToggle={toggle} />
            </article>
          ))}
        </div>

        {posts.length === 0 ? (
          <div className="flex flex-col items-center py-14 text-center">
            <p className="font-display text-xl font-semibold">No matching guides</p>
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
    </Page>
  );
}

function PostText({
  post,
  open,
  onToggle,
  large,
}: {
  post: BlogPost;
  open: boolean;
  onToggle: (slug: string) => void;
  large?: boolean;
}) {
  const panelId = `${post.slug}-takeaways`;
  return (
    <>
      <p className="text-sm text-muted">
        <span className="font-semibold text-brand-500">{post.category}</span> · {post.readTime}
      </p>
      <h2
        className={cn(
          'mt-2 text-balance font-display font-semibold tracking-[-0.025em] text-text',
          large ? 'text-2xl leading-tight sm:text-3xl' : 'text-xl leading-snug',
        )}
      >
        {post.title}
      </h2>
      <p className="mt-3 text-base leading-7 text-muted">{post.excerpt}</p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onToggle(post.slug)}
        className="mt-2 inline-flex min-h-[2.75rem] items-center gap-1.5 text-base font-semibold text-brand-500 transition-colors hover:text-brand-600"
      >
        {open ? 'Hide takeaways' : 'Read key takeaways'}
        <ChevronDown className={cn('h-4 w-4 transition-transform duration-300', open && 'rotate-180')} />
      </button>
      <div
        id={panelId}
        inert={!open}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-300 ease-smooth',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <ul className="space-y-2.5 overflow-hidden">
          {post.takeaways.map((takeaway) => (
            <li key={takeaway} className="flex items-start gap-3 text-base leading-7 text-text first:pt-2">
              <Check className="mt-1.5 h-4 w-4 shrink-0 text-brand-500" />
              {takeaway}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
