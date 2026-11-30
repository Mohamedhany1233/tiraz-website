import { cn } from '@/shared/lib/cn';
import { focusRing } from '@/shared/lib/styles';
import { Container, IconButton } from '@/shared/ui';

/** Numbered progress indicators, pause/play and previous/next. */
export function SliderControls({ count, index, onSelect, onPrev, onNext, autoplay, running, paused, onTogglePause, duration }) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-10 pb-4.5">
      <Container>
        <div className="flex items-center justify-between gap-4 border-t border-cream/22 pt-2.5">
          <div className="flex gap-3 sm:gap-4.5">
            {Array.from({ length: count }, (_, i) => {
              const isActive = i === index;
              return (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show slide ${i + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => onSelect(i)}
                  className={cn(
                    'flex h-11 items-center gap-2.5 text-[11px] tracking-[0.16em] transition-colors duration-250 sm:gap-3',
                    isActive ? 'text-cream' : 'text-cream/70 hover:text-cream',
                    focusRing,
                  )}
                >
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <span className="relative h-px w-7 overflow-hidden bg-cream/30 sm:w-[clamp(44px,7vw,96px)]">
                    {isActive && (
                      <span
                        key={index}
                        style={autoplay ? { animationDuration: `${duration}ms`, animationPlayState: running ? 'running' : 'paused' } : undefined}
                        className={cn('absolute inset-0 origin-left bg-cream', autoplay && 'animate-progress motion-reduce:animate-none')}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="-mr-2.5 flex gap-0.5">
            {autoplay && (
              <IconButton icon={paused ? 'play' : 'pause'} label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={onTogglePause} />
            )}
            <IconButton icon="arrowLeft" label="Previous slide" onClick={onPrev} />
            <IconButton icon="arrowRight" label="Next slide" onClick={onNext} />
          </div>
        </div>
      </Container>
    </div>
  );
}
