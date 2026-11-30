import { useSectionNav } from '@/features/catalog';
import { cn } from '@/shared/lib/cn';
import { focusRing } from '@/shared/lib/styles';
import { useOverlay } from '@/shared/overlay';
import { Container, Eyebrow, Icon, Logo, NavText, Reveal } from '@/shared/ui';
import { FOOTER_COLUMNS } from '../data/footer-links';

const linkClass = cn(
  'inline-flex min-h-11 items-center text-[15px] text-cream underline decoration-transparent underline-offset-5 transition-colors hover:decoration-current',
  focusRing,
);

export function Footer() {
  const goTo = useSectionNav();
  const { open } = useOverlay();

  return (
    <footer className="border-t border-ash/85 pt-14 pb-[calc(24px+env(safe-area-inset-bottom))] md:pt-24">
      <Container>
        <Reveal className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <Eyebrow>{column.title}</Eyebrow>
              <ul className="mt-3.5 grid">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {link.label}
                      </a>
                    ) : link.section ? (
                      <a href={`#${link.section}`} onClick={goTo(link.section, link)} className={linkClass}>
                        {link.label}
                      </a>
                    ) : (
                      <button type="button" onClick={() => open('info', { infoKey: link.infoKey })} className={cn(linkClass, 'text-left')}>
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>

        <Logo size="lg" alt="Tiraz." loading="lazy" className="mt-16 w-full md:mt-32" />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-ash/85 pt-4.5 text-[12.5px] text-cream/70">
          <p>© 2026 TIRAZ</p>
          <p>Prototype: no orders or payments are processed.</p>
          <a
            href="#top"
            onClick={goTo('top')}
            className={cn('group/nav inline-flex h-11 items-center gap-2.5 text-xs font-medium tracking-[0.14em] text-cream uppercase', focusRing)}
          >
            <NavText>Back to top</NavText>
            <Icon name="arrowUp" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
