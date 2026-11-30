import { cn } from '@/shared/lib/cn';
import { useInView } from '@/shared/hooks/useInView';

/**
 * Fades and lifts its content into place the first time it enters the
 * viewport. Respects prefers-reduced-motion (content is simply shown).
 */
export function Reveal({ as: Tag = 'div', delay = 0, className, style, children, ...props }) {
  const [ref, inView] = useInView({ once: true, rootMargin: '0px 0px -8% 0px' });
  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms`, ...style } : style}
      className={cn(
        'transition duration-650 ease-brand motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none',
        inView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
