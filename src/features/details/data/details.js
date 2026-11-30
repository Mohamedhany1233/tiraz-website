import print from '@/assets/images/d-print.jpg';
import back from '@/assets/images/d-back.jpg';
import shoulder from '@/assets/images/d-shoulder.jpg';
import pouch from '@/assets/images/d-pouch.jpg';

/** Only details visible in the supplied photos and brand presentation. */
export const DETAILS = [
  {
    id: 'statement',
    title: 'The statement',
    text: 'Condensed type across the chest, with one line struck straight through YOURSELF.',
    image: print,
    alt: 'Close-up of the chest print: COMPARE JUST WITH YOURSELF',
  },
  {
    id: 'back',
    title: 'The back',
    text: 'A vertical numeral print runs down the spine in speckled, distressed lettering.',
    image: back,
    alt: 'Close-up of the vertical numeral print on the back',
  },
  {
    id: 'shoulder',
    title: 'Drop shoulder',
    text: 'The shoulder seam sits low on the arm for a relaxed, oversized line.',
    image: shoulder,
    alt: 'Close-up of the dropped shoulder seam',
  },
  {
    id: 'pouch',
    title: 'The pouch',
    text: 'Frosted and matte, with a black ring-pull zipper and the wordmark running vertical.',
    image: pouch,
    alt: 'The frosted TIRAZ zip pouch with the wordmark running vertically',
  },
];
