import skinFacialImg from '../assets/images/skin-facial.jpg';
import hairStylingImg from '../assets/images/hair-styling.jpg';
import bridalMakeupImg from '../assets/images/bridal-makeup.jpg';
import bodyCareImg from '../assets/images/body-care.jpg';
import preBridalImg from '../assets/images/pre-bridal.jpg';
import heroBeautyImg from '../assets/images/hero-beauty.jpg';
import salonInteriorPlaceholder from '../assets/images/salon-interior.svg';

export const GALLERY_CATEGORIES = [
  'All',
  'Hair',
  'Makeup',
  'Facial',
  'Beauty Treatments',
  'Salon Interior',
];

/**
 * Easy-to-replace gallery manifest.
 * Replace image imports or URLs here without touching UI components.
 */
export const GALLERY_ITEMS = [
  {
    id: 'gal-bridal-1',
    title: 'Regal Bridal Artistry',
    category: 'Makeup',
    caption: 'Luminous skin finish, classic kohl eyes, and heritage gold bridal styling.',
    image: bridalMakeupImg,
    aspect: 'portrait',
    isPlaceholder: false,
  },
  {
    id: 'gal-salon-1',
    title: 'The Makeover Palace Suite',
    category: 'Salon Interior',
    caption: 'Obsidian & brushed-gold styling lounge at 123, Itarsi Road, Narmadapuram.',
    image: salonInteriorPlaceholder,
    aspect: 'landscape',
    isPlaceholder: true,
  },
  {
    id: 'gal-hair-1',
    title: 'Signature Gloss & Waves',
    category: 'Hair',
    caption: 'Nourishing hair spa finish paired with soft voluminous salon waves.',
    image: hairStylingImg,
    aspect: 'portrait',
    isPlaceholder: false,
  },
  {
    id: 'gal-facial-1',
    title: 'Golden Radiance Facial',
    category: 'Facial',
    caption: 'Hydra and glow-boosting facial care performed in our serene treatment room.',
    image: skinFacialImg,
    aspect: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'gal-treatments-1',
    title: 'Botanical Body Polishing',
    category: 'Beauty Treatments',
    caption: 'Warm amber oils and gentle exfoliating body care rituals.',
    image: bodyCareImg,
    aspect: 'square',
    isPlaceholder: false,
  },
  {
    id: 'gal-makeup-2',
    title: 'Evening Party Glamour',
    category: 'Makeup',
    caption: 'Soft golden shimmer and sculpted glow tailored for special celebrations.',
    image: heroBeautyImg,
    aspect: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'gal-treatments-2',
    title: 'Pre-Bridal Radiance Ritual',
    category: 'Beauty Treatments',
    caption: 'Multi-step bridal prep designed for calm confidence and luminous skin.',
    image: preBridalImg,
    aspect: 'portrait',
    isPlaceholder: false,
  },
  {
    id: 'gal-facial-2',
    title: 'Pearl & Korean Glass Glow',
    category: 'Facial',
    caption: 'Layered hydration therapy tailored for smooth, refreshed complexion.',
    image: skinFacialImg,
    aspect: 'square',
    isPlaceholder: false,
  },
];
