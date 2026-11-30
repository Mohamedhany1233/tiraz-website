import { useState } from 'react';
import { cn } from '@/shared/lib/cn';
import { focusRing } from '@/shared/lib/styles';

/**
 * Main image with a crossfade and a set of thumbnails.
 * `rail`: thumbnails sit in a vertical rail beside the image from `lg` up.
 */
export function ProductGallery({ images, rail = false, priority = false, className, thumbsClassName }) {
  const [active, setActive] = useState(0);

  return (
    <div className={cn('grid gap-2', rail && 'lg:grid-cols-[84px_minmax(0,1fr)] lg:gap-3', className)}>
      <div className={cn('relative aspect-4/5 overflow-hidden bg-graphite', rail && 'lg:order-2')}>
        {images.map((image, i) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={960}
            height={1200}
            loading={priority && i === 0 ? 'eager' : 'lazy'}
            aria-hidden={i !== active}
            className={cn(
              'absolute inset-0 size-full object-cover transition duration-500 ease-brand motion-reduce:transition-none',
              i === active ? 'scale-100 opacity-100' : 'scale-102 opacity-0',
            )}
          />
        ))}
      </div>
      <div
        role="group"
        aria-label="Product images"
        className={cn('grid grid-cols-4 gap-2', rail && 'lg:order-1 lg:grid-cols-1 lg:content-start', thumbsClassName)}
      >
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            aria-label={image.label}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={cn(
              'relative aspect-4/5 overflow-hidden bg-graphite transition-opacity duration-250',
              'after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-cream after:transition-transform after:duration-350',
              i === active ? 'opacity-100 after:scale-x-100' : 'opacity-50 after:scale-x-0 hover:opacity-85',
              focusRing,
            )}
          >
            <img src={image.src} alt="" width={240} height={300} loading="lazy" className="size-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
