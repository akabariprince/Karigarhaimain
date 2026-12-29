import { cn } from '../../lib/cn';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', className)}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-2.5 max-w-[20ch] text-balance font-display text-[clamp(1.85rem,4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-text">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[62ch] text-base leading-7 text-muted">{description}</p>
      ) : null}
    </div>
  );
}
