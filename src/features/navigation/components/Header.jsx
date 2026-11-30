import { CartButton } from '@/features/cart';
import { useSectionNav } from '@/features/catalog';
import { SITE } from '@/shared/config/site';
import { useScrolledPast } from '@/shared/hooks/useScrolledPast';
import { cn } from '@/shared/lib/cn';
import { focusRing } from '@/shared/lib/styles';
import { useOverlay } from '@/shared/overlay';
import { Container, Icon, Logo, NavText } from '@/shared/ui';
import { HEADER_LINKS } from '../data/menu';

const navItem = cn(
  'group/nav inline-flex h-11 items-center gap-2.5 px-2.5 text-xs font-medium tracking-[0.14em] text-cream uppercase lg:px-3',
  focusRing,
);

/**
 * 01 — Header. Transparent over the hero with the wordmark hidden; past
 * ~80px it turns solid Warm Noir and the wordmark fades and rises in.
 */
export function Header() {
  const solid = useScrolledPast(SITE.headerSolidAfterPx);
  const { type, open } = useOverlay();
  const goTo = useSectionNav();

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 h-18 border-b transition-colors duration-400 ease-brand',
        'before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-35 before:bg-linear-to-b before:from-noir/60 before:to-transparent before:transition-opacity before:duration-400',
        solid ? 'border-ash/75 bg-noir/97 before:opacity-0' : 'border-transparent bg-transparent before:opacity-100',
      )}
    >
      <Container className="relative grid h-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={type === 'menu'}
            onClick={() => open('menu')}
            className={cn(navItem, '-ml-2.5 lg:-ml-3')}
          >
            <Icon name="menu" strokeWidth={1.5} />
            <NavText className="hidden lg:inline">Menu</NavText>
          </button>
          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {HEADER_LINKS.map((link) => (
              <a key={link.label} href={`#${link.section}`} onClick={goTo(link.section, link)} className={navItem}>
                <NavText>{link.label}</NavText>
              </a>
            ))}
          </nav>
        </div>

        <a
          href="#top"
          onClick={goTo('top')}
          aria-label="TIRAZ, back to top"
          tabIndex={solid ? undefined : -1}
          className={cn(
            'flex h-11 w-23 items-center transition duration-400 ease-brand motion-reduce:transition-none lg:w-27',
            solid ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0',
            focusRing,
          )}
        >
          <Logo alt="" className="w-full" />
        </a>

        <div className="-mr-2.5 flex items-center justify-end gap-0.5 lg:-mr-3">
          <button type="button" aria-label="Search" onClick={() => open('search')} className={navItem}>
            <Icon name="search" strokeWidth={1.5} />
            <NavText className="hidden lg:inline">Search</NavText>
          </button>
          <CartButton />
        </div>
      </Container>
    </header>
  );
}
