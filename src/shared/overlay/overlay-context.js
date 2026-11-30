import { createContext } from 'react';

/** Which overlay is open: 'menu' | 'search' | 'cart' | 'product' | 'info' | null. */
export const OverlayContext = createContext(null);
