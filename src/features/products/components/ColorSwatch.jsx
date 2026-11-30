import { cn } from '@/shared/lib/cn';
import { focusRing } from '@/shared/lib/styles';

/** 44px colour selector with a ring when selected. */
export function ColorSwatch({ color, selected = false, onSelect }) {
  return (
    <button
      type="button"
      aria-label={`${color.name}${selected ? ', selected' : ''}`}
      aria-pressed={selected}
      onClick={onSelect}
      className={cn('group/sw grid size-11 place-items-center rounded-full', focusRing)}
    >
      <span
        style={{ backgroundColor: color.hex }}
        className={cn(
          'size-5.5 rounded-full transition duration-250 ease-brand group-hover/sw:scale-110',
          selected ? 'ring-1 ring-cream ring-offset-2 ring-offset-noir' : 'ring-1 ring-cream/45',
        )}
      />
    </button>
  );
}
