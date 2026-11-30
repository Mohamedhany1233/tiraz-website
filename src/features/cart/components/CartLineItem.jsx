import { focusRing } from '@/shared/lib/styles';
import { cn } from '@/shared/lib/cn';
import { QuantityStepper } from './QuantityStepper';

export function CartLineItem({ item, onQtyChange, onRemove }) {
  const { product, qty } = item;
  const color = product.colors?.[0]?.name ?? '[Colour]';

  return (
    <li className="grid grid-cols-[84px_minmax(0,1fr)] gap-4 border-b border-ash/85 py-4.5">
      <div className="aspect-4/5 overflow-hidden bg-noir">
        <img src={product.images[0].src} alt="" width={168} height={210} className="size-full object-cover" />
      </div>
      <div className="min-w-0">
        <div className="flex justify-between gap-2.5">
          <p className="text-sm font-medium">{product.name}</p>
          <p className="text-sm whitespace-nowrap">{product.price}</p>
        </div>
        <p className="mt-0.5 text-[13px] text-cream/70">
          {product.type} · {color}
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
          <QuantityStepper value={qty} onChange={onQtyChange} itemName={product.name} />
          <button
            type="button"
            onClick={onRemove}
            className={cn('h-11 text-[12.5px] text-cream/70 underline underline-offset-4 hover:text-cream', focusRing)}
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
