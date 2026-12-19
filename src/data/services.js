import skinFacialImg from "../assets/images/skin-facial.jpg";
import hairStylingImg from "../assets/images/hair-styling.jpg";
import bridalMakeupImg from "../assets/images/bridal-makeup.jpg";
import bodyCareImg from "../assets/images/body-care.jpg";
import preBridalImg from "../assets/images/pre-bridal.jpg";
import heroBeautyImg from "../assets/images/hero-beauty.jpg";

/**
 * Editable default price label until individual rates are finalized by management.
 */
export const DEFAULT_PRICE_PLACEHOLDER = "Price on Enquiry";

/**
 * Category-wise service definitions.
 * Unrelated services are strictly separated by category.
 * Every service supports custom package grouping in future phases.
 */
export const SERVICE_CATEGORIES = [
  {
    id: "skin-facial-care",
    number: "01",
    name: "Skin & Facial Care",
    shortLabel: "Skin & Facial",
    description:
      "Targeted facial rituals crafted to cleanse, deeply hydrate, brighten, and restore natural skin luminosity.",
  },
  {
    id: "hair-care-styling",
    number: "02",
    name: "Hair Care & Styling",
    shortLabel: "Hair Care",
    description:
      "Tailored cuts for women and men, restorative spa therapies, and occasion-ready hair styling.",
  },
  {
    id: "makeup-bridal",
    number: "03",
    name: "Makeup & Bridal",
    shortLabel: "Makeup & Bridal",
    description:
      "Refined party glam, timeless engagement elegance, and bespoke bridal artistry designed for long-wear radiance.",
  },
  {
    id: "waxing-body-care",
    number: "04",
    name: "Waxing & Body Care",
    shortLabel: "Waxing & Body",
    description:
      "Gentle waxing, nourishing body polishing, and precision facial threading in a hygienic environment.",
  },
  {
    id: "special-packages",
    number: "05",
    name: "Special Packages",
    shortLabel: "Special Packages",
    description:
      "Exclusive multi-service value bundles curated for brides-to-be and everyday luxury pampering.",
  },

  {
    id: "coupons",
    number: "06",
    name: "Beauty Coupons",
    shortLabel: "Beauty Coupons",
    description:
      "Redeemable salon coupons for individual services or curated packages at transparent pricing.",
  },
];

export const SERVICES = [
  // CATEGORY 1 – SKIN & FACIAL CARE
  {
    id: "basic-facial",
    categoryId: "skin-facial-care",
    name: "Basic Facial",
    description:
      "Gentle deep-pore cleansing, exfoliation, and soothing massage to refresh tired skin.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: skinFacialImg,
    packageEligible: true,
  },
  {
    id: "hydra-facial",
    categoryId: "skin-facial-care",
    name: "Hydra Facial",
    description:
      "Multi-step hydration therapy designed to purify pores and infuse intense moisture for a supple glow.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: skinFacialImg,
    packageEligible: true,
  },
  {
    id: "korean-facial",
    categoryId: "skin-facial-care",
    name: "Korean Facial",
    description:
      "Glass-skin inspired layering ritual focused on dewy radiance, plumpness, and silky texture.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: preBridalImg,
    packageEligible: true,
  },
  {
    id: "kaya-kalp-facial",
    categoryId: "skin-facial-care",
    name: "Kaya Kalp Facial",
    description:
      "Rejuvenating skin renewal facial crafted to revitalize dullness and leave a balanced, luminous finish.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: skinFacialImg,
    packageEligible: true,
  },
  {
    id: "pearl-whitening-facial",
    categoryId: "skin-facial-care",
    name: "Pearl Whitening Facial",
    description:
      "Illuminating facial ritual formulated to brighten uneven tone and impart a luminous pearl-like radiance.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: heroBeautyImg,
    packageEligible: true,
  },

  // CATEGORY 2 – HAIR CARE & STYLING
  {
    id: "hair-spa",
    categoryId: "hair-care-styling",
    name: "Hair Spa",
    description:
      "Deep conditioning scalp and strand therapy to replenish moisture, softness, and natural shine.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: hairStylingImg,
    packageEligible: true,
  },
  {
    id: "female-hair-cut",
    categoryId: "hair-care-styling",
    name: "Female Hair Cut",
    description:
      "Precision shaping, layers, or classic trims tailored to complement your face structure and hair texture.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: hairStylingImg,
    packageEligible: true,
  },
  {
    id: "male-hair-cut",
    categoryId: "hair-care-styling",
    name: "Male Hair Cut",
    description:
      "Clean fades, classic cuts, and tailored grooming designed for sharp everyday polish.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: hairStylingImg,
    packageEligible: true,
  },
  {
    id: "hair-styling",
    categoryId: "hair-care-styling",
    name: "Hair Styling",
    description:
      "Voluminous blowouts, soft waves, and refined occasion updos finished for lasting hold.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: hairStylingImg,
    packageEligible: true,
  },
  {
    id: "hair-treatment",
    categoryId: "hair-care-styling",
    name: "Hair Treatment",
    description:
      "Targeted nourishing rituals to smooth frizz, strengthen strands, and restore manageable vitality.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: hairStylingImg,
    packageEligible: true,
  },

  // CATEGORY 3 – MAKEUP & BRIDAL
  {
    id: "party-makeup",
    categoryId: "makeup-bridal",
    name: "Party Makeup",
    description:
      "Camera-ready glamour with balanced skin finish and customized eye artistry for evening celebrations.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: heroBeautyImg,
    packageEligible: true,
  },
  {
    id: "bridal-makeup",
    categoryId: "makeup-bridal",
    name: "Bridal Makeup",
    description:
      "Signature luxury bridal transformation designed for timeless elegance, comfort, and all-day wear.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: bridalMakeupImg,
    packageEligible: true,
  },
  {
    id: "engagement-makeup",
    categoryId: "makeup-bridal",
    name: "Engagement Makeup",
    description:
      "Soft luminous radiance and refined definition crafted to shine across indoor and outdoor ceremonies.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: bridalMakeupImg,
    packageEligible: true,
  },
  {
    id: "pre-bridal-services",
    categoryId: "makeup-bridal",
    name: "Pre-Bridal Services",
    description:
      "Comprehensive skin, hair, and body preparation tailored to help every bride glow naturally ahead of the wedding.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: preBridalImg,
    packageEligible: true,
  },

  // CATEGORY 4 – WAXING & BODY CARE
  {
    id: "body-wax",
    categoryId: "waxing-body-care",
    name: "Body Wax",
    description:
      "Smooth, gentle full-body waxing performed with care and soothing post-wax skin hydration.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: bodyCareImg,
    packageEligible: true,
  },
  {
    id: "full-hand-wax",
    categoryId: "waxing-body-care",
    name: "Full Hand Wax",
    description:
      "Clean, comfortable full-arm waxing leaving skin noticeably smooth and soft.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: bodyCareImg,
    packageEligible: true,
  },
  {
    id: "body-polishing",
    categoryId: "waxing-body-care",
    name: "Body Polishing",
    description:
      "Exfoliating and nourishing full-body treatment to buff away dullness and reveal supple, radiant skin.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: bodyCareImg,
    packageEligible: true,
  },
  {
    id: "eyebrow",
    categoryId: "waxing-body-care",
    name: "Eyebrow",
    description:
      "Balanced, clean eyebrow shaping designed to naturally frame and lift your eyes.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: heroBeautyImg,
    packageEligible: true,
  },
  {
    id: "forehead",
    categoryId: "waxing-body-care",
    name: "Forehead",
    description:
      "Gentle precision forehead threading for a clean, even complexion.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: skinFacialImg,
    packageEligible: true,
  },
  {
    id: "upper-lips",
    categoryId: "waxing-body-care",
    name: "Upper Lips",
    description:
      "Quick, gentle upper lip threading finished with soothing skin care.",
    price: DEFAULT_PRICE_PLACEHOLDER,
    image: skinFacialImg,
    packageEligible: true,
  },
];
