import { cn } from '@/shared/lib/cn';

/** Nav label with an underline that draws in on hover / keyboard focus. */
export function NavText({ className, children }) {
  return (
    <span
      className={cn(
        'relative after:absolute after:inset-x-0 after:-bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-brand group-hover/nav:after:scale-x-100 group-focus-visible/nav:after:scale-x-100',
        className,
      )}
    >
      {children}
    </span>
  );
}
