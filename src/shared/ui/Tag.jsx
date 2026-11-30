import { cn } from '@/shared/lib/cn';

/** Product label chip. `outline` is used for placeholder markers. */
export function Tag({ outline = false, className, children }) {
  return (
    <span
      className={cn(
        'inline-flex h-6.5 items-center px-2.5 text-[10px] font-semibold tracking-[0.14em] text-cream uppercase',
        outline ? 'inset-ring inset-ring-cream/50' : 'bg-noir/80',
        className,
      )}
    >
      {children}
    </span>
  );
}
