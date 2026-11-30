import { useCallback, useEffect, useMemo, useState } from 'react';
import { OverlayContext } from './overlay-context';

/**
 * One overlay at a time. The payload (productId, infoKey) is kept after
 * closing so the closing animation still shows the right content.
 */
export function OverlayProvider({ children }) {
  const [state, setState] = useState({ type: null, productId: null, infoKey: null });

  const open = useCallback((type, payload = {}) => {
    setState((current) => ({ ...current, ...payload, type }));
  }, []);

  const close = useCallback(() => {
    setState((current) => (current.type ? { ...current, type: null } : current));
  }, []);

  useEffect(() => {
    if (!state.type) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [state.type, close]);

  const value = useMemo(
    () => ({ ...state, isAnyOpen: state.type !== null, open, close }),
    [state, open, close],
  );

  return <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>;
}
