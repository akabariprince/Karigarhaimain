import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Clock3, ShieldCheck, Star } from 'lucide-react';
import type { MouseEvent } from 'react';
import { siteMedia } from '../../data/media';

export function HeroStage() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      data-hero-stage
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto mt-4 w-full max-w-[36rem] [perspective:1200px] lg:mt-0"
    >
      <div className="absolute -inset-4 -z-10 rounded-[3rem] bg-gradient-to-br from-brand-200/35 via-brand-50/40 to-warm/10 blur-3xl" />

      <motion.div
        style={{ rotateX, rotateY }}
        className="grid grid-cols-2 gap-3.5 will-change-transform sm:gap-4"
      >
        {/* Left column: Plumber portrait + floating trust badges */}
        <div className="space-y-3.5 sm:space-y-4">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/90 bg-white p-1.5 shadow-[0_20px_50px_rgba(7,19,22,0.1)]">
            <img
              src={siteMedia.plumber}
              alt="Verified plumber on KarigarHai"
              className="aspect-[4/4.8] w-full rounded-[1.4rem] object-cover object-top"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-white/92 px-3 py-1 text-[11px] font-medium text-text shadow-sm backdrop-blur-md">
              Plumbing · 3.7 km
            </span>
          </div>

          <div
            data-hero-float
            className="space-y-2 rounded-[1.5rem] border border-white/90 bg-white/92 p-3.5 shadow-[0_16px_40px_rgba(7,19,22,0.08)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-text">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>4.8+ Rated Karigars</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted">
              <Clock3 className="h-3.5 w-3.5 text-brand-500" />
              <span>6-Digit Start OTP</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-500" />
              <span>Aadhaar &amp; PAN Verified</span>
            </div>
          </div>
        </div>

        {/* Right column: Electrician + Cleaner portraits */}
        <div className="space-y-3.5 pt-5 sm:space-y-4 sm:pt-7">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/90 bg-white p-1.5 shadow-[0_20px_50px_rgba(7,19,22,0.1)]">
            <img
              src={siteMedia.electrician}
              alt="Verified electrician on KarigarHai"
              className="aspect-[4/4.3] w-full rounded-[1.4rem] object-cover object-top"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-white/92 px-3 py-1 text-[11px] font-medium text-text shadow-sm backdrop-blur-md">
              Electrician · KYC OK
            </span>
          </div>

          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/90 bg-white p-1.5 shadow-[0_20px_50px_rgba(7,19,22,0.1)]">
            <img
              src={siteMedia.cleaner}
              alt="Verified home care professional on KarigarHai"
              className="aspect-[4/4.3] w-full rounded-[1.4rem] object-cover object-top"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-white/92 px-3 py-1 text-[11px] font-medium text-text shadow-sm backdrop-blur-md">
              Home Care · Photo Proof
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
