import { useMemo, useState } from 'react';
import { CatalogContext } from './catalog-context';

/** Holds the active category so tiles, menu, search and footer can set it. */
export function CatalogProvider({ children }) {
  const [category, setCategory] = useState('all');
  const value = useMemo(() => ({ category, setCategory }), [category]);
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}
