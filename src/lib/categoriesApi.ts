export type ApiSubcategory = {
  id: string;
  name: string;
  description?: string;
  image?: string;
  imageUrl?: string;
  icon?: string;
  categoryId: string;
  categoryName?: string;
};

export type ApiCategory = {
  id: string;
  name: string;
  icon?: string;
  image?: string;
  imageUrl?: string;
  description?: string;
  specializations?: ApiSubcategory[];
  subcategories?: ApiSubcategory[];
};

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};

// On a developer machine requests stay same-origin and go through the Vite proxy (see vite.config.ts).
const isLocal =
  import.meta.env.DEV || ['localhost', '127.0.0.1'].includes(window.location.hostname);

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ||
  (isLocal ? 'http://localhost:9090/api/v1' : 'https://api.karigarhai.com');

async function requestJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!res.ok) {
    throw new Error(`API error ${res.status}`);
  }
  const json = (await res.json()) as ApiResponse<T>;
  if (!json.success) {
    throw new Error(json.message || 'Request failed');
  }
  return json.data;
}

export function fetchCategories(
  params?: {
    q?: string;
    hasSubcategories?: boolean;
    sortBy?: 'name' | 'createdAt';
    sortOrder?: 'asc' | 'desc';
    page?: number;
    limit?: number;
  },
  signal?: AbortSignal,
): Promise<ApiCategory[]> {
  const sp = new URLSearchParams();
  if (params?.q) sp.set('q', params.q);
  if (params?.hasSubcategories !== undefined) {
    sp.set('hasSubcategories', String(params.hasSubcategories));
  }
  if (params?.sortBy) sp.set('sortBy', params.sortBy);
  if (params?.sortOrder) sp.set('sortOrder', params.sortOrder);
  if (params?.page) sp.set('page', String(params.page));
  if (params?.limit) sp.set('limit', String(params.limit));
  const qs = sp.toString();
  return requestJson<ApiCategory[]>(`/api/v1/categories${qs ? `?${qs}` : ''}`, signal);
}

export function searchCategories(q: string, signal?: AbortSignal): Promise<ApiCategory[]> {
  const sp = new URLSearchParams({ q });
  return requestJson<ApiCategory[]>(`/api/v1/categories/search?${sp.toString()}`, signal);
}

export function fetchCategoryById(id: string, signal?: AbortSignal): Promise<ApiCategory> {
  return requestJson<ApiCategory>(`/api/v1/categories/${encodeURIComponent(id)}`, signal);
}

export function fetchSubcategories(
  params?: {
    categoryId?: string;
    category?: string;
    q?: string;
    sortOrder?: 'asc' | 'desc';
    page?: number;
    limit?: number;
  },
  signal?: AbortSignal,
): Promise<ApiSubcategory[]> {
  const sp = new URLSearchParams();
  if (params?.categoryId) sp.set('categoryId', params.categoryId);
  if (params?.category) sp.set('category', params.category);
  if (params?.q) sp.set('q', params.q);
  if (params?.sortOrder) sp.set('sortOrder', params.sortOrder);
  if (params?.page) sp.set('page', String(params.page));
  if (params?.limit) sp.set('limit', String(params.limit));
  const qs = sp.toString();
  return requestJson<ApiSubcategory[]>(`/api/v1/categories/subcategories${qs ? `?${qs}` : ''}`, signal);
}

export function fetchCategorySubcategories(
  categoryId: string,
  params?: { q?: string; sortOrder?: 'asc' | 'desc' },
  signal?: AbortSignal,
): Promise<ApiSubcategory[]> {
  const sp = new URLSearchParams();
  if (params?.q) sp.set('q', params.q);
  if (params?.sortOrder) sp.set('sortOrder', params.sortOrder);
  const qs = sp.toString();
  return requestJson<ApiSubcategory[]>(
    `/api/v1/categories/${encodeURIComponent(categoryId)}/subcategories${qs ? `?${qs}` : ''}`,
    signal,
  );
}
