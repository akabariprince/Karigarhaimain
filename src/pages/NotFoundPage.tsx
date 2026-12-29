import { Link } from 'react-router-dom';
import { Rings } from '../components/home/AppShowcase';
import { Button } from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';

export default function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-5 sm:pt-32 lg:px-8">
      <div className="relative grid min-h-[60vh] place-items-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 to-brand-600 px-5 py-20 text-center text-white">
        <Rings className="left-1/2 top-1/2 h-[52rem] w-[52rem] -translate-x-1/2 -translate-y-1/2" />
        <div className="relative animate-rise">
          <p className="font-display text-[clamp(5rem,20vw,10rem)] font-semibold leading-none tracking-[-0.06em] text-white/25">
            404
          </p>
          <h1 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">Page not found</h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-7 text-white/85">
            This page may have moved. Head back home or browse all services.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild variant="ghost" size="lg" className="border-transparent text-brand-600">
              <Link to="/">Return home</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/40 text-white hover:border-white hover:bg-white/10"
            >
              <Link to="/services">{t.ui.viewAll}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
