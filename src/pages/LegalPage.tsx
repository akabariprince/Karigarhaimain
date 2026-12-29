import { Link, useLocation } from 'react-router-dom';
import { container } from '../components/page/PageParts';
import { legalPages } from '../data/legal';
import { cn } from '../lib/cn';

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function LegalPage() {
  const { pathname } = useLocation();
  const page = legalPages[pathname];

  return (
    <div className="pt-24 sm:pt-28">
      <header className={cn(container, 'pb-10 pt-6 sm:pt-8')}>
        <h1 className="font-display text-[clamp(2.25rem,8vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-text">
          {page.title}
        </h1>
        <p className="mt-5 max-w-[60ch] text-base leading-7 text-muted sm:text-lg sm:leading-8">{page.subtitle}</p>
        <p className="mt-3 text-sm text-muted">
          Developed by <span className="font-semibold text-text">Astitva Technologies</span>
        </p>
        <nav aria-label="Legal pages" className="mt-7 flex flex-wrap gap-2">
          {Object.entries(legalPages).map(([path, { title }]) => (
            <Link
              key={path}
              to={path}
              aria-current={path === pathname ? 'page' : undefined}
              className={cn(
                'inline-flex h-11 items-center rounded-full border px-4 text-sm font-semibold transition',
                path === pathname
                  ? 'border-brand-500 bg-brand-500 text-white'
                  : 'border-line bg-panel text-muted hover:border-brand-300 hover:text-brand-600',
              )}
            >
              {title}
            </Link>
          ))}
        </nav>
      </header>

      <div className="border-t border-line bg-panel">
        <div className={cn(container, 'grid gap-12 py-12 lg:grid-cols-[16rem_1fr] lg:gap-20 lg:py-20')}>
          <nav aria-label="On this page" className="hidden lg:sticky lg:top-32 lg:block lg:self-start">
            <p className="text-sm font-semibold text-text">On this page</p>
            <ul className="mt-3 border-l border-line text-sm text-muted">
              {page.sections.map((section) => (
                <li key={section.heading}>
                  <a
                    href={`#${slug(section.heading)}`}
                    className="-ml-px block border-l-2 border-transparent py-2 pl-4 transition-colors hover:border-brand-500 hover:text-brand-600"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-[68ch] space-y-10">
            {page.sections.map((section, index) => (
              <section key={section.heading} id={slug(section.heading)} className="scroll-mt-28">
                <h2 className="font-display text-xl font-semibold tracking-[-0.025em] text-text sm:text-2xl">
                  {index + 1}. {section.heading}
                </h2>
                <p className="mt-3 text-base leading-7 text-text/80 sm:text-lg sm:leading-8">{section.body}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
