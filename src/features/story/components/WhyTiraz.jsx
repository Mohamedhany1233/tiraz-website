import seats from '@/assets/images/story-seats.jpg';
import { Container, Eyebrow, Reveal } from '@/shared/ui';

/** 05 — Why TIRAZ: the stance. One hoodie, a stadium of empty seats. */
export function WhyTiraz() {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="relative flex min-h-[820px] scroll-mt-18 items-end overflow-hidden bg-graphite lg:min-h-[clamp(720px,100svh,960px)]"
    >
      <img
        src={seats}
        alt="A white TIRAZ hoodie resting alone on a row of empty stadium seats"
        width={1600}
        height={1518}
        loading="lazy"
        className="absolute inset-0 size-full object-cover object-[50%_16%]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[72%] bg-linear-to-t from-noir/95 via-noir/70 via-45% to-transparent" />
      <Container className="relative py-16 md:py-[clamp(64px,8vw,112px)]">
        <Reveal className="grid items-end gap-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-[clamp(28px,5vw,80px)]">
          <div>
            <Eyebrow className="text-cream/80">
              Why TIRAZ ·{' '}
              <span lang="ar" dir="rtl" className="font-arabic tracking-normal">
                لماذا طِراز
              </span>
            </Eyebrow>
            <h2 id="story-title" className="mt-4.5 grid gap-1.5 leading-[0.92]">
              <span className="font-serif text-[clamp(54px,7.4vw,118px)] font-normal tracking-[-0.015em] italic">Only for</span>
              <span className="text-[clamp(28px,3.8vw,58px)] font-extrabold uppercase">the different.</span>
            </h2>
          </div>
          <div className="grid gap-7">
            <p className="max-w-[46ch] text-base leading-relaxed text-cream/85 md:text-lg">
              TIRAZ stands on one word: distinction. Clothes for people who set their own benchmark, and don’t wait for
              permission to stand out.
            </p>
            <figure className="grid gap-2.5 border-t border-cream/28 pt-5.5">
              <blockquote>
                <p className="font-serif text-[clamp(22px,2vw,30px)] leading-tight italic">
                  “Compare just with yourself. No one else is your benchmark.”
                </p>
              </blockquote>
              <figcaption>
                <Eyebrow as="span" className="text-cream/75">
                  Printed on the TIRAZ hoodie
                </Eyebrow>
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
