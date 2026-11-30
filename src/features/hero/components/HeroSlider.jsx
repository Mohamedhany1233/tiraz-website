import { useEffect, useState } from 'react';
import heroTagline from '@/assets/images/hero-a.jpg';
import heroCampaign from '@/assets/images/hero-c.jpg';
import { useSectionNav } from '@/features/catalog';
import { SITE } from '@/shared/config/site';
import { useInView } from '@/shared/hooks/useInView';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion';
import { useOverlay } from '@/shared/overlay';
import { Button, Logo } from '@/shared/ui';
import { useAutoplay } from '../hooks/useAutoplay';
import { HeroSlide } from './HeroSlide';
import { Rise } from './Rise';
import { SliderControls } from './SliderControls';

const SLIDE_COUNT = 2;

/**
 * 02 — Campaign slider. Autoplays (pauses on hover, focus, when off-screen,
 * when an overlay is open, or by the pause button) and never autoplays for
 * users who prefer reduced motion.
 */
export function HeroSlider() {
  const reduced = usePrefersReducedMotion();
  const { isAnyOpen } = useOverlay();
  const goTo = useSectionNav();
  const [sectionRef, inView] = useInView({ once: false, threshold: 0.2 });
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const autoplay = SITE.heroAutoplay && !reduced;
  const running = autoplay && mounted && inView && !paused && !hovered && !focusWithin && !isAnyOpen;
  const { index, goToSlide, next, prev } = useAutoplay({
    count: SLIDE_COUNT,
    duration: SITE.heroAutoplayMs,
    running,
  });
  const explore = goTo('explore', { category: 'all' });
  const shown = (i) => mounted && index === i;

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="TIRAZ campaign"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocusWithin(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
      }}
      className="relative h-[clamp(620px,100svh,1000px)] overflow-hidden bg-noir md:bg-graphite"
    >
      <HeroSlide
        active={index === 0}
        label="1 of 2"
        image={heroTagline}
        alt="Model lying on stone paving, arms spread, wearing the TIRAZ hoodie"
        priority
        imageClassName="object-[62%_56%] md:object-[50%_76%] md:portrait:object-[72%_50%]"
      >
        <div className="grid min-w-0 gap-2.5 md:gap-3.5">
          <Rise as="p" shown={shown(0)} delay={250} className="font-serif text-lg leading-tight md:text-[clamp(20px,2vw,28px)]">
            You never even tried.
          </Rise>
          <Rise shown={shown(0)} delay={350}>
            <Logo size="lg" alt="Tiraz." className="w-59 md:w-[clamp(250px,44vw,700px)]" />
          </Rise>
        </div>
        <div className="grid max-w-95 justify-items-start gap-4 md:justify-items-end md:gap-5">
          <Rise as="p" shown={shown(0)} delay={500} lang="ar" dir="rtl" className="font-arabic text-xl leading-[1.4] font-semibold md:text-[clamp(20px,2vw,28px)]">
            إنت محاولتش أصلاً.
          </Rise>
          <Rise shown={shown(0)} delay={620}>
            <Button href="#explore" icon="arrowRight" onClick={explore}>
              Explore collection
            </Button>
          </Rise>
        </div>
      </HeroSlide>

      <HeroSlide
        active={index === 1}
        label="2 of 2"
        image={heroCampaign}
        alt="Two models in white TIRAZ hoodies, one facing the camera, one turned to show the back print"
        imageClassName="object-[45%_18%] md:object-[50%_10%] md:portrait:object-[44%_50%]"
        shadeClassName="md:h-[74%] md:from-noir/95 md:via-noir/72"
      >
        <div className="grid min-w-0 gap-3">
          <h2 className="grid gap-2 md:gap-3">
            <Rise as="span" shown={shown(1)} delay={250} className="font-serif text-[56px] leading-[1.04] tracking-[-0.015em] italic md:text-[clamp(58px,8.4vw,132px)]">
              Only for
            </Rise>
            <Rise as="span" shown={shown(1)} delay={350} className="text-[30px] leading-[0.92] font-extrabold uppercase md:text-[clamp(30px,4.4vw,68px)]">
              The different
            </Rise>
          </h2>
          <Rise as="p" shown={shown(1)} delay={500} className="max-w-[40ch] text-sm text-cream/75 md:text-[15px]">
            Compare just with yourself. No one else is your benchmark.
          </Rise>
        </div>
        <div className="grid justify-items-start md:justify-items-end">
          <Rise shown={shown(1)} delay={620}>
            <Button href="#explore" icon="arrowRight" onClick={explore}>
              Explore collection
            </Button>
          </Rise>
        </div>
      </HeroSlide>

      <SliderControls
        count={SLIDE_COUNT}
        index={index}
        onSelect={goToSlide}
        onPrev={prev}
        onNext={next}
        autoplay={autoplay}
        running={running}
        paused={paused}
        onTogglePause={() => setPaused((p) => !p)}
        duration={SITE.heroAutoplayMs}
      />
    </section>
  );
}
