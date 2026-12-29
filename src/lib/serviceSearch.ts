import type { ServiceCategory } from '../hooks/useCategories';

export type CategoryMatch = {
  category: ServiceCategory;
  /** Ids of the services that match the query themselves. */
  hits: Set<string>;
};

const words = (text: string) => text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];

/** "plumber" should find "Plumbing" and "painter" should find "Painting". */
const stem = (word: string) => {
  const short = word.replace(/(ers?|ing|s)$/, '');
  return short.length >= 4 ? short : word;
};

const has = (textWords: string[], token: string) =>
  token.length <= 2
    ? textWords.includes(token)
    : textWords.some((word) => word.startsWith(stem(token)));

const generic = new Set(['repair', 'service', 'services', 'servicing', 'work', 'installation', 'and', 'for', 'the']);

export function searchServices(categories: ServiceCategory[], query: string): CategoryMatch[] {
  const tokens = words(query);
  if (tokens.length === 0) return categories.map((category) => ({ category, hits: new Set() }));

  const exact = match(categories, tokens);
  if (exact.length > 0 || tokens.length === 1) return exact;

  // "ceiling fan repair": nothing has every word, so search the telling words one at a time.
  const found = new Map<string, CategoryMatch>();
  for (const token of tokens.filter((word) => word.length > 2 && !generic.has(word))) {
    for (const entry of match(categories, [token])) {
      const known = found.get(entry.category.id);
      if (known) entry.hits.forEach((id) => known.hits.add(id));
      else found.set(entry.category.id, entry);
    }
  }
  return [...found.values()];
}

function match(categories: ServiceCategory[], tokens: string[]): CategoryMatch[] {
  const scored = categories.map((category) => {
    const nameWords = words(category.name);
    const inName = tokens.every((token) => has(nameWords, token));
    const hits = new Set(
      category.services
        .filter((service) => {
          const serviceWords = words(service.name);
          return (
            tokens.some((token) => has(serviceWords, token)) &&
            tokens.every((token) => has(serviceWords, token) || has(nameWords, token))
          );
        })
        .map((service) => service.id),
    );
    const inDescription = tokens.every((token) => has(words(category.description), token));
    return { category, hits, score: inName ? 3 : hits.size > 0 ? 2 : inDescription ? 1 : 0 };
  });

  // Descriptions are broad, so they only count when nothing matches by name.
  const floor = scored.some((entry) => entry.score > 1) ? 2 : 1;
  return scored.filter((entry) => entry.score >= floor).sort((a, b) => b.score - a.score);
}
