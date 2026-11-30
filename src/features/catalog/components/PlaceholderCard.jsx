import { Tag } from '@/shared/ui';

/** Clearly-marked slot for a product that hasn't been added yet. */
export function PlaceholderCard({ product, className, style }) {
  return (
    <article className={className} style={style}>
      <div className="relative grid aspect-4/5 place-items-center bg-graphite">
        <div className="grid justify-items-center gap-2.5 p-4 text-center">
          <span className="font-serif text-[clamp(22px,2.2vw,32px)] text-cream/60">{product.type}</span>
          <span className="text-[11px] font-medium tracking-[0.16em] text-cream/70 uppercase">Photo to come</span>
        </div>
        <div className="absolute top-2.5 left-2.5">
          <Tag outline>Placeholder</Tag>
        </div>
      </div>
      <div className="grid gap-1.5 pt-3.5 text-cream/70">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
          <h3 className="text-sm leading-snug font-medium">{product.name}</h3>
          <p className="text-sm whitespace-nowrap">{product.price}</p>
        </div>
        <div className="flex flex-col gap-0.5 text-[13px] sm:flex-row sm:justify-between sm:gap-3">
          <p>{product.type}</p>
          <p>[Colours]</p>
        </div>
      </div>
    </article>
  );
}
