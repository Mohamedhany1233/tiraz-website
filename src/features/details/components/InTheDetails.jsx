import { Container, Reveal, SectionHeader } from '@/shared/ui';
import { DETAILS } from '../data/details';
import { DetailCard } from './DetailCard';

/** 07 — Close-ups of the hoodie on Cream (the approved Base-on-Cream pairing). */
export function InTheDetails() {
  return (
    <section id="details" aria-labelledby="details-title" className="scroll-mt-18 bg-cream py-20 text-noir md:py-28 lg:py-35">
      <Container>
        <SectionHeader id="details-title" title="In the details" titleAr="في التفاصيل" tone="light" />
        <Reveal className="mb-9 grid items-end gap-4 md:mb-16 md:grid-cols-2 md:gap-8">
          <p className="max-w-[15ch] font-serif text-[clamp(28px,3vw,44px)] leading-[1.12]">Look closer.</p>
          <p className="max-w-[44ch] text-base text-ash">
            The hoodie is a handful of decisions: what it says, where it says it, and how it falls. Here they are, up close.
          </p>
        </Reveal>
        <div className="grid grid-cols-2 items-start gap-x-3.5 gap-y-7 lg:grid-cols-4 lg:gap-5">
          {DETAILS.map((detail, index) => (
            <DetailCard key={detail.id} detail={detail} index={index} shifted={index % 2 === 1} delay={index * 90} />
          ))}
        </div>
      </Container>
    </section>
  );
}
