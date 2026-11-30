import { useSectionNav } from '@/features/catalog';
import { Button, Reveal } from '@/shared/ui';

/** The brand line in Arabic and English, with the page's one primary action. */
export function TaglineLockup() {
  const goTo = useSectionNav();
  return (
    <Reveal className="mt-20 grid justify-items-center gap-4 border-t border-ash/85 pt-14 text-center md:mt-28 md:pt-24 lg:mt-35">
      <span aria-hidden="true" className="block h-0.75 w-14 bg-signal" />
      <p lang="ar" dir="rtl" className="mt-3.5 font-arabic text-[clamp(34px,4.6vw,64px)] leading-[1.35] font-semibold">
        إنت محاولتش أصلاً.
      </p>
      <p className="mb-4.5 font-serif text-[clamp(20px,2vw,28px)] text-cream/70">You never even tried.</p>
      <Button href="#explore" icon="arrowRight" onClick={goTo('explore', { category: 'all' })}>
        Explore collection
      </Button>
    </Reveal>
  );
}
