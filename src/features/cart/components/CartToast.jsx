import { cn } from '@/shared/lib/cn';
import { focusRingOnLight } from '@/shared/lib/styles';
import { useOverlay } from '@/shared/overlay';
import { useCart } from '../context/useCart';

/** Confirmation after adding to the bag, with a shortcut to open it. */
export function CartToast() {
  const { toast, hideToast } = useCart();
  const { open } = useOverlay();

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'fixed bottom-[calc(16px+env(safe-area-inset-bottom))] left-1/2 z-90 flex w-max max-w-[calc(100%-32px)] -translate-x-1/2 items-center gap-4 bg-cream py-2.5 pr-2.5 pl-5 text-[13.5px] text-noir transition duration-350 ease-brand motion-reduce:transition-none',
        toast.visible ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-4 opacity-0',
      )}
    >
      <span className="min-w-0 truncate">Added to bag: {toast.name}</span>
      <button
        type="button"
        onClick={() => {
          hideToast();
          open('cart');
        }}
        className={cn(
          'h-11 shrink-0 px-3.5 text-[11px] font-semibold tracking-[0.14em] whitespace-nowrap uppercase inset-ring inset-ring-noir transition-colors hover:bg-noir hover:text-cream',
          focusRingOnLight,
        )}
      >
        View bag
      </button>
    </div>
  );
}
