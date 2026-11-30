import tileHoodies from '@/assets/images/tile-hoodies.jpg';
import tileCampaign from '@/assets/images/tile-campaign.jpg';
import tileAll from '@/assets/images/tile-all.jpg';

/**
 * Only Hoodies is a real category so far; the other two tiles lead to
 * real destinations (the campaign story and the full shop).
 */
export const TILES = [
  { id: 'hoodies', eyebrow: '01', title: 'Hoodies', cta: 'Shop', image: tileHoodies, section: 'explore', category: 'hoodies' },
  { id: 'campaign', eyebrow: '02 · The campaign', title: 'Only for the different', cta: 'See it', image: tileCampaign, section: 'story' },
  { id: 'all', eyebrow: '03', title: 'All products', cta: 'Shop all', image: tileAll, section: 'explore', category: 'all' },
];
