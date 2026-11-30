import { scrollToSection } from '@/shared/lib/scroll';
import { useOverlay } from '@/shared/overlay';
import { Button, IconButton, OverlayShell } from '@/shared/ui';
import { useCart } from '../context/useCart';
import { CartLineItem } from './CartLineItem';

export function CartDrawer() {
  const { type, close } = useOverlay();
  const { items, count, setQty, remove, checkoutNotice, checkout } = useCart();
  const open = type === 'cart';

  const exploreCollection = (event) => {
    event.preventDefault();
    close();
    window.setTimeout(() => scrollToSection('explore'), 80);
  };

  return (
    <OverlayShell
      open={open}
      onClose={close}
      variant="drawer"
      labelledBy="cart-title"
      closeLabel="Close bag"
      returnFocusTo="header [data-cart-button]"
    >
      <div className="flex h-18 shrink-0 items-center justify-between border-b border-ash/85 pr-3 pl-6">
        <h2 id="cart-title" className="font-serif text-[28px] font-normal">
          Bag <span className="font-sans text-sm text-cream/70">({count})</span>
        </h2>
        <IconButton icon="close" label="Close bag" onClick={close} data-autofocus />
      </div>

      {count === 0 ? (
        <div className="grid flex-1 content-center justify-items-start gap-4.5 p-6">
          <p className="font-serif text-[26px]">Your bag is empty.</p>
          <p className="text-[13px] text-cream/70">Pieces you add will appear here.</p>
          <Button href="#explore" icon="arrowRight" onClick={exploreCollection}>
            Explore collection
          </Button>
        </div>
      ) : (
        <>
          <ul className="flex-1 overflow-y-auto overscroll-contain px-6 py-1">
            {items.map((item) => (
              <CartLineItem
                key={item.id}
                item={item}
                onQtyChange={(qty) => setQty(item.id, qty)}
                onRemove={() => remove(item.id)}
              />
            ))}
          </ul>
          <div className="grid shrink-0 gap-3.5 border-t border-ash/85 px-6 pt-5 pb-6">
            <div className="flex justify-between gap-3 text-sm">
              <span>Subtotal</span>
              <span>[Subtotal]</span>
            </div>
            <p className="text-[12.5px] leading-normal text-cream/70">
              Prices are placeholders until real product data is added.
            </p>
            <Button variant="cream" block onClick={checkout}>
              Checkout
            </Button>
            {checkoutNotice && (
              <p role="status" className="p-3.5 text-[13px] leading-normal inset-ring inset-ring-cream/35">
                This prototype doesn’t place orders or take payments. Connect a store to enable checkout.
              </p>
            )}
          </div>
        </>
      )}
    </OverlayShell>
  );
}
