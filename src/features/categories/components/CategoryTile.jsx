import { cn } from '@/shared/lib/cn';
import { focusRing } from '@/shared/lib/styles';
import { Icon, Reveal } from '@/shared/ui';

export function CategoryTile({ tile, delay, onSelect }) {
  return (
    <Reveal delay={delay} className="snap-start">
      <a
        href={`#${tile.section}`}
        onClick={onSelect}
        className={cn('group/tile relative block aspect-4/5 overflow-hidden bg-graphite text-cream', focusRing)}
      >
        <img
          src={tile.image}
          alt=""
          width={1000}
          height={1250}
          loading="lazy"
          className="absolute inset-0 size-full object-cover brightness-88 transition duration-1000 ease-brand group-hover/tile:scale-104 group-hover/tile:brightness-74 group-focus-visible/tile:scale-104 group-focus-visible/tile:brightness-74 motion-reduce:transition-none"
        />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[58%] bg-linear-to-t from-noir/85 to-transparent" />
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-[clamp(18px,2vw,28px)]">
          <span className="min-w-0">
            <span className="block text-[11px] font-medium tracking-[0.16em] text-cream/80 uppercase">{tile.eyebrow}</span>
            <span className="mt-2 block font-serif text-[clamp(28px,3vw,46px)] leading-none text-balance">{tile.title}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-2 pb-1 text-[11px] font-semibold tracking-[0.16em] whitespace-nowrap uppercase">
            {tile.cta}
            <Icon name="arrowRight" className="size-4 transition-transform duration-400 ease-brand group-hover/tile:translate-x-1.5 motion-reduce:transition-none" />
          </span>
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-cream transition-transform duration-700 ease-brand group-hover/tile:scale-x-100 group-focus-visible/tile:scale-x-100"
        />
      </a>
    </Reveal>
  );
}
