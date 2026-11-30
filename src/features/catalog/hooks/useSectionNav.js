import { useCallback } from 'react';
import { scrollToSection } from '@/shared/lib/scroll';
import { useOverlay } from '@/shared/overlay';
import { useCatalog } from '../context/useCatalog';

/**
 * Returns `goTo(sectionId, { category })`, which builds a click handler that
 * closes any open overlay, optionally sets the shop category, then scrolls.
 *
 *   <a href="#explore" onClick={goTo('explore', { category: 'hoodies' })}>
 */
export function useSectionNav() {
  const { isAnyOpen, close } = useOverlay();
  const { setCategory } = useCatalog();

  return useCallback(
    (sectionId, { category } = {}) =>
      (event) => {
        event?.preventDefault?.();
        if (isAnyOpen) close();
        if (category) setCategory(category);
        window.setTimeout(() => scrollToSection(sectionId), isAnyOpen ? 80 : 0);
      },
    [isAnyOpen, close, setCategory],
  );
}
