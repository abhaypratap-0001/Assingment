import { ProductApiError, type Product, type ProductPage, type ProductQuery } from "./types";

const API_URL = "https://dummyjson.com/products";
const MAX_RETRIES = 2;
const MAX_RETRY_DELAY_MS = 5_000;

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function finiteNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function normalizeProduct(value: unknown): Product | null {
  const item = asRecord(value);
  const id = finiteNumber(item?.id);
  if (id === null) return null;

  return {
    id,
    title: typeof item?.title === "string" && item.title.trim() ? item.title : "Untitled product",
    price: finiteNumber(item?.price) ?? 0,
    rating: finiteNumber(item?.rating),
    stock: finiteNumber(item?.stock),
    thumbnail: typeof item?.thumbnail === "string" && item.thumbnail.trim() ? item.thumbnail : null,
  };
}

function parseRetryAfter(value: string | null): number | null {
  if (!value) return null;
  const seconds = Number(value);
  const delay = Number.isFinite(seconds)
    ? seconds * 1_000
    : Date.parse(value) - Date.now();
  return Number.isFinite(delay) ? Math.max(0, Math.min(delay, MAX_RETRY_DELAY_MS)) : null;
}

function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new DOMException("Request cancelled", "AbortError"));
    const cleanup = () => signal?.removeEventListener("abort", onAbort);
    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      cleanup();
      reject(new DOMException("Request cancelled", "AbortError"));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

function buildUrl({ page, limit, category = "", search = "" }: ProductQuery): string {
  const safeLimit = Number.isFinite(limit) ? Math.min(100, Math.max(1, Math.floor(limit))) : 10;
  const safePage = Number.isFinite(page)
    ? Math.min(Math.floor(Number.MAX_SAFE_INTEGER / safeLimit), Math.max(0, Math.floor(page)))
    : 0;
  const skip = safePage * safeLimit;
  const normalizedSearch = search.trim();
  const endpoint = normalizedSearch
    ? `${API_URL}/search`
    : category.trim()
      ? `${API_URL}/category/${encodeURIComponent(category.trim())}`
      : API_URL;
  const params = new URLSearchParams({ limit: String(safeLimit), skip: String(skip) });
  if (normalizedSearch) params.set("q", normalizedSearch);
  return `${endpoint}?${params.toString()}`;
}

export async function getProducts(query: ProductQuery, signal?: AbortSignal): Promise<ProductPage> {
  let attempt = 0;

  while (true) {
    let response: Response;
    try {
      response = await fetch(buildUrl(query), { signal, cache: "no-store" });
    } catch (error) {
      if (signal?.aborted || (error instanceof Error && error.name === "AbortError")) throw error;
      throw new ProductApiError("Could not connect to the product service. Check your connection and try again.");
    }

    if (response.status === 429 && attempt < MAX_RETRIES) {
      const delay = parseRetryAfter(response.headers.get("Retry-After")) ?? 500 * 2 ** attempt;
      attempt += 1;
      await wait(delay, signal);
      continue;
    }
    if (!response.ok) {
      const retryAfterMs = parseRetryAfter(response.headers.get("Retry-After")) ?? undefined;
      throw new ProductApiError(
        response.status === 429
          ? "The product service is receiving too many requests. Please try again shortly."
          : `The product service returned an error (${response.status}). Please try again.`,
        response.status,
        retryAfterMs,
      );
    }

    let payload: unknown;
    try {
      payload = await response.json();
    } catch {
      if (signal?.aborted) throw new DOMException("Request cancelled", "AbortError");
      throw new ProductApiError("The product service returned an unreadable response.");
    }

    const data = asRecord(payload);
    if (!data) throw new ProductApiError("The product service returned invalid data.");
    const products = Array.isArray(data.products)
      ? data.products.map(normalizeProduct).filter((product): product is Product => product !== null)
      : [];
    return {
      products,
      total: Math.max(0, finiteNumber(data.total) ?? products.length),
      skip: Math.max(0, finiteNumber(data.skip) ?? 0),
      limit: Math.max(0, finiteNumber(data.limit) ?? products.length),
    };
  }
}
