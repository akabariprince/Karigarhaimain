import { CheckCircle2, KeyRound, MapPin, Star } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { siteMedia } from '../../data/media';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export function PhoneShowcaseBanner() {
  const { t } = useLanguage();
  return (
    <Card data-reveal className="relative overflow-hidden border-brand-600/30 p-7 sm:p-10 md:p-12">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-500 via-brand-600 to-slate-950" />
      <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.35),transparent_24%),radial-gradient(circle_at_85%_80%,rgba(255,255,255,0.2),transparent_24%)]" />

      <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="max-w-xl text-white">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-white/75">
            {t.home.bannerEyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.055em] sm:text-4xl md:text-5xl">
            {t.home.bannerTitle}
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">{t.home.bannerDesc}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button
              asChild
              variant="ghost"
              className="border-white/25 bg-white text-slate-950 hover:bg-white/90"
            >
              <a
                href="https://play.google.com/store/apps/details?id=com.karigar.hai"
                target="_blank"
                rel="noreferrer"
              >
                {t.home.downloadAndroid}
              </a>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="border-white/25 bg-white/10 text-white hover:bg-white/15"
            >
              <a href="https://app.karigarhai.com/" target="_blank" rel="noreferrer">
                {t.home.openWebApp}
              </a>
            </Button>
          </div>
        </div>

        {/* Dual crisp CSS smartphone mockups */}
        <div className="mx-auto flex w-full max-w-[26rem] items-end justify-center gap-3 sm:gap-4">
          {/* Phone 1: Customer Job & Start OTP */}
          <div className="w-[48%] rounded-[1.8rem] border border-white/20 bg-slate-950 p-2 shadow-2xl">
            <div className="overflow-hidden rounded-[1.4rem] bg-white p-3 text-text">
              <div className="flex items-center justify-between text-[10px] font-medium text-muted">
                <span>Job #KH-2041</span>
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-brand-600">Active</span>
              </div>
              <p className="mt-2 font-display text-xs font-semibold">AC Servicing &amp; Check</p>
              <div className="mt-2.5 rounded-xl bg-slate-950 p-2.5 text-white">
                <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.2em] text-white/65">
                  <KeyRound className="h-3 w-3 text-brand-300" />
                  Start OTP
                </div>
                <p className="mt-1 font-display text-sm font-semibold tracking-[0.2em]">482 916</p>
              </div>
              <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-line bg-bg p-2">
                <img
                  src={siteMedia.electrician}
                  alt="Assigned provider"
                  className="h-8 w-8 rounded-lg object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-medium">Ramesh K.</p>
                  <p className="flex items-center gap-1 text-[10px] text-muted">
                    <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" /> 4.9 · 3.7 km
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Phone 2: Provider Nearby Jobs */}
          <div className="-mb-2 w-[48%] rounded-[1.8rem] border border-white/20 bg-slate-950 p-2 shadow-2xl sm:-mb-3">
            <div className="overflow-hidden rounded-[1.4rem] bg-white p-3 text-text">
              <div className="flex items-center justify-between text-[10px] font-medium text-muted">
                <span>Find Jobs</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-emerald-700">
                  20 km
                </span>
              </div>
              <div className="mt-2.5 space-y-2">
                <div className="rounded-xl border border-line bg-bg p-2">
                  <p className="text-[11px] font-medium">Tap Leakage Fix</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[10px] text-muted">
                    <MapPin className="h-2.5 w-2.5 text-brand-500" /> 2.4 km · Today
                  </p>
                </div>
                <div className="rounded-xl border border-brand-200 bg-brand-50/70 p-2">
                  <p className="text-[11px] font-medium text-brand-700">Short Circuit Repair</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[10px] text-brand-600">
                    <CheckCircle2 className="h-2.5 w-2.5" /> Bid Accepted · ₹850
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
