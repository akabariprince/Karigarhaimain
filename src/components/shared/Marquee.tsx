type MarqueeProps = {
  items: string[];
};

export function Marquee({ items }: MarqueeProps) {
  return (
    <div className="group overflow-hidden border-y border-line bg-panel py-5">
      <div className="fade-x">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {/* The second copy only makes the loop seamless, so it is hidden from assistive tech. */}
          {[false, true].map((copy) => (
            <ul
              key={String(copy)}
              aria-hidden={copy}
              className="flex min-w-[100vw] shrink-0 items-center justify-around whitespace-nowrap text-sm font-medium text-text"
            >
              {items.map((item) => (
                <li key={item} className="inline-flex items-center gap-3 px-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
