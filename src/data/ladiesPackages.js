import preBridalImg from "../assets/images/pre-bridal.jpg";

export const LADIES_PACKAGES_CATEGORY = {
  id: "ladies-girls-packages",
  number: "04",
  name: "Ladies & Girls Packages",
  shortLabel: "Ladies & Girls",
  description:
    "Curated skin, waxing, hair, and glow care packages for ladies and girls at The Makeover Palace, Narmadapuram.",
};

export const LADIES_PACKAGES = [
  {
    id: "regular-care-799",
    name: "Regular Care Package",
    badge: "Everyday Glow",
    highlight: "Everyday glow, everyday you",
    subtitle:
      "Essential tan removal, deep cleanup, and neat threading for a fresh daily look.",
    price: "₹799/-",
    featured: false,
    image: preBridalImg,
    imagePosition: "object-top",
    services: [
      "D Tan Raga",
      "Cleanup Normal",
      "Eyebrow",
      "Forehead",
      "Upper Lips",
    ],
  },
  {
    id: "premium-care-1299",
    name: "Premium Care Package",
    badge: "Popular Pick",
    highlight: "Pamper yourself, feel beautiful",
    subtitle:
      "Rejuvenating Kaya Kalp facial with full arms waxing and precision threading.",
    price: "₹1299/-",
    featured: true,
    image: preBridalImg,
    imagePosition: "object-top",
    services: [
      "Facial Kaya Kalp",
      "Full Arms Wax",
      "Eyebrow",
      "Forehead",
      "Upper Lips",
    ],
  },
  {
    id: "luxury-care-1799",
    name: "Luxury Care Package",
    badge: "Complete Care",
    highlight: "Luxury that shows, confidence that glows",
    subtitle:
      "O3+ detan, Pearl whitening facial, haircut, full arm wax, and complete threading.",
    price: "₹1799/-",
    featured: false,
    image: preBridalImg,
    imagePosition: "object-top",
    services: [
      "D Tan O3+",
      "Facial Pearl Whitening",
      "Full Arm Wax",
      "Hair Cut",
      "Eyebrow",
      "Forehead",
      "Upper Lips",
    ],
  },
  {
    id: "signature-glow-2899",
    name: "Signature Glow Package",
    badge: "Signature",
    highlight: "The signature you, the glow they notice",
    subtitle:
      "Intensive Hydra/Korean facial, O3+ detan, full arms & legs wax, and full threading.",
    price: "₹2899/-",
    featured: false,
    image: preBridalImg,
    imagePosition: "object-top",
    services: [
      "D Tan O3+",
      "Hydra Facial / Korean Facial",
      "Full Arm Wax",
      "Full Leg Wax",
      "Eyebrow",
      "Forehead",
      "Upper Lips",
    ],
  },
];
