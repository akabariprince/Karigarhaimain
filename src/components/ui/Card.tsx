import { cn } from '../../lib/cn';
import type { HTMLAttributes } from 'react';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-line bg-panel shadow-soft transition-[transform,box-shadow,border-color] duration-300 ease-smooth',
        className,
      )}
      {...props}
    />
  );
}
