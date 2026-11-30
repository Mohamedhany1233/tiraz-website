import { useEffect } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * While `active`, moves focus into `ref` (to `[data-autofocus]` if present),
 * keeps Tab inside it, and gives focus back to the opener when it closes.
 * If the opener can't take focus any more (e.g. a toast that has hidden),
 * focus goes to `fallbackSelector` instead.
 */
export function useFocusTrap(ref, active, fallbackSelector) {
  useEffect(() => {
    const root = ref.current;
    if (!active || !root) return undefined;
    const opener = document.activeElement;

    const timer = window.setTimeout(() => {
      const target = root.querySelector('[data-autofocus]') ?? root.querySelector(FOCUSABLE);
      target?.focus({ preventScroll: true });
    }, 60);

    const onKeyDown = (event) => {
      if (event.key !== 'Tab') return;
      const items = Array.from(root.querySelectorAll(FOCUSABLE)).filter(
        (el) => el.getClientRects().length > 0,
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (!root.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
      if (opener instanceof HTMLElement && document.contains(opener)) {
        opener.focus({ preventScroll: true });
      }
      if (fallbackSelector && document.activeElement !== opener) {
        document.querySelector(fallbackSelector)?.focus({ preventScroll: true });
      }
    };
  }, [ref, active, fallbackSelector]);
}
