import { TheName } from '@/features/brand-name';
import { CartDrawer, CartToast } from '@/features/cart';
import { ProductExplorer } from '@/features/catalog';
import { CategoryTiles } from '@/features/categories';
import { InTheDetails } from '@/features/details';
import { SelectedPiece } from '@/features/featured';
import { Footer } from '@/features/footer';
import { HeroSlider } from '@/features/hero';
import { InfoDialog } from '@/features/info';
import { Header, MenuOverlay } from '@/features/navigation';
import { ProductViewDrawer } from '@/features/product-view';
import { SearchOverlay } from '@/features/search';
import { WhyTiraz } from '@/features/story';
import { AppProviders } from './AppProviders';

export default function App() {
  return (
    <AppProviders>
      <div id="top" className="overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:bg-cream focus:px-4 focus:py-3 focus:text-sm focus:text-noir"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">
          <h1 className="sr-only">TIRAZ — Only for the different</h1>
          <HeroSlider />
          <CategoryTiles />
          <SelectedPiece />
          <WhyTiraz />
          <ProductExplorer />
          <InTheDetails />
          <TheName />
        </main>
        <Footer />

        <MenuOverlay />
        <SearchOverlay />
        <CartDrawer />
        <ProductViewDrawer />
        <InfoDialog />
        <CartToast />
      </div>
    </AppProviders>
  );
}
