import { cn } from '@/shared/lib/cn';
import { Reveal } from '@/shared/ui';

export function DetailCard({ detail, index, shifted, delay }) {
  return (
    <Reveal as="article" delay={delay} className={cn('group/detail', shifted && 'mt-9 md:mt-12 lg:mt-18')}>
      <div className="aspect-4/5 overflow-hidden bg-noir/6">
        <img
          src={detail.image}
          alt={detail.alt}
          width={540}
          height={675}
          loading="lazy"
          className="size-full object-cover transition-transform duration-1000 ease-brand group-hover/detail:scale-103 motion-reduce:transition-none"
        />
      </div>
      <p className="mt-4.5 text-[11px] font-semibold tracking-[0.16em] text-ash">{String(index + 1).padStart(2, '0')}</p>
      <h3 className="mt-1.5 font-serif text-xl leading-tight font-normal md:text-2xl">{detail.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ash md:text-[14.5px]">{detail.text}</p>
    </Reveal>
  );
}
