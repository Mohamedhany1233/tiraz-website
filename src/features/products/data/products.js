import front from '@/assets/images/p-front.jpg';
import back from '@/assets/images/p-back.jpg';
import flat from '@/assets/images/p-flat.jpg';
import life from '@/assets/images/p-life.jpg';

export const CATEGORIES = [
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'tshirts', label: 'T-Shirts' },
  { id: 'pants', label: 'Pants' },
];

/**
 * Product catalogue.
 * Only the hoodie is real (from the supplied brand material). Values in
 * [brackets] and every `placeholder: true` entry are temporary stand-ins
 * to replace with real product data.
 */
export const PRODUCTS = [
  {
    id: 'compare-just-with-yourself-hoodie',
    name: 'Compare Just With Yourself',
    category: 'hoodies',
    type: 'Hoodie',
    subtitle: 'Hoodie · Drop shoulder',
    price: '[Price]',
    labels: ['Drop shoulder'],
    colors: [{ name: 'White', hex: '#ECEBE7' }],
    sizes: '[Add size range]',
    description:
      'COMPARE JUST WITH YOURSELF runs across the chest, with a line struck through YOURSELF and NO ONE ELSE IS YOUR BENCHMARK beneath it. A vertical numeral print runs down the back. Drop-shoulder cut.',
    images: [
      { src: front, label: 'Front view', alt: 'Model wearing the white Compare Just With Yourself hoodie, front view' },
      { src: back, label: 'Back view', alt: 'Back of the hoodie, with a vertical numeral print' },
      { src: flat, label: 'On the seat', alt: 'The hoodie resting on an empty stadium seat' },
      { src: life, label: 'Worn', alt: 'Model lying on stone paving in the hoodie' },
    ],
  },
  { id: 'placeholder-tshirt-1', placeholder: true, name: '[T-shirt name]', category: 'tshirts', type: 'T-shirt', price: '[Price]' },
  { id: 'placeholder-tshirt-2', placeholder: true, name: '[T-shirt name]', category: 'tshirts', type: 'T-shirt', price: '[Price]' },
  { id: 'placeholder-pants-1', placeholder: true, name: '[Pants name]', category: 'pants', type: 'Pants', price: '[Price]' },
  { id: 'placeholder-pants-2', placeholder: true, name: '[Pants name]', category: 'pants', type: 'Pants', price: '[Price]' },
];

export const FEATURED_PRODUCT_ID = 'compare-just-with-yourself-hoodie';
