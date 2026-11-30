import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Slide index that advances every `duration` ms while `running`.
 * Pausing keeps the time already spent, so the progress bar and the
 * timer stay in step when it resumes.
 */
export function useAutoplay({ count, duration, running }) {
  const [index, setIndex] = useState(0);
  const remaining = useRef(duration);
  const startedAt = useRef(0);

  useEffect(() => {
    remaining.current = duration;
  }, [index, duration]);

  useEffect(() => {
    if (!running) return undefined;
    startedAt.current = Date.now();
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(250, remaining.current - (Date.now() - startedAt.current));
    };
  }, [running, index, count]);

  const goToSlide = useCallback((i) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  return { index, goToSlide, next, prev };
}
