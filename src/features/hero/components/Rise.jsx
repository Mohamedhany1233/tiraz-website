import { cn } from '@/shared/lib/cn';

/** Hero text that lifts into place when its slide becomes active. */
export function Rise({ as: Tag = 'div', shown, delay = 0, className, children, ...props }) {
  return (
    <Tag
      style={{ transitionDelay: shown ? `${delay}ms` : '0ms' }}
      className={cn(
        'transition ease-brand motion-reduce:transition-none',
        shown ? 'translate-y-0 opacity-100 duration-800' : 'translate-y-4.5 opacity-0 duration-350',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
