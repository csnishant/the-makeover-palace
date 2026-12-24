import {
  Award,
  Crown,
  Gem,
  Heart,
  Palette,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { SectionHeading } from "../components/common/SectionHeading";
import { AppointmentCTA } from "../components/common/AppointmentCTA";
import { Button } from "../components/common/Button";
import { BUSINESS_INFO } from "../data/business";
import preBridalImg from "../assets/images/pre-bridal.jpg";
import skinFacialImg from "../assets/images/skin-facial.jpg";

const ABOUT_PILLARS = [
  {
    id: "belief",
    icon: Crown,
    title: "Our Belief",
    content:
      "At The Makeover Palace, we believe true beauty lies in enhancing individuality with precision, elegance, and artistry.",
  },
  {
    id: "founder",
    icon: Star,
    title: "Our Founder",
    content:
      "Founded by Dinesh Sarathe, our brand is built around a commitment to luxury beauty, refined artistry, and an exceptional client experience.",
  },
  {
    id: "expertise",
    icon: Sparkles,
    title: "Our Expertise",
    content:
      "Our expertise spans Luxury Bridal Makeup, Celebrity & Occasion Glam, Hair Styling, and Professional Beauty Services—with every look thoughtfully customised to complement your features, personality, attire, and occasion.",
  },
  {
    id: "approach",
    icon: Palette,
    title: "Our Approach",
    content:
      "From flawless complexion work and sophisticated detailing to premium products and meticulous finishing, our artistry is designed to look effortlessly beautiful in person and timeless in photographs.",
  },
  {
    id: "promise",
    icon: Heart,
    title: "Our Promise",
    content:
      "Every appointment is more than a beauty service. It is a personalised luxury experience, created with attention to every detail.",
  },
];

const SIGNATURE_VALUES = [
  {
    id: "luxury",
    icon: Gem,
    title: "Luxury",
    subtitle: "In Every Detail",
  },
  {
    id: "precision",
    icon: Scissors,
    title: "Precision",
    subtitle: "In Every Look",
  },
  {
    id: "confidence",
    icon: ShieldCheck,
    title: "Confidence",
    subtitle: "In Every Bride",
  },
];

export function About() {
  return (
    <PageLayout
      title={`About Dinesh Sarathe | ${BUSINESS_INFO.name}`}
      description="Meet Dinesh Sarathe — Founder & Celebrity Makeup Artist at The Makeover Palace, Narmadapuram. Luxury Salon, Bridal Studio & Beauty Destination.">
      {/* Editorial Hero: Artist Authority & Brand Positioning */}
      <section className="relative border-b border-[#C99A4A]/25 bg-[#12100D] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C99A4A]/45 bg-[#1A1612] px-4 py-1.5">
              <Award className="h-4 w-4 text-[#E7C47D]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E7C47D]">
                Awarded &amp; Honoured by Renowned Celebrities
              </span>
            </div>

            <SectionHeading
              align="left"
              eyebrow="About The Artist"
              title="Dinesh Sarathe"
              subtitle="Founder • Celebrity Makeup Artist — The Makeover Palace"
            />

            <p className="mt-6 text-base leading-relaxed text-[#B5AA98]">
              Known for{" "}
              <span className="text-[#F5E6C5]">Beauty Beyond Trends</span>,{" "}
              <span className="text-[#F5E6C5]">{BUSINESS_INFO.fullName}</span>{" "}
              brings celebrity-grade artistry and bespoke luxury care to
              Narmadapuram. Built on a foundation of trust, hygiene, and
              meticulous detailing, every bridal transformation and salon
              session is crafted to leave you radiant in person and timeless on
              camera.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/services" variant="primary" size="md">
                Explore Our Services
              </Button>
              <Button to="/contact" variant="secondary" size="md">
                Book a Consultation
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[#C99A4A]/40 bg-[#080706] p-3 shadow-[0_24px_60px_-24px_rgba(201,154,74,0.35)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <img
                  src={preBridalImg}
                  alt="Luxury bridal artistry at The Makeover Palace by Dinesh Sarathe"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080706]/85 via-[#080706]/15 to-transparent" />
                <div className="absolute inset-x-5 bottom-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E7C47D]">
                    Narmadapuram • Madhya Pradesh
                  </span>
                  <p className="mt-1 font-serif text-xl text-[#F7F3EB]">
                    Trusted Celebrity Makeup Artist
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Impact Trust Ribbon */}
      <section className="border-b border-[#C99A4A]/20 bg-[#080706] py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-4 text-center sm:flex-row sm:gap-6 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E7C47D]">
            Luxury Salon
          </span>
          <span className="hidden h-3 w-px bg-[#C99A4A]/40 sm:inline-block" />
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E7C47D]">
            Bridal Studio
          </span>
          <span className="hidden h-3 w-px bg-[#C99A4A]/40 sm:inline-block" />
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#E7C47D]">
            Beauty Destination
          </span>
        </div>
      </section>

      {/* Five Core Brand Pillars */}
      <section className="bg-[#080706] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C99A4A]">
              Why Choose Us
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F7F3EB] sm:text-4xl">
              Crafted Around Artistry, Trust &amp; Detail
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
            {ABOUT_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              // Top row: 3 cards (2 cols each); Bottom row: 2 centered-feel cards (3 cols each)
              const colSpanClass =
                index < 3 ? "lg:col-span-2" : "lg:col-span-3";
              return (
                <article
                  key={pillar.id}
                  className={`card-luxury flex flex-col rounded-2xl p-7 sm:p-9 ${colSpanClass}`}>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C99A4A]/45 bg-[#1A1612] text-[#E7C47D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold tracking-wide text-[#F7F3EB]">
                      {pillar.title}
                    </h3>
                  </div>

                  <div className="my-5 h-px bg-gradient-to-r from-[#C99A4A]/40 via-[#C99A4A]/15 to-transparent" />

                  <p className="text-sm leading-relaxed text-[#B5AA98] sm:text-base">
                    {pillar.content}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Signature Band */}
      <section className="border-y border-[#C99A4A]/25 bg-[#12100D] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C99A4A]">
              Our Signature
            </span>
          </div>

          <div className="grid gap-8 divide-y divide-[#C99A4A]/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {SIGNATURE_VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center pt-8 text-center first:pt-0 sm:px-6 sm:pt-0">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C99A4A]/50 bg-[#1A1612] text-[#E7C47D] shadow-[0_0_24px_-6px_rgba(201,154,74,0.4)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold uppercase tracking-[0.14em] text-[#F7F3EB]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#B5AA98]">
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Local Studio & Personal Care Highlight */}
      <section className="bg-[#080706] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#C99A4A]/30 lg:col-span-5">
            <img
              src={skinFacialImg}
              alt="Personalised luxury beauty experience at The Makeover Palace"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 lg:pl-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C99A4A]">
              Family Salon &amp; Bridal Studio
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F7F3EB] sm:text-4xl">
              Personalised Luxury in Narmadapuram
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#B5AA98] sm:text-base">
              Visit us at {BUSINESS_INFO.address} for bespoke bridal
              consultations, celebrity &amp; occasion glam, hair styling, and
              professional beauty services—delivered in a calm, hygienic setting
              crafted for your comfort.
            </p>
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </PageLayout>
  );
}
