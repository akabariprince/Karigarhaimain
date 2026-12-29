import { useState } from 'react';
import { cn } from '../../lib/cn';

/** Category artwork from the API, or the category initial when there is none or it fails to load. */
export function CategoryImage({
  src,
  name,
  className,
}: {
  src?: string;
  name: string;
  className?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || src === failedSrc) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          'grid place-items-center rounded-2xl bg-brand-100 font-display text-2xl font-semibold text-brand-500',
          className,
        )}
      >
        {name.charAt(0)}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt=""
      width={256}
      height={256}
      loading="lazy"
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={cn('object-contain', className)}
    />
  );
}
