import { useState } from 'react';
import { useSectionNav } from '@/features/catalog';
import { getFilterOptions } from '@/features/products';
import { cn } from '@/shared/lib/cn';
import { focusRing } from '@/shared/lib/styles';
import { useOverlay } from '@/shared/overlay';
import { Container, Eyebrow, Icon, OverlayShell } from '@/shared/ui';
import { useProductSearch } from '../hooks/useProductSearch';

/** Search panel: live results from the catalogue, category shortcuts. */
export function SearchOverlay() {
  const { type, open, close } = useOverlay();
  const goTo = useSectionNav();
  const [query, setQuery] = useState('');
  const results = useProductSearch(query);
  const hasQuery = query.trim().length > 0;
  const isOpen = type === 'search';

  return (
    <OverlayShell open={isOpen} onClose={close} variant="top" label="Search" closeLabel="Close search">
      <Container>
        <form
          role="search"
          onSubmit={(event) => event.preventDefault()}
          className="flex h-20 items-center gap-3 border-b border-ash/85 transition-colors focus-within:border-cream sm:h-22"
        >
          <Icon name="search" className="size-6" strokeWidth={1.5} />
          <label htmlFor="site-search" className="sr-only">
            Search TIRAZ
          </label>
          <input
            id="site-search"
            type="search"
            autoComplete="off"
            enterKeyHint="search"
            placeholder="Search TIRAZ"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            data-autofocus
            className="h-14 min-w-0 flex-1 bg-transparent font-serif text-[clamp(24px,3vw,38px)] text-cream placeholder:text-cream/55 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            type="button"
            onClick={close}
            className={cn('h-11 px-2 text-xs font-medium tracking-[0.14em] uppercase', focusRing)}
          >
            Close
          </button>
        </form>

        <div className="grid gap-3 pt-6.5 pb-11">
          {hasQuery ? (
            <>
              <Eyebrow aria-live="polite">
                {results.length
                  ? `${results.length} ${results.length === 1 ? 'result' : 'results'}`
                  : `Nothing matches “${query.trim()}”. Try “hoodie”.`}
              </Eyebrow>
              <ul className="grid gap-0.5">
                {results.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={
                        product.placeholder
                          ? goTo('explore', { category: product.category })
                          : () => open('product', { productId: product.id })
                      }
                      className={cn(
                        'grid w-full grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-4 p-2 text-left transition-colors hover:bg-graphite',
                        focusRing,
                      )}
                    >
                      <span className="block aspect-4/5 overflow-hidden bg-graphite">
                        {!product.placeholder && (
                          <img src={product.images[0].src} alt="" width={112} height={140} className="size-full object-cover" />
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[15px] font-medium">{product.name}</span>
                        <span className="block text-[13px] text-cream/70">
                          {product.type}
                          {product.placeholder && ' · placeholder'}
                        </span>
                      </span>
                      <span className="text-sm whitespace-nowrap">{product.price}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <Eyebrow>Browse</Eyebrow>
              <div className="flex flex-wrap gap-2">
                {getFilterOptions().map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={goTo('explore', { category: option.id })}
                    className={cn(
                      'h-11 px-4.5 text-xs font-medium tracking-[0.14em] uppercase inset-ring inset-ring-ash/85 transition hover:inset-ring-cream',
                      focusRing,
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </Container>
    </OverlayShell>
  );
}
