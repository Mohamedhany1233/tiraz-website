import { useSectionNav } from '@/features/catalog';
import { cn } from '@/shared/lib/cn';
import { hideScrollbar } from '@/shared/lib/styles';
import { Container, SectionHeader } from '@/shared/ui';
import { TILES } from '../data/tiles';
import { CategoryTile } from './CategoryTile';

/** 03 — Three editorial tiles. A swipeable row on phones, a grid from `md`. */
export function CategoryTiles() {
  const goTo = useSectionNav();

  return (
    <section id="categories" aria-labelledby="categories-title" className="scroll-mt-18 py-20 md:py-28 lg:py-35">
      <Container>
        <SectionHeader id="categories-title" title="Shop by category" titleAr="تسوّق حسب الفئة" />
        <div
          className={cn(
            '-mx-5 grid auto-cols-[80%] grid-flow-col snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5',
            'sm:-mx-8 sm:auto-cols-[46%] sm:scroll-px-8 sm:px-8',
            'lg:mx-0 lg:grid-flow-row lg:grid-cols-3 lg:overflow-visible lg:px-0',
            hideScrollbar,
          )}
        >
          {TILES.map((tile, index) => (
            <CategoryTile key={tile.id} tile={tile} delay={index * 90} onSelect={goTo(tile.section, tile)} />
          ))}
        </div>
      </Container>
    </section>
  );
}
