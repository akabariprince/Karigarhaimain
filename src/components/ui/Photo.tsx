import type { ImgHTMLAttributes } from 'react';
import { mediaMeta } from '../../data/media';

type PhotoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> & {
  src: string;
  alt: string;
  /** Load immediately with high priority. Use only for above-the-fold images. */
  priority?: boolean;
};

/** Responsive, lazy-loaded image. Remote URLs (e.g. from the API) pass through unchanged. */
export function Photo({ src, alt, sizes, priority, ...props }: PhotoProps) {
  const meta = mediaMeta[src];
  return (
    <img
      sizes={meta ? sizes : undefined}
      srcSet={meta ? `${meta.small} 480w, ${src} ${meta.width}w` : undefined}
      src={src}
      width={meta?.width}
      height={meta?.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      {...props}
    />
  );
}
