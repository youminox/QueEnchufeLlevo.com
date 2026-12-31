"use client";

import { AMAZON_TAG_ES, type AmazonStoreRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonStoreRegion;
  partnerTag?: string;
}

export interface AmazonBundleResponse {
  ok: boolean;
  live: boolean;
  country: AmazonStoreRegion;
  partner_tag: string;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
  reason?: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const CLIENT_TTL_MS = 15 * 60 * 1000;
const ASIN_RE = /^[A-Z0-9]{10}$/;

const itemCache = new Map<string, CacheEntry<AmazonLiveItem | null>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();
const inflightRequests = new Map<string, Promise<AmazonBundleResponse>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const entry = map.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return entry.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + CLIENT_TTL_MS });
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

async function postBundleChunk(payload: {
  country: "ES";
  partner_tag: string;
  asins: string[];
  search_queries: string[];
  variation_asin?: string;
}): Promise<AmazonBundleResponse> {
  const dedupeKey = JSON.stringify(payload);
  const existing = inflightRequests.get(dedupeKey);
  if (existing) return existing;

  const promise = (async (): Promise<AmazonBundleResponse> => {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: payload.country,
          partner_tag: payload.partner_tag,
          asins: payload.asins,
          search_queries: payload.search_queries,
          ...(payload.variation_asin ? { variation_asin: payload.variation_asin } : {}),
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!res.ok) {
        return {
          ok: false,
          live: false,
          country: "ES",
          partner_tag: payload.partner_tag,
          items: {},
          searches: {},
          dimensions: [],
          variations: [],
          reason: `http_${res.status}`,
        };
      }

      const data = (await res.json()) as Partial<AmazonBundleResponse>;
      return {
        ok: Boolean(data?.ok),
        live: Boolean(data?.live),
        country: "ES",
        partner_tag: data?.partner_tag || payload.partner_tag,
        items: data?.items && typeof data.items === "object" ? data.items : {},
        searches: data?.searches && typeof data.searches === "object" ? data.searches : {},
        dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data?.variations) ? data.variations : [],
        reason: data?.reason,
      };
    } catch {
      return {
        ok: false,
        live: false,
        country: "ES",
        partner_tag: payload.partner_tag,
        items: {},
        searches: {},
        dimensions: [],
        variations: [],
        reason: "network_error",
      };
    } finally {
      inflightRequests.delete(dedupeKey);
    }
  })();

  inflightRequests.set(dedupeKey, promise);
  return promise;
}

/**
 * Deduplicated, in-memory cached client for Amazon Creators API (ES only).
 * Strictly returns live: false with empty payload when country !== "ES".
 */
export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResponse> {
  const country: AmazonStoreRegion = req.country === "US" ? "US" : "ES";
  const partnerTag = req.partnerTag || AMAZON_TAG_ES;

  if (country !== "ES") {
    return {
      ok: true,
      live: false,
      country,
      partner_tag: partnerTag,
      items: {},
      searches: {},
      dimensions: [],
      variations: [],
    };
  }

  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set(
      (req.searchQueries || [])
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  );
  const cleanVarAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : "";

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonLiveVariation[] = [];

  const missingAsins: string[] = [];
  for (const a of cleanAsins) {
    const hit = getCached(itemCache, `ES:${partnerTag}:${a}`);
    if (hit !== undefined) {
      if (hit) items[a] = hit;
    } else {
      missingAsins.push(a);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const hit = getCached(searchCache, `ES:${partnerTag}:${q.toLowerCase()}`);
    if (hit !== undefined) {
      searches[q] = hit;
    } else {
      missingQueries.push(q);
    }
  }

  let needVariations = false;
  if (cleanVarAsin) {
    const hit = getCached(variationCache, `ES:${partnerTag}:${cleanVarAsin}`);
    if (hit !== undefined) {
      dimensions = hit.dimensions;
      variations = hit.variations;
    } else {
      needVariations = true;
    }
  }

  if (missingAsins.length > 0 || missingQueries.length > 0 || needVariations) {
    const asinChunks = missingAsins.length > 0 ? chunkArray(missingAsins, 10) : [[]];
    const queryChunks = missingQueries.length > 0 ? chunkArray(missingQueries, 6) : [[]];
    const totalCalls = Math.max(asinChunks.length, queryChunks.length, 1);

    const promises: Promise<AmazonBundleResponse>[] = [];
    for (let i = 0; i < totalCalls; i++) {
      promises.push(
        postBundleChunk({
          country: "ES",
          partner_tag: partnerTag,
          asins: asinChunks[i] || [],
          search_queries: queryChunks[i] || [],
          variation_asin: i === 0 && needVariations ? cleanVarAsin : undefined,
        })
      );
    }

    const responses = await Promise.all(promises);

    for (let i = 0; i < responses.length; i++) {
      const resp = responses[i];
      const reqAsins = asinChunks[i] || [];
      const reqQueries = queryChunks[i] || [];

      for (const a of reqAsins) {
        const found = resp.items[a] || null;
        if (resp.ok) setCached(itemCache, `ES:${partnerTag}:${a}`, found);
        if (found) items[a] = found;
      }

      for (const q of reqQueries) {
        const foundList = Array.isArray(resp.searches[q]) ? resp.searches[q] : [];
        if (resp.ok) setCached(searchCache, `ES:${partnerTag}:${q.toLowerCase()}`, foundList);
        searches[q] = foundList;
        for (const it of foundList) {
          if (it?.asin) {
            setCached(itemCache, `ES:${partnerTag}:${it.asin}`, it);
          }
        }
      }

      if (i === 0 && needVariations) {
        dimensions = resp.dimensions;
        variations = resp.variations;
        if (resp.ok) {
          setCached(variationCache, `ES:${partnerTag}:${cleanVarAsin}`, {
            dimensions: resp.dimensions,
            variations: resp.variations,
          });
        }
      }
    }
  }

  const hasAnyLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((list) => list.length > 0) ||
    variations.length > 0;

  return {
    ok: true,
    live: hasAnyLive,
    country: "ES",
    partner_tag: partnerTag,
    items,
    searches,
    dimensions,
    variations,
  };
}

export async function fetchAmazonVariations(
  asin: string,
  country: AmazonStoreRegion = "ES"
): Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }> {
  if (country !== "ES") return { dimensions: [], variations: [] };
  const clean = String(asin || "").trim().toUpperCase();
  if (!ASIN_RE.test(clean)) return { dimensions: [], variations: [] };
  const res = await fetchAmazonBundle({ country: "ES", variationAsin: clean });
  return { dimensions: res.dimensions, variations: res.variations };
}

export async function fetchAmazonSearch(
  query: string,
  country: AmazonStoreRegion = "ES"
): Promise<AmazonLiveItem[]> {
  if (country !== "ES") return [];
  const clean = String(query || "").trim();
  if (!clean) return [];
  const res = await fetchAmazonBundle({ country: "ES", searchQueries: [clean] });
  return res.searches[clean] || [];
}

export function formatAmazonFetchedAt(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  } catch {
    return null;
  }
}
