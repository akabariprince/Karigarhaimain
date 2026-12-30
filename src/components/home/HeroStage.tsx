import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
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
      {/* Decorative background circles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute -left-4 top-6 h-36 w-36 rounded-full bg-brand-500/10 blur-xl sm:h-48 sm:w-48" />
        <span className="absolute right-4 top-1/3 h-28 w-28 rounded-full border border-brand-400/25 bg-brand-200/20" />
        <span className="absolute bottom-4 left-1/4 h-24 w-24 rounded-full bg-brand-400/15 blur-lg" />
      </div>

      <motion.div
        style={{ rotateX, rotateY }}
        className="grid grid-cols-2 items-center gap-3.5 will-change-transform sm:gap-4"
      >
        {/* 1. Electrician - Rounded Box */}
        <Link
          to="/services?q=Electrician"
          className="group relative block overflow-hidden rounded-[1.75rem] border border-white/90 bg-white p-1.5 shadow-[0_18px_45px_rgba(7,19,22,0.1)]"
        >
          <img
            src={siteMedia.electrician}
            alt="Electrician"
            className="aspect-square w-full rounded-[1.35rem] object-cover object-top transition duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-text shadow-sm backdrop-blur-md">
            Electrician
          </span>
        </Link>

        {/* 2. Plumbing - Circle (offset down) */}
        <div className="flex justify-center pt-4 sm:pt-6">
          <Link
            to="/services?q=Plumbing"
            className="group relative block aspect-square w-full max-w-[13.5rem] overflow-hidden rounded-full border-2 border-white bg-white p-1.5 shadow-[0_18px_45px_rgba(7,19,22,0.1)]"
          >
            <img
              src={siteMedia.plumber}
              alt="Plumbing"
              className="h-full w-full rounded-full object-cover object-top transition duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-text shadow-sm backdrop-blur-md">
              Plumbing
            </span>
          </Link>
        </div>

        {/* 3. AC Repair & Services - Circle (offset up/left) */}
        <div className="flex justify-center -mt-2 sm:-mt-3">
          <Link
            to="/services?q=AC%20Repair%20%26%20Services"
            className="group relative block aspect-square w-full max-w-[13rem] overflow-hidden rounded-full border-2 border-white bg-white p-1.5 shadow-[0_18px_45px_rgba(7,19,22,0.1)]"
          >
            <img
              src={siteMedia.ac}
              alt="AC Repair & Services"
              className="h-full w-full rounded-full object-cover object-top transition duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 left-1/2 max-w-[85%] -translate-x-1/2 truncate rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-text shadow-sm backdrop-blur-md">
              AC Repair
            </span>
          </Link>
        </div>

        {/* 4. Carpenter - Rounded Box */}
        <Link
          to="/services?q=Carpenter"
          className="group relative block overflow-hidden rounded-[1.75rem] border border-white/90 bg-white p-1.5 shadow-[0_18px_45px_rgba(7,19,22,0.1)]"
        >
          <img
            src={siteMedia.carpenter}
            alt="Carpenter"
            className="aspect-square w-full rounded-[1.35rem] object-cover object-top transition duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-text shadow-sm backdrop-blur-md">
            Carpenter
          </span>
        </Link>

        {/* 5. Home Cleaning - Rounded Box + Trust Card */}
        <Link
          to="/services?q=Home%20Cleaning"
          className="group relative block overflow-hidden rounded-[1.75rem] border border-white/90 bg-white p-1.5 shadow-[0_18px_45px_rgba(7,19,22,0.1)]"
        >
          <img
            src={siteMedia.cleaner}
            alt="Home Cleaning"
            className="aspect-square w-full rounded-[1.35rem] object-cover object-top transition duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-text shadow-sm backdrop-blur-md">
            Home Cleaning
          </span>
        </Link>

        {/* 6. Painting - Circle (offset) */}
        <div className="flex justify-center pt-3 sm:pt-4">
          <Link
            to="/services?q=Painter"
            className="group relative block aspect-square w-full max-w-[13rem] overflow-hidden rounded-full border-2 border-white bg-white p-1.5 shadow-[0_18px_45px_rgba(7,19,22,0.1)]"
          >
            <img
              src={siteMedia.painter}
              alt="Painting"
              className="h-full w-full rounded-full object-cover object-top transition duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-text shadow-sm backdrop-blur-md">
              Painting
            </span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
