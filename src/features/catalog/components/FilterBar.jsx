import { cn } from '@/shared/lib/cn';
import { focusRing, hideScrollbar } from '@/shared/lib/styles';

/** Sticky category filter. Scrolls sideways on small screens. */
export function FilterBar({ options, active, onChange, summary }) {
  return (
    <div className="sticky top-18 z-10 -mx-5 mb-7 flex items-center justify-between gap-4 border-b border-ash/85 bg-noir px-5 py-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
      <div role="group" aria-label="Filter by category" className={cn('-ml-3.5 flex min-w-0 snap-x overflow-x-auto', hideScrollbar)}>
        {options.map((option) => {
          const isActive = option.id === active;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(option.id)}
              className={cn(
                'relative h-11 shrink-0 snap-start px-3.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-250',
                'after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:origin-left after:bg-signal after:transition-transform after:duration-350 after:ease-brand',
                isActive ? 'text-cream after:scale-x-100' : 'text-cream/70 after:scale-x-0 hover:text-cream',
                focusRing,
              )}
            >
              {option.label}
              <sup className="ml-0.5 text-[9.5px] tracking-normal">{option.count}</sup>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="hidden shrink-0 text-[13px] text-cream/70 sm:block">
        {summary}
      </p>
    </div>
  );
}
