import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Clock3, ShieldCheck, Star } from 'lucide-react';
import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { siteMedia } from '../../data/media';

const heroCategories = [
  {
    name: 'Electrician',
    image: siteMedia.electrician,
    href: '/services?q=Electrician',
  },
  {
    name: 'Plumbing',
    image: siteMedia.plumber,
    href: '/services?q=Plumbing',
  },
  {
    name: 'AC Repair & Services',
    image: siteMedia.ac,
    href: '/services?q=AC%20Repair%20%26%20Services',
  },
  {
    name: 'Carpenter',
    image: siteMedia.carpenter,
    href: '/services?q=Carpenter',
  },
  {
    name: 'Home Cleaning',
    image: siteMedia.cleaner,
    href: '/services?q=Home%20Cleaning',
  },
];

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
        {/* Left column: Electrician, Plumbing + floating trust card */}
        <div className="space-y-3.5 sm:space-y-4">
          {heroCategories.slice(0, 2).map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="group relative block overflow-hidden rounded-[1.75rem] border border-white/90 bg-white p-1.5 shadow-[0_20px_50px_rgba(7,19,22,0.1)]"
            >
              <img
                src={item.image}
                alt={item.name}
                className="aspect-[4/3.8] w-full rounded-[1.4rem] object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/92 px-3 py-1 text-[11px] font-medium text-text shadow-sm backdrop-blur-md">
                {item.name}
              </span>
            </Link>
          ))}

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

        {/* Right column: AC Repair & Services, Carpenter, Home Cleaning */}
        <div className="space-y-3.5 pt-5 sm:space-y-4 sm:pt-7">
          {heroCategories.slice(2, 5).map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="group relative block overflow-hidden rounded-[1.75rem] border border-white/90 bg-white p-1.5 shadow-[0_20px_50px_rgba(7,19,22,0.1)]"
            >
              <img
                src={item.image}
                alt={item.name}
                className="aspect-[4/3.4] w-full rounded-[1.4rem] object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/92 px-3 py-1 text-[11px] font-medium text-text shadow-sm backdrop-blur-md">
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
