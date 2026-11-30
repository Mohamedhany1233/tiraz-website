import { cn } from '@/shared/lib/cn';
import { focusRing } from '@/shared/lib/styles';
import { Icon } from './Icon';

/** Round 44px icon-only button. `label` is required for screen readers. */
export function IconButton({ icon, label, className, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        'inline-grid size-11 shrink-0 place-items-center rounded-full text-cream transition-colors duration-200 hover:bg-cream/12',
        focusRing,
        className,
      )}
      {...props}
    >
      <Icon name={icon} />
    </button>
  );
}
