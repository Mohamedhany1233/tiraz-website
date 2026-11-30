import { cn } from '@/shared/lib/cn';
import { focusRing } from '@/shared/lib/styles';
import { Icon } from '@/shared/ui';

const stepClass = cn('grid size-11 place-items-center transition-colors duration-200 hover:bg-cream/10', focusRing);

export function QuantityStepper({ value, onChange, itemName }) {
  return (
    <div className="inline-flex items-center inset-ring inset-ring-ash/85">
      <button type="button" aria-label={`Decrease quantity of ${itemName}`} onClick={() => onChange(value - 1)} className={stepClass}>
        <Icon name="minus" className="size-4" />
      </button>
      <span aria-live="polite" aria-label={`Quantity ${value}`} className="min-w-7 text-center text-sm tabular-nums">
        {value}
      </span>
      <button type="button" aria-label={`Increase quantity of ${itemName}`} onClick={() => onChange(value + 1)} className={stepClass}>
        <Icon name="plus" className="size-4" />
      </button>
    </div>
  );
}
