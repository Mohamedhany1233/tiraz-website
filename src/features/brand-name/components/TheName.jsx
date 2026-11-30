import { Container, Eyebrow, Reveal, SectionHeader } from '@/shared/ui';
import { TaglineLockup } from './TaglineLockup';

/** 08 — What طِراز means, and where the word comes from. */
export function TheName() {
  return (
    <section id="name" aria-labelledby="name-title" className="scroll-mt-18 py-20 md:py-28 lg:py-35">
      <Container>
        <SectionHeader id="name-title" title="The name" titleAr="معنى الاسم" />
        <Reveal className="grid items-center gap-8 lg:grid-cols-2 lg:gap-[clamp(28px,5vw,80px)]">
          <p lang="ar" dir="rtl" className="text-center font-arabic text-[clamp(120px,19vw,300px)] leading-[1.05] font-bold">
            طِراز
          </p>
          <div className="grid max-w-[52ch] gap-4.5">
            <p className="flex items-baseline gap-3">
              <span className="font-serif text-3xl italic">tiraz</span>
              <Eyebrow as="span">noun</Eyebrow>
            </p>
            <p className="text-base leading-[1.7] text-cream/75">
              In Arabic,{' '}
              <span lang="ar" dir="rtl" className="font-arabic font-semibold text-cream">
                طِراز
              </span>{' '}
              means style, model, or class.{' '}
              <span lang="ar" dir="rtl" className="font-arabic font-semibold text-cream">
                من طراز فريد
              </span>{' '}
              is “one of a kind.”
            </p>
            <p className="text-base leading-[1.7] text-cream/75">
              The word comes from the Persian for embroidery. In the early Islamic world it named the bands of inscription
              worked into cloth, and in Fatimid Egypt, robes carrying them marked rank and honour.
            </p>
            <p className="font-serif text-[clamp(22px,2vw,28px)] leading-snug">
              Clothing that carries words, worn as a mark of distinction.
            </p>
          </div>
        </Reveal>
        <TaglineLockup />
      </Container>
    </section>
  );
}
