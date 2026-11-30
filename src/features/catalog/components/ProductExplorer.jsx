import { CATALOG, filterByCategory, getFilterOptions } from '@/features/products';
import { cn } from '@/shared/lib/cn';
import { useInView } from '@/shared/hooks/useInView';
import { Container, SectionHeader } from '@/shared/ui';
import { useCatalog } from '../context/useCatalog';
import { useFilterTransition } from '../hooks/useFilterTransition';
import { FilterBar } from './FilterBar';
import { PlaceholderCard } from './PlaceholderCard';
import { ProductCard } from './ProductCard';

const STAGGER_MS = 80;

const PHASE_CLASSES = {
  in: 'translate-y-0 opacity-100 transition duration-500 ease-brand',
  out: 'translate-y-2 opacity-0 transition duration-150 ease-brand',
  enter: 'translate-y-4.5 opacity-0 transition-none',
};

function summarize(products) {
  const placeholders = products.filter((p) => p.placeholder).length;
  const pieces = `${products.length} ${products.length === 1 ? 'piece' : 'pieces'}`;
  return placeholders ? `${pieces} · ${placeholders} placeholder${placeholders === 1 ? '' : 's'}` : pieces;
}

/** 06 — Product explorer with working category filters. */
export function ProductExplorer() {
  const { category, setCategory } = useCatalog();
  const options = getFilterOptions();
  const active = options.some((o) => o.id === category) ? category : 'all';
  const { shown, phase, gridRef, lockHeight } = useFilterTransition(active);
  const [revealRef, inView] = useInView({ once: true, rootMargin: '0px 0px -8% 0px' });
  const products = filterByCategory(CATALOG, shown);
  const gridPhase = inView ? phase : 'enter';

  const setGridNode = (node) => {
    gridRef.current = node;
    revealRef.current = node;
  };

  return (
    <section id="explore" aria-labelledby="explore-title" className="scroll-mt-18 py-20 md:py-28 lg:py-35">
      <Container>
        <SectionHeader id="explore-title" title="Explore" titleAr="استكشف" />
        <FilterBar options={options} active={active} onChange={setCategory} summary={summarize(products)} />
        <div
          ref={setGridNode}
          style={{ minHeight: lockHeight }}
          className="grid grid-cols-2 gap-x-2.5 gap-y-8 transition-[min-height] duration-500 ease-brand md:grid-cols-3 md:gap-x-4 md:gap-y-11"
        >
          {products.map((product, index) => {
            const className = cn(
              PHASE_CLASSES[gridPhase],
              'motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none',
            );
            const style = gridPhase === 'in' ? { transitionDelay: `${index * STAGGER_MS}ms` } : undefined;
            return product.placeholder ? (
              <PlaceholderCard key={product.id} product={product} className={className} style={style} />
            ) : (
              <ProductCard key={product.id} product={product} className={className} style={style} />
            );
          })}
        </div>
      </Container>
    </section>
  );
}
