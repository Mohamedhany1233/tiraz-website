import { cn } from '@/shared/lib/cn';

/** Small uppercase label used above headings. */
export function Eyebrow({ as: Tag = 'p', tone = 'dark', className, ...props }) {
  return (
    <Tag
      className={cn(
        'text-[11px] leading-snug font-medium tracking-[0.16em] uppercase',
        tone === 'dark' ? 'text-cream/70' : 'text-ash',
        className,
      )}
      {...props}
    />
  );
}
