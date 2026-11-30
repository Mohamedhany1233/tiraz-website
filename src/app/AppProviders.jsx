import { CartProvider } from '@/features/cart';
import { CatalogProvider } from '@/features/catalog';
import { OverlayProvider } from '@/shared/overlay';

export function AppProviders({ children }) {
  return (
    <OverlayProvider>
      <CatalogProvider>
        <CartProvider>{children}</CartProvider>
      </CatalogProvider>
    </OverlayProvider>
  );
}
