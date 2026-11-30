import { useMemo } from 'react';
import { CATALOG, searchProducts } from '@/features/products';

export function useProductSearch(query) {
  return useMemo(() => searchProducts(query, CATALOG), [query]);
}
