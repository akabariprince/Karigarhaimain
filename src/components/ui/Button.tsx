import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/cn';
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition duration-200 ease-smooth active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&>svg]:transition-transform [&>svg]:duration-200 hover:[&>svg]:translate-x-0.5',
  {
    variants: {
      variant: {
        solid: 'border-transparent bg-brand-500 text-white shadow-soft hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-lift',
        ghost: 'border-line bg-panel text-text hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-600 hover:shadow-soft',
        outline: 'border-line bg-transparent text-text hover:bg-panel',
      },
      size: {
        sm: 'h-11 px-5',
        md: 'h-12',
        lg: 'h-14 px-6',
      },
    },
    defaultVariants: {
      variant: 'solid',
      size: 'md',
    },
  },
);

type BaseProps = {
  asChild?: boolean;
  children: ReactNode;
  className?: string;
};

export function Button({
  asChild,
  className,
  variant,
  size,
  ...props
}: BaseProps &
  VariantProps<typeof buttonVariants> &
  (ButtonHTMLAttributes<HTMLButtonElement> | AnchorHTMLAttributes<HTMLAnchorElement>)) {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...(props as any)} />;
}
