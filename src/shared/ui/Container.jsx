import { cn } from '@/shared/lib/cn';

/** Page-width wrapper with the site's side padding. */
export function Container({ as: Tag = 'div', className, ...props }) {
  return <Tag className={cn('mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14', className)} {...props} />;
}
