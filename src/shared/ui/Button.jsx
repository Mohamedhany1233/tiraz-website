import { cn } from '@/shared/lib/cn';
import { focusRing, focusRingOnLight } from '@/shared/lib/styles';
import { Icon } from './Icon';

const VARIANTS = {
  signal: cn('bg-signal text-noir hover:bg-cream', focusRing),
  cream: cn('bg-cream text-noir hover:bg-noir hover:text-cream hover:inset-ring hover:inset-ring-cream', focusRing),
  outline: cn('text-cream inset-ring inset-ring-cream/55 hover:bg-cream hover:text-noir hover:inset-ring-cream', focusRing),
  dark: cn('bg-noir text-cream hover:bg-ash', focusRingOnLight),
};

/**
 * The site's button. Renders an <a> when `href` is given, otherwise a
 * <button type="button">. `icon` adds a trailing icon that nudges on hover.
 */
export function Button({ href, variant = 'signal', icon, block = false, className, children, ...props }) {
  const classes = cn(
    'group/btn inline-flex h-13 items-center justify-center gap-3 px-6.5 text-xs leading-none font-semibold tracking-[0.16em] whitespace-nowrap uppercase transition-colors duration-300 ease-brand',
    VARIANTS[variant],
    block && 'w-full',
    className,
  );
  const content = (
    <>
      {children}
      {icon && (
        <Icon
          name={icon}
          className="size-4.5 transition-transform duration-300 ease-brand group-hover/btn:translate-x-1 motion-reduce:transition-none"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
