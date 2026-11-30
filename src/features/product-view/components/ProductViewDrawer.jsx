import { useCart } from '@/features/cart';
import { ColorSwatch, getProductById, ProductGallery } from '@/features/products';
import { useOverlay } from '@/shared/overlay';
import { Button, Eyebrow, IconButton, OverlayShell } from '@/shared/ui';

/** Product details panel: gallery, info, colour, add to bag. */
export function ProductViewDrawer() {
  const { type, productId, close } = useOverlay();
  const { add } = useCart();
  const product = productId ? getProductById(productId) : null;
  const open = type === 'product' && Boolean(product);

  return (
    <OverlayShell open={open} onClose={close} variant="sheet" labelledBy="product-view-title" closeLabel="Close product">
      {product && !product.placeholder && (
        <>
          <IconButton
            icon="close"
            label="Close product"
            onClick={close}
            data-autofocus
            className="absolute top-3.5 right-3.5 z-10 bg-noir/70"
          />
          <div className="grid min-h-full md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <ProductGallery key={product.id} images={product.images} thumbsClassName="px-3 pb-3" />
            <div className="flex flex-col gap-5 px-5 pt-7 pb-[calc(40px+env(safe-area-inset-bottom))] sm:px-10 md:py-14">
              <Eyebrow>{product.type}</Eyebrow>
              <h2 id="product-view-title" className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.04] font-normal tracking-[-0.01em]">
                {product.name}
              </h2>
              <div className="flex items-baseline justify-between gap-4 border-b border-ash/85 pb-4.5">
                <p className="text-sm text-cream/70">{product.subtitle}</p>
                <p className="text-base font-medium whitespace-nowrap">{product.price}</p>
              </div>
              <p className="max-w-[52ch] text-[15.5px] leading-relaxed text-cream/75">{product.description}</p>
              <div className="flex items-center gap-3 text-[13px]">
                <Eyebrow as="span" className="min-w-16">
                  Colour
                </Eyebrow>
                {product.colors.map((color) => (
                  <ColorSwatch key={color.name} color={color} selected />
                ))}
                <span>{product.colors[0].name}</span>
              </div>
              <div className="flex items-center gap-3 text-[13px]">
                <Eyebrow as="span" className="min-w-16">
                  Size
                </Eyebrow>
                <span className="text-cream/75">{product.sizes}</span>
              </div>
              <Button variant="cream" icon="plus" onClick={() => add(product.id)} className="self-start max-sm:w-full">
                Add to bag
              </Button>
              <p className="text-[12.5px] text-cream/70">Fabric, care and fit notes: [add from product sheet]</p>
            </div>
          </div>
        </>
      )}
    </OverlayShell>
  );
}
