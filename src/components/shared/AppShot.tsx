import { cn } from '../../lib/cn';

/** Screens from the KarigarHai Play Store listing, cut out to the phone outline. */
const shots = {
  'customer-home': { height: 984, alt: 'KarigarHai app home screen with popular service categories' },
  'post-job': { height: 1144, alt: 'Posting a job in the KarigarHai app: choosing an electrician service' },
  'provider-home': { height: 1151, alt: 'Provider dashboard in the KarigarHai app with bids and jobs nearby' },
  'provider-bids': { height: 1145, alt: 'My Submitted Bids screen in the KarigarHai app' },
};

export type AppShotName = keyof typeof shots;

export function AppShot({
  name,
  sizes = '280px',
  priority,
  className,
}: {
  name: AppShotName;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const shot = shots[name];
  return (
    <img
      src={`/app/${name}-560.webp`}
      srcSet={`/app/${name}-320.webp 320w, /app/${name}-560.webp 560w`}
      sizes={sizes}
      width={560}
      height={shot.height}
      alt={shot.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={cn('h-auto drop-shadow-[0_24px_36px_rgba(7,19,22,0.28)]', className)}
    />
  );
}
