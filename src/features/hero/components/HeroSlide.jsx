import { cn } from '@/shared/lib/cn';
import { Container } from '@/shared/ui';

/**
 * One full-bleed campaign slide. On phones the photo sits above the copy
 * (copy on solid Warm Noir); from `md` up the copy overlays the photo.
 */
export function HeroSlide({ active, label, image, alt, priority = false, imageClassName, shadeClassName, children }) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={label}
      className={cn(
        'absolute inset-0 bg-noir transition-[opacity,visibility] duration-1000 ease-cine motion-reduce:transition-none md:bg-transparent',
        active ? 'visible opacity-100' : 'invisible opacity-0',
      )}
    >
      <img
        src={image}
        alt={alt}
        width={1792}
        height={2400}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={cn(
          'absolute inset-x-0 top-0 h-[calc(100%-300px)] w-full object-cover transition-transform duration-[1900ms] ease-brand motion-reduce:transition-none md:h-full',
          active ? 'scale-100' : 'scale-106',
          imageClassName,
        )}
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-[300px] h-36 bg-linear-to-t from-noir to-transparent md:hidden" />
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 bottom-0 hidden h-[68%] bg-linear-to-t from-noir/90 via-noir/60 via-40% to-transparent md:block',
          shadeClassName,
        )}
      />
      <div className="absolute inset-x-0 bottom-0 pb-21 md:pb-27">
        <Container className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">{children}</Container>
      </div>
    </div>
  );
}
