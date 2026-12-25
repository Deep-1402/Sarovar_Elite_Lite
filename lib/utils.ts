import siteConfig from '@/data/site.json';
import type { CuisineCategory, DishItem, SiteConfig } from '@/types';

const typedSite = siteConfig as SiteConfig;

/**
 * Format Indian Rupee price safely. Returns null when amount is omitted or invalid
 * so optional prices never render "₹NaN" or trailing units.
 */
export function formatPrice(amount?: number | null): string | null {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) {
    return null;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Extract up to 2 uppercase initials for avatar placeholders. */
export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

/** Format an ISO 8601 date string safely for review cards. */
export function formatReviewDate(iso?: string | null): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
  });
}

/** Normalize route pathname (strips trailing slash except root). */
export function normalizePath(path: string | null | undefined): string {
  if (!path) return '/';
  return path.replace(/\/+$/, '') || '/';
}

/**
 * Determine whether WhatsApp enquiry UI should appear for a given item/section.
 * Respects global `site.json -> features.enableWhatsAppEnquiry` and optional per-item boolean override.
 */
export function isWhatsAppEnquiryEnabled(override?: boolean | null): boolean {
  const globalFlag = Boolean(typedSite.features?.enableWhatsAppEnquiry);
  if (!globalFlag) return false;
  if (typeof override === 'boolean') return override;
  return true;
}

/** Flatten all dishes inside a CuisineCategory (handles direct items and/or subcategories). */
export function getCategoryDishes(category: CuisineCategory): DishItem[] {
  const direct = Array.isArray(category.items) ? category.items : [];
  const sub = Array.isArray(category.subcategories)
    ? category.subcategories.flatMap((s) => s.items ?? [])
    : [];
  return [...direct, ...sub];
}

/** Count total dishes across a single CuisineCategory. */
export function countCategoryDishes(category: CuisineCategory): number {
  return getCategoryDishes(category).length;
}

/** Group items safely by a computed string key. */
export function groupBy<T, K extends string>(
  items: T[],
  keyFn: (item: T) => K,
): Record<K, T[]> {
  return items.reduce(
    (acc, item) => {
      const key = keyFn(item);
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    },
    {} as Record<K, T[]>,
  );
}

const PORTRAIT_ASSET_PATTERNS = [
  'dining-hall-interiors',
  'dining-mocktail-counter',
  'dining-wok-flame',
  'lobby-atrium-lounge',
  'lobby-entrance-planters',
  'lobby-reception-chandelier',
  'washroom-marble-portrait',
];

/** Identifies portrait 2:3 / 3:4 / 9:16 assets so card sliders avoid awkward cropping. */
export function isPortraitAsset(src: string): boolean {
  return PORTRAIT_ASSET_PATTERNS.some((key) => src.includes(key));
}
