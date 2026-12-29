import type { KeyboardEvent } from 'react';

/** Arrow/Home/End navigation for a `role="tablist"`. Moves focus and selects the new tab. */
export function handleTabKeys(
  event: KeyboardEvent<HTMLElement>,
  current: number,
  count: number,
  select: (index: number) => void,
  vertical = false,
) {
  const next = {
    [vertical ? 'ArrowDown' : 'ArrowRight']: (current + 1) % count,
    [vertical ? 'ArrowUp' : 'ArrowLeft']: (current - 1 + count) % count,
    Home: 0,
    End: count - 1,
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  select(next);
  event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus({ preventScroll: true });
}
