import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion';

const OUT_MS = 170;
const ENTER_MS = 50;
const UNLOCK_MS = 900;

/**
 * Sequences a category change: old cards fade out, the list swaps, new cards
 * fade in with a stagger. The grid's height is held during the swap and
 * released smoothly so content below doesn't jump.
 *
 * phase: 'out' → 'enter' → 'in'
 */
export function useFilterTransition(category) {
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState(category);
  const [phase, setPhase] = useState('in');
  const [lockHeight, setLockHeight] = useState(0);
  const gridRef = useRef(null);
  const shownRef = useRef(category);

  useEffect(() => {
    if (category === shownRef.current) return undefined;

    if (reduced) {
      shownRef.current = category;
      setShown(category);
      setPhase('in');
      return undefined;
    }

    setLockHeight(gridRef.current?.offsetHeight ?? 0);
    setPhase('out');
    const timers = [
      window.setTimeout(() => {
        shownRef.current = category;
        setShown(category);
        setPhase('enter');
      }, OUT_MS),
      window.setTimeout(() => setPhase('in'), OUT_MS + ENTER_MS),
      window.setTimeout(() => setLockHeight(0), UNLOCK_MS),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [category, reduced]);

  return { shown, phase, gridRef, lockHeight };
}
