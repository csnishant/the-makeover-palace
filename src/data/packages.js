import preBridalImg from '../assets/images/pre-bridal.jpg';
import heroBeautyImg from '../assets/images/hero-beauty.jpg';

/**
 * Curated promotional packages & signature offers.
 * Structured so future phases can support custom package creation and CMS editing.
 */
export const SPECIAL_PACKAGES = [
  {
    id: 'signature-pre-bridal-package',
    badge: 'Bridal Exclusive',
    name: 'Signature Pre-Bridal Package',
    price: '₹9,999',
    subtitle: 'Complete pre-wedding glow ritual curated for radiant bridal preparation.',
    highlight: '8 Luxury Services Included',
    image: preBridalImg,
    featured: true,
    services: [
      'Body Wax',
      'Body Polishing',
      'Hydra Facial / Korean Facial',
      'Kaya Kalp Facial',
      'Pearl Whitening Facial',
      'Eyebrow',
      'Forehead',
      'Upper Lips',
    ],
  },
  {
    id: 'beauty-pass',
    badge: 'Signature Value Pass',
    name: 'Beauty Pass',
    price: '₹2,999',
    subtitle: 'Six essential salon favourites thoughtfully bundled into one effortless luxury pass.',
    highlight: 'Includes 6 Essential Services',
    image: heroBeautyImg,
    featured: false,
    services: [
      'Facial',
      'Hair Spa',
      'Female Hair Cut',
      'Male Hair Cut',
      'Party Makeup',
      'Full Hand Wax',
    ],
  },
];
