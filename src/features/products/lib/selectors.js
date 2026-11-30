import { SITE } from '@/shared/config/site';
import { CATEGORIES, PRODUCTS } from '../data/products';

/** Products the shop shows, with or without placeholder slots. */
export const CATALOG = PRODUCTS.filter((p) => SITE.showPlaceholders || !p.placeholder);

export function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id) ?? null;
}

export function getCategoryLabel(id) {
  return CATEGORIES.find((c) => c.id === id)?.label ?? 'All';
}

/** "All" plus every category that has at least one product, with counts. */
export function getFilterOptions(products = CATALOG) {
  const categories = CATEGORIES.map((c) => ({
    ...c,
    count: products.filter((p) => p.category === c.id).length,
  })).filter((c) => c.count > 0);
  return [{ id: 'all', label: 'All', count: products.length }, ...categories];
}

export function filterByCategory(products, categoryId) {
  return categoryId === 'all' ? products : products.filter((p) => p.category === categoryId);
}

export function searchProducts(query, products = CATALOG) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((p) =>
    `${p.name} ${p.type} ${getCategoryLabel(p.category)}`.toLowerCase().includes(q),
  );
}
