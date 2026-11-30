import { useCart } from '@/features/cart';
import { cn } from '@/shared/lib/cn';
import { focusRing } from '@/shared/lib/styles';
import { useOverlay } from '@/shared/overlay';
import { Icon, Tag } from '@/shared/ui';

/**
 * Product card: hover swaps to the second image (crossfade), Quick add
 * slides in on hover for mouse users and is always shown on touch screens.
 */
export function ProductCard({ product, className, style }) {
  const { add } = useCart();
  const { open } = useOverlay();
  const [first, second = first] = product.images;
  const openProduct = () => open('product', { productId: product.id });
  const colors = product.colors ?? [];

  return (
    <article className={className} style={style}>
      <div className="group/media relative aspect-4/5 overflow-hidden bg-graphite">
        <button
          type="button"
          onClick={openProduct}
          aria-label={`View ${product.name}`}
          className={cn(focusRing, 'absolute inset-0 block size-full focus-visible:-outline-offset-2')}
        >
          <img
            src={first.src}
            alt={first.alt}
            width={960}
            height={1200}
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-brand group-hover/media:scale-102 motion-reduce:transition-none"
          />
          <img
            src={second.src}
            alt=""
            width={960}
            height={1200}
            loading="lazy"
            className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-400 ease-brand group-focus-within/media:opacity-100 group-hover/media:opacity-100"
          />
        </button>

        <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
          {product.labels?.map((label) => (
            <Tag key={label}>{label}</Tag>
          ))}
        </div>

        <button
          type="button"
          onClick={() => add(product.id)}
          aria-label={`Quick add ${product.name} to bag`}
          className={cn(
            'absolute right-2.5 bottom-2.5 z-10 inline-flex h-11 items-center justify-center gap-2 bg-cream px-4 text-[11px] font-semibold tracking-[0.14em] text-noir uppercase transition duration-300 ease-brand hover:bg-noir hover:text-cream',
            'pointer-fine:translate-y-2.5 pointer-fine:opacity-0 pointer-fine:group-focus-within/media:translate-y-0 pointer-fine:group-focus-within/media:opacity-100 pointer-fine:group-hover/media:translate-y-0 pointer-fine:group-hover/media:opacity-100',
            'pointer-coarse:w-11 pointer-coarse:rounded-full pointer-coarse:px-0',
            focusRing,
          )}
        >
          <Icon name="plus" className="size-4" strokeWidth={1.7} />
          <span className="pointer-coarse:hidden">Quick add</span>
        </button>
      </div>

      <div className="grid gap-1.5 pt-3.5">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
          <h3 className="text-sm leading-snug font-medium">
            <button
              type="button"
              onClick={openProduct}
              className={cn('inline-flex min-h-6 items-center text-left underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current', focusRing)}
            >
              {product.name}
            </button>
          </h3>
          <p className="text-sm whitespace-nowrap">{product.price}</p>
        </div>
        <div className="flex flex-col gap-0.5 text-[13px] text-cream/70 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <p>{product.type}</p>
          {colors.length > 0 && (
            <div className="flex items-center gap-1.5">
              {colors.map((color) => (
                <span
                  key={color.name}
                  style={{ backgroundColor: color.hex }}
                  className="size-3 rounded-full ring-1 ring-cream/40"
                />
              ))}
              <span>{colors.length === 1 ? colors[0].name : `${colors.length} colours`}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
