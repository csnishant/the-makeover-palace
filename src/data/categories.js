import skinFacialImg from '../assets/images/skin-facial.jpg';
import hairStylingImg from '../assets/images/hair-styling.jpg';
import bridalMakeupImg from '../assets/images/bridal-makeup.jpg';
import bodyCareImg from '../assets/images/body-care.jpg';
import preBridalImg from '../assets/images/pre-bridal.jpg';
import heroBeautyImg from '../assets/images/hero-beauty.jpg';

/**
 * Six featured homepage category cards + navigation mappings to Services & Packages.
 */
export const FEATURED_CATEGORIES = [
  {
    id: 'skin-facial',
    serviceCategoryId: 'skin-facial-care',
    name: 'Skin & Facial Care',
    description:
      'Revitalizing facials from classic glow rituals to Hydra, Korean, Kaya Kalp, and Pearl Whitening treatments.',
    image: skinFacialImg,
    imageAlt: 'Luxury facial serum treatment in dark gold-lit spa suite',
  },
  {
    id: 'hair-care',
    serviceCategoryId: 'hair-care-styling',
    name: 'Hair Care & Styling',
    description:
      'Precision haircuts for women and men, nourishing hair spa, bespoke styling, and restorative hair treatments.',
    image: hairStylingImg,
    imageAlt: 'Glossy luxury hair styling with warm golden lighting',
  },
  {
    id: 'makeup-bridal',
    serviceCategoryId: 'makeup-bridal',
    name: 'Makeup & Bridal',
    description:
      'Luminous party looks, regal bridal artistry, and graceful engagement makeovers tailored to every celebration.',
    image: bridalMakeupImg,
    imageAlt: 'Regal Indian bridal makeup portrait with gold accents',
  },
  {
    id: 'waxing-body',
    serviceCategoryId: 'waxing-body-care',
    name: 'Waxing & Body Care',
    description:
      'Gentle full-hand and body waxing, radiant body polishing, and precision threading for smooth, refined skin.',
    image: bodyCareImg,
    imageAlt: 'Luxury golden botanical body care oil and basalt spa stones',
  },
  {
    id: 'pre-bridal',
    serviceCategoryId: 'makeup-bridal',
    name: 'Pre-Bridal Services',
    description:
      'Curated multi-step pre-wedding radiance journeys designed to prepare skin, hair, and glow before your big day.',
    image: preBridalImg,
    imageAlt: 'Serene Indian bride-to-be glowing in champagne silk',
  },
  {
    id: 'special-packages',
    serviceCategoryId: 'special-packages',
    name: 'Special Beauty Packages',
    description:
      'Value-curated signature bundles including our ₹9,999 Signature Pre-Bridal Package and ₹2,999 Beauty Pass.',
    image: heroBeautyImg,
    imageAlt: 'Editorial luxury beauty portrait representing signature packages',
  },
];
