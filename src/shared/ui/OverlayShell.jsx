import { useRef } from 'react';
import { cn } from '@/shared/lib/cn';
import { useBodyScrollLock } from '@/shared/hooks/useBodyScrollLock';
import { useFocusTrap } from '@/shared/hooks/useFocusTrap';

const PANELS = {
  drawer: {
    base: 'absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-graphite pb-[env(safe-area-inset-bottom)] transition-transform duration-500 ease-brand',
    open: 'translate-x-0',
    closed: 'translate-x-full',
  },
  sheet: {
    base: 'absolute inset-y-0 right-0 w-full max-w-[1080px] overflow-y-auto overscroll-contain bg-noir transition-transform duration-550 ease-brand',
    open: 'translate-x-0',
    closed: 'translate-x-full',
  },
  top: {
    base: 'absolute inset-x-0 top-0 max-h-full overflow-y-auto overscroll-contain border-b border-ash/85 bg-noir transition-transform duration-500 ease-brand',
    open: 'translate-y-0',
    closed: '-translate-y-full',
  },
  full: {
    base: 'absolute inset-0 flex flex-col overflow-y-auto overscroll-contain bg-noir transition-opacity duration-400 ease-brand',
    open: 'opacity-100',
    closed: 'opacity-0',
  },
  center: {
    base: 'absolute top-1/2 left-1/2 grid w-[min(480px,calc(100%-40px))] -translate-x-1/2 gap-4 bg-graphite p-7 transition duration-350 ease-brand sm:p-8',
    open: '-translate-y-1/2 opacity-100',
    closed: '-translate-y-[46%] opacity-0',
  },
};

/**
 * Accessible overlay frame: scrim, panel animation, focus trap, Escape
 * (via OverlayProvider), body scroll lock, and `inert` while closed.
 */
export function OverlayShell({
  open,
  onClose,
  variant,
  label,
  labelledBy,
  closeLabel = 'Close',
  returnFocusTo,
  panelClassName,
  children,
}) {
  const panelRef = useRef(null);
  useFocusTrap(panelRef, open, returnFocusTo);
  useBodyScrollLock(open);
  const panel = PANELS[variant];

  return (
    <div
      inert={!open}
      className={cn(
        'fixed inset-0 z-80 transition-[visibility] duration-550',
        open ? 'visible' : 'pointer-events-none invisible',
      )}
    >
      {variant !== 'full' && (
        <button
          type="button"
          tabIndex={-1}
          aria-label={closeLabel}
          onClick={onClose}
          className={cn(
            'absolute inset-0 size-full cursor-default bg-noir/60 transition-opacity duration-450 ease-brand motion-reduce:transition-none',
            open ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        aria-labelledby={labelledBy}
        className={cn(panel.base, open ? panel.open : panel.closed, 'motion-reduce:transition-none', panelClassName)}
      >
        {children}
      </div>
    </div>
  );
}
