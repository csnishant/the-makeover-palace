import preBridalImg from "../assets/images/pre-bridal.jpg";
import heroBeautyImg from "../assets/images/hero-beauty.jpg";

/**
 * Curated promotional packages & signature offers.
 * Structured so future phases can support custom package creation and CMS editing.
 */
export const SPECIAL_PACKAGES = [
  {
    id: "classic-pre-bridal-package",
    badge: "Bridal Exclusive",
    name: "Classic Pre-Bridal Package",
    price: "₹5,499",
    subtitle:
      "Glow. Prepare. Shine on your day with essential pre-bridal beauty care.",
    highlight: "6 Essential Services Included",
    image: preBridalImg,
    featured: false,
    services: [
      "Body Wax",
      "Hydra Facial / Korean Facial",
      "Kaya Kalp Facial",
      "Eyebrow",
      "Forehead",
      "Upper Lips",
    ],
  },
  {
    id: "premium-pre-bridal-package",
    badge: "Bridal Popular",
    name: "Premium Pre-Bridal Package",
    price: "₹7,999",
    subtitle:
      "Complete pre-wedding glow ritual including body polishing and signature facials.",
    highlight: "7 Luxury Services Included",
    image: preBridalImg,
    featured: true,
    services: [
      "Body Wax",
      "Body Polishing",
      "Hydra Facial / Korean Facial",
      "Kaya Kalp Facial",
      "Eyebrow",
      "Forehead",
      "Upper Lips",
    ],
  },
  {
    id: "signature-pre-bridal-package",
    badge: "Bridal Exclusive",
    name: "Signature Pre-Bridal Package",
    price: "₹9,999",
    subtitle:
      "Complete pre-wedding glow ritual curated for radiant bridal preparation.",
    highlight: "8 Luxury Services Included",
    image: preBridalImg,
    featured: true,
    services: [
      "Body Wax",
      "Body Polishing",
      "Hydra Facial / Korean Facial",
      "Kaya Kalp Facial",
      "Pearl Whitening Facial",
      "Eyebrow",
      "Forehead",
      "Upper Lips",
    ],
  },
  {
    id: "ultimate-pre-bridal-package",
    badge: "All-Inclusive Bridal",
    name: "Ultimate Pre-Bridal Package",
    price: "₹13,499",
    subtitle:
      "Head-to-toe luxury bridal transformation featuring advanced facials, hair care, and mani-pedi.",
    highlight: "11 Luxury Services Included",
    image: preBridalImg,
    featured: true,
    services: [
      "Body Wax",
      "Body Polishing",
      "Hydra Facial / Korean Facial",
      "O3+ Facial",
      "Korean Facial",
      "Hair Spa",
      "Hair Cut",
      "Mani Pedicure Normal",
      "Eyebrow",
      "Forehead",
      "Upper Lips",
    ],
  },
  
];
