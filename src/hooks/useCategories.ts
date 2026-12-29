import { useCallback, useEffect, useState } from 'react';
import { fetchCategories, type ApiCategory } from '../lib/categoriesApi';

export type ServiceCategory = {
  id: string;
  name: string;
  description: string;
  image?: string;
  services: { id: string; name: string }[];
};

type Cached = { at: number; data: ServiceCategory[] };

const STORAGE_KEY = 'karigarhai_categories_v1';
// Image URLs in the response are signed for one hour. Reusing them for less than that keeps them
// valid and lets the browser cache the images instead of downloading them again under a new URL.
const TTL = 30 * 60 * 1000;

let memory: Cached | null = null;
let inflight: Promise<ServiceCategory[]> | null = null;

const isFresh = (entry: Cached | null): entry is Cached =>
  !!entry && Array.isArray(entry.data) && entry.data.length > 0 && Date.now() - entry.at < TTL;

function readCache(): ServiceCategory[] | null {
  if (isFresh(memory)) return memory.data;
  try {
    const stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null') as Cached | null;
    if (isFresh(stored)) {
      memory = stored;
      return stored.data;
    }
  } catch {
    // Storage can be blocked or hold bad data; the network is the fallback.
  }
  return null;
}

function normalise(category: ApiCategory): ServiceCategory {
  const services = category.subcategories?.length
    ? category.subcategories
    : (category.specializations ?? []);
  return {
    id: category.id,
    name: category.name,
    description: category.description ?? '',
    image: category.imageUrl || category.image || undefined,
    services: services.map(({ id, name }) => ({ id, name })),
  };
}

// The API has no popularity field. Oldest first puts the core trades (Electrician, Plumbing…) on top.
const request = (timeout: number) =>
  fetchCategories({ sortBy: 'createdAt', sortOrder: 'asc' }, AbortSignal.timeout(timeout));

function load(): Promise<ServiceCategory[]> {
  // One quiet second attempt covers a stalled connection before the visitor sees an error.
  inflight ??= request(8000)
    .catch(() => request(15000))
    .then((response) => {
      const data = (response ?? []).map(normalise);
      memory = { at: Date.now(), data };
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(memory));
      } catch {
        // The in-memory copy still covers this visit.
      }
      return data;
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

/** Starts the request before React renders, so the categories are ready sooner. */
export function preloadCategories() {
  if (!readCache()) load().catch(() => {});
}

/** Every category with its services, most popular first. One request is shared by the whole site. */
export function useCategories() {
  const [categories, setCategories] = useState<ServiceCategory[] | null>(readCache);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const cached = readCache();
    if (cached) {
      setCategories(cached);
      return;
    }
    let active = true;
    load().then(
      (data) => active && setCategories(data),
      () => active && setFailed(true),
    );
    return () => {
      active = false;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setFailed(false);
    setAttempt((n) => n + 1);
  }, []);

  return { categories, loading: !categories && !failed, failed: failed && !categories, retry };
}
