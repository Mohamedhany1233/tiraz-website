import logoLarge from '@/assets/brand/logo-cream.png';
import logoSmall from '@/assets/brand/logo-cream-sm.png';
import { cn } from '@/shared/lib/cn';

/** The original TIRAZ wordmark (cream), cut from the logo presentation. */
export function Logo({ size = 'sm', alt = 'Tiraz.', className, ...props }) {
  const large = size === 'lg';
  return (
    <img
      src={large ? logoLarge : logoSmall}
      width={large ? 1600 : 480}
      height={large ? 588 : 177}
      alt={alt}
      className={cn('h-auto', className)}
      {...props}
    />
  );
}
