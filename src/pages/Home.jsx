import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Award,
  ShieldCheck,
  Gem,
  CalendarCheck,
} from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { SectionHeading } from '../components/common/SectionHeading';
import { CategoryCard } from '../components/common/CategoryCard';
import { PackageCard } from '../components/common/PackageCard';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { Button } from '../components/common/Button';
import { BUSINESS_INFO, WHY_CHOOSE_US } from '../data/business';
import { FEATURED_CATEGORIES } from '../data/categories';
import { SPECIAL_PACKAGES } from '../data/packages';
import { GALLERY_ITEMS } from '../data/gallery';
import { useWhatsApp } from '../hooks/useWhatsApp';
import heroBeautyImg from '../assets/images/hero-beauty.jpg';

const WHY_ICONS = {
  Sparkles,
  Award,
  ShieldCheck,
  Gem,
};

const PREVIEW_GALLERY_IDS = [
  'gal-salon-1',
  'gal-facial-1',
  'gal-hair-1',
  'gal-bridal-1',
  'gal-treatments-1',
  'gal-makeup-2',
];

export function Home() {
  const { getUrl } = useWhatsApp();

  const galleryPreview = PREVIEW_GALLERY_IDS.map((id) =>
    GALLERY_ITEMS.find((item) => item.id === id)
  ).filter(Boolean);

  return (
    <PageLayout
      title={`${BUSINESS_INFO.name} | Family Salon & Academy in Narmadapuram`}
      description={BUSINESS_INFO.locationSummary}
    >
      {/* HERO SECTION */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden border-b border-[#C99A4A]/25 bg-[#080706]">
        {/* Background Editorial Visual */}
        <div className="absolute inset-0">
          <img
            src={heroBeautyImg}
            alt="Luxury beauty portrait at The Makeover Palace"
            className="h-full w-full object-cover object-center opacity-75 lg:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080706] via-[#080706]/85 to-[#080706]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080706] via-transparent to-[#080706]/50" />
        </div>

        {/* Subtle Gold Corner Frame Accents */}
        <div className="pointer-events-none absolute inset-x-4 inset-y-6 mx-auto hidden max-w-7xl border border-[#C99A4A]/15 sm:block" />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-[#C99A4A]/40 bg-[#12100D]/80 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E7C47D]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E7C47D]">
                The Makeover Palace • Narmadapuram
              </span>
            </div>

            <h1 className="mt-7 font-serif text-4xl font-semibold leading-[1.06] tracking-wide text-[#F7F3EB] sm:text-6xl lg:text-[4.25rem]">
              BEAUTY THAT{' '}
              <span className="block text-gold-gradient">DEFINES YOU</span>
            </h1>

            <p className="mt-6 font-serif text-xl italic leading-relaxed text-[#F5E6C5] sm:text-2xl">
              {BUSINESS_INFO.subTagline}
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B5AA98] sm:text-base">
              {BUSINESS_INFO.locationSummary}
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button to="/services" variant="primary" size="lg" icon={ArrowRight}>
                Explore Our Services
              </Button>
              <Button
                href={getUrl()}
                variant="secondary"
                size="lg"
                icon={CalendarCheck}
                iconPosition="left"
              >
                Book Your Appointment
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="bg-[#080706] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Curated Specialties"
            title="Luxury Salon Experiences"
            subtitle="Thoughtfully organized beauty, skin, hair, and bridal rituals tailored to bring out your finest confidence."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* SPECIAL OFFERS */}
      <section className="relative border-y border-[#C99A4A]/20 bg-[#12100D] py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,154,74,0.1)_0%,transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Signature Offers"
            title="Exclusive Salon Packages"
            subtitle="Indulge in our thoughtfully curated pre-bridal and everyday luxury value passes at transparent package pricing."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {SPECIAL_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#080706] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Palace Standard"
            title="Why Choose Us"
            subtitle="Every detail at The Makeover Palace is designed around comfort, cleanliness, and refined artistry."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((feature) => {
              const Icon = WHY_ICONS[feature.icon] || Sparkles;
              return (
                <div
                  key={feature.id}
                  className="card-luxury flex flex-col rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C99A4A]/45 bg-[#1A1612] text-[#E7C47D]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#F7F3EB]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B5AA98]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="border-t border-[#C99A4A]/20 bg-[#12100D]/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Visual Showcase"
              title="Inside The Makeover Palace"
              subtitle="A glimpse into our bridal makeovers, luminous facial rituals, hair artistry, and serene studio ambience."
              className="mx-0"
            />
            <Button to="/gallery" variant="secondary" size="md" icon={ArrowRight}>
              View Full Gallery
            </Button>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPreview.map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#C99A4A]/30 bg-[#12100D]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080706]/90 via-[#080706]/20 to-transparent" />
                <div className="absolute inset-x-5 bottom-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E7C47D]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#F7F3EB]">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM APPOINTMENT CTA */}
      <AppointmentCTA />
    </PageLayout>
  );
}
