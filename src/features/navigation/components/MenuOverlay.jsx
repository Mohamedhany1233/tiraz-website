import { useCart } from '@/features/cart';
import { useSectionNav } from '@/features/catalog';
import { cn } from '@/shared/lib/cn';
import { focusRing } from '@/shared/lib/styles';
import { useOverlay } from '@/shared/overlay';
import { Container, Eyebrow, Icon, Logo, NavText, OverlayShell } from '@/shared/ui';
import { HELP_LINKS, MENU_LINKS } from '../data/menu';

/** Full-screen menu: large serif links, help links, the tagline. */
export function MenuOverlay() {
  const { type, open, close } = useOverlay();
  const { count } = useCart();
  const goTo = useSectionNav();
  const isOpen = type === 'menu';

  return (
    <OverlayShell open={isOpen} onClose={close} variant="full" label="Menu">
      <Container className="flex h-18 shrink-0 items-center justify-between border-b border-ash/85">
        <button
          type="button"
          onClick={close}
          data-autofocus
          className={cn('group/nav -ml-2.5 inline-flex h-11 items-center gap-2.5 px-2.5 text-xs font-medium tracking-[0.14em] uppercase', focusRing)}
        >
          <Icon name="close" strokeWidth={1.5} />
          <NavText>Close</NavText>
        </button>
        <Logo className="w-23" />
        <button
          type="button"
          onClick={() => open('cart')}
          className={cn('group/nav -mr-2.5 inline-flex h-11 items-center px-2.5 text-xs font-medium tracking-[0.14em] uppercase', focusRing)}
        >
          <NavText>Bag ({count})</NavText>
        </button>
      </Container>

      <Container className="grid flex-1 content-start gap-10 py-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:content-center md:gap-12 md:py-12">
        <nav aria-label="Menu">
          <ul className="grid">
            {MENU_LINKS.map((link, index) => (
              <li key={link.label}>
                <a
                  href={`#${link.section}`}
                  onClick={goTo(link.section, link)}
                  style={{ transitionDelay: isOpen ? `${80 + index * 50}ms` : '0ms' }}
                  className={cn(
                    'flex items-baseline gap-5 py-1 font-serif text-[clamp(36px,5.4vw,76px)] leading-[1.1] transition duration-500 ease-brand hover:text-cream/65 motion-reduce:transition-none',
                    isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4.5 opacity-0',
                    focusRing,
                  )}
                >
                  <span className="font-sans text-[11px] tracking-[0.16em] text-cream/70">{String(index + 1).padStart(2, '0')}</span>
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid content-end gap-7">
          <div className="grid justify-items-start">
            <Eyebrow className="mb-2">Help</Eyebrow>
            {HELP_LINKS.map((link) => (
              <button
                key={link.infoKey}
                type="button"
                onClick={() => open('info', { infoKey: link.infoKey })}
                className={cn('inline-flex min-h-11 items-center text-[15px] hover:underline hover:underline-offset-4', focusRing)}
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="grid gap-1.5">
            <p lang="ar" dir="rtl" className="text-left font-arabic text-[22px] leading-snug font-semibold">
              إنت محاولتش أصلاً.
            </p>
            <p className="font-serif text-cream/70">You never even tried.</p>
          </div>
        </div>
      </Container>
    </OverlayShell>
  );
}
