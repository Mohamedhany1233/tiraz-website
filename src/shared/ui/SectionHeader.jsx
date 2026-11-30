import { cn } from '@/shared/lib/cn';
import { Reveal } from './Reveal';

/**
 * The TIRAZ section heading: English serif title on the left, Arabic title
 * on the right, hairline beneath — the layout of the brand presentation.
 */
export function SectionHeader({ id, title, titleAr, tone = 'dark', className }) {
  return (
    <Reveal
      as="header"
      className={cn(
        'mb-7 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 border-b pb-5 sm:items-end md:mb-12',
        tone === 'dark' ? 'border-ash/85' : 'border-ash/40',
        className,
      )}
    >
      <h2 id={id} className="font-serif text-[34px] leading-none font-normal tracking-[-0.012em] sm:text-[clamp(36px,4.6vw,64px)]">
        {title}
      </h2>
      <p lang="ar" dir="rtl" className="ml-auto font-arabic text-[19px] leading-[1.3] font-bold whitespace-nowrap sm:text-[clamp(22px,2.6vw,38px)]">
        {titleAr}
      </p>
    </Reveal>
  );
}
