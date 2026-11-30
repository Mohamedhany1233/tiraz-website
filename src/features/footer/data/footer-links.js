/**
 * `section` scrolls on the page, `infoKey` opens a placeholder sheet,
 * `href` opens an external link (use it for the real Instagram / Facebook URLs).
 */
export const FOOTER_COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'All products', section: 'explore', category: 'all' },
      { label: 'Hoodies', section: 'explore', category: 'hoodies' },
    ],
  },
  {
    title: 'TIRAZ',
    links: [
      { label: 'About TIRAZ', section: 'story' },
      { label: 'In the details', section: 'details' },
      { label: 'The name', section: 'name' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Shipping information', infoKey: 'shipping' },
      { label: 'Return policy', infoKey: 'returns' },
      { label: 'Contact', infoKey: 'contact' },
    ],
  },
  {
    title: 'Follow',
    links: [
      { label: 'Instagram', infoKey: 'instagram' },
      { label: 'Facebook', infoKey: 'facebook' },
    ],
  },
];
