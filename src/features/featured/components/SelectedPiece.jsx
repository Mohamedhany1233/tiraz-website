import { useCart } from '@/features/cart';
import { ColorSwatch, FEATURED_PRODUCT_ID, getProductById, ProductGallery } from '@/features/products';
import { useOverlay } from '@/shared/overlay';
import { Button, Container, Eyebrow, Reveal, SectionHeader, Tag } from '@/shared/ui';

/**
 * 04 — One featured product with its full gallery. Titled "Selected piece"
 * because there is no sales data to call anything a best seller.
 */
export function SelectedPiece() {
  const product = getProductById(FEATURED_PRODUCT_ID);
  const { add } = useCart();
  const { open } = useOverlay();
  if (!product) return null;

  return (
    <section id="selected" aria-labelledby="selected-title" className="scroll-mt-18 pb-20 md:pb-28 lg:pb-35">
      <Container>
        <SectionHeader id="selected-title" title="Selected piece" titleAr="قطعة مختارة" />
        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[clamp(28px,5vw,80px)]">
          <Reveal>
            <ProductGallery images={product.images} rail />
          </Reveal>
          <Reveal delay={120} className="grid gap-5 md:sticky md:top-28 md:pt-2">
            <Eyebrow>01 — {product.type}</Eyebrow>
            <h3 className="font-serif text-[clamp(32px,3.6vw,54px)] leading-[1.04] font-normal tracking-[-0.01em]">{product.name}</h3>
            <div className="flex items-baseline justify-between gap-4 border-b border-ash/85 pb-4.5">
              <p className="text-sm text-cream/70">{product.subtitle}</p>
              <p className="text-base font-medium whitespace-nowrap">{product.price}</p>
            </div>
            <p className="max-w-[52ch] text-[15.5px] leading-relaxed text-cream/75">{product.description}</p>
            <div className="flex flex-wrap gap-2">
              {product.labels.map((label) => (
                <Tag key={label} outline>
                  {label}
                </Tag>
              ))}
            </div>
            <div className="flex items-center gap-3 text-[13px]">
              <Eyebrow as="span" className="min-w-16">
                Colour
              </Eyebrow>
              {product.colors.map((color) => (
                <ColorSwatch key={color.name} color={color} selected />
              ))}
              <span>{product.colors[0].name}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button variant="cream" icon="plus" onClick={() => add(product.id)} className="max-sm:flex-1">
                Add to bag
              </Button>
              <Button variant="outline" onClick={() => open('product', { productId: product.id })} className="max-sm:flex-1">
                View details
              </Button>
            </div>
            <p className="text-[12.5px] text-cream/70">Sizes: {product.sizes} · Fabric: [add composition]</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
