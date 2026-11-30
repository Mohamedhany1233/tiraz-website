import { useCallback, useEffect, useMemo, useState } from 'react';
import { getProductById } from '@/features/products';
import { CartContext } from './cart-context';

const TOAST_MS = 3200;

/**
 * Front-end bag kept in memory. No orders or payments are processed —
 * connect a store (e.g. Shopify) to make checkout real.
 */
export function CartProvider({ children }) {
  const [lines, setLines] = useState([]);
  const [toast, setToast] = useState({ visible: false, name: '', key: 0 });
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const add = useCallback((productId) => {
    const product = getProductById(productId);
    if (!product || product.placeholder) return;
    setLines((current) => {
      const existing = current.find((line) => line.id === productId);
      if (existing) {
        return current.map((line) => (line.id === productId ? { ...line, qty: line.qty + 1 } : line));
      }
      return [...current, { id: productId, qty: 1 }];
    });
    setToast((t) => ({ visible: true, name: product.name, key: t.key + 1 }));
    setCheckoutNotice(false);
  }, []);

  const setQty = useCallback((productId, qty) => {
    setLines((current) =>
      qty <= 0
        ? current.filter((line) => line.id !== productId)
        : current.map((line) => (line.id === productId ? { ...line, qty } : line)),
    );
    setCheckoutNotice(false);
  }, []);

  const remove = useCallback((productId) => setQty(productId, 0), [setQty]);
  const hideToast = useCallback(() => setToast((t) => ({ ...t, visible: false })), []);
  const checkout = useCallback(() => setCheckoutNotice(true), []);

  useEffect(() => {
    if (!toast.visible) return undefined;
    const timer = window.setTimeout(hideToast, TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [toast.visible, toast.key, hideToast]);

  const value = useMemo(() => {
    const items = lines
      .map((line) => ({ ...line, product: getProductById(line.id) }))
      .filter((item) => item.product);
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    return { items, count, add, setQty, remove, toast, hideToast, checkoutNotice, checkout };
  }, [lines, add, setQty, remove, toast, hideToast, checkoutNotice, checkout]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
