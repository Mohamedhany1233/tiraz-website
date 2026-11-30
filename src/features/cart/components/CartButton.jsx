import { cn } from '@/shared/lib/cn';
import { focusRing } from '@/shared/lib/styles';
import { useOverlay } from '@/shared/overlay';
import { Icon, NavText } from '@/shared/ui';
import { useCart } from '../context/useCart';

/** Header bag button with a count badge that pulses on every add. */
export function CartButton({ showLabel = true }) {
  const { count, toast } = useCart();
  const { open } = useOverlay();

  return (
    <button
      type="button"
      aria-label={`Bag, ${count} ${count === 1 ? 'item' : 'items'}`}
      onClick={() => open('cart')}
      data-cart-button
      className={cn(
        'group/nav relative inline-flex h-11 items-center gap-2.5 px-2.5 text-xs font-medium tracking-[0.14em] uppercase lg:px-3',
        focusRing,
      )}
    >
      <Icon name="bag" strokeWidth={1.5} />
      {showLabel && <NavText className="hidden lg:inline">Bag</NavText>}
      {count > 0 && (
        <span
          key={toast.key}
          aria-hidden="true"
          className="absolute top-1.5 left-5 grid h-4 min-w-4 animate-bump place-items-center rounded-full bg-signal px-1 text-[10px] leading-none font-bold tracking-normal text-noir motion-reduce:animate-none lg:left-5.5"
        >
          {count}
        </span>
      )}
    </button>
  );
}

