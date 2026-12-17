import { Sparkles, ShieldCheck, HeartHandshake, Palette } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { SectionHeading } from '../components/common/SectionHeading';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { Button } from '../components/common/Button';
import { BUSINESS_INFO } from '../data/business';
import preBridalImg from '../assets/images/pre-bridal.jpg';
import skinFacialImg from '../assets/images/skin-facial.jpg';

const ABOUT_PILLARS = [
  {
    id: 'story',
    icon: Sparkles,
    title: 'Our Story',
    content:
      'The Makeover Palace Family Salon & Academy was established in Narmadapuram with a clear vision: to bring calm, refined, and luxury salon care closer to home. Located on Itarsi Road, our studio serves families, brides-to-be, and everyday guests seeking attentive beauty, hair, makeup, and personal care under one welcoming roof.',
  },
  {
    id: 'philosophy',
    icon: HeartHandshake,
    title: 'Our Beauty Philosophy',
    content:
      'We believe true beauty care enhances what makes you uniquely you. Rather than rushing through appointments or relying on one-size-fits-all routines, every facial, haircut, and makeover begins with listening carefully to your comfort, skin type, and occasion goals.',
  },
  {
    id: 'hygiene',
    icon: ShieldCheck,
    title: 'Our Commitment to Hygiene',
    content:
      'Cleanliness and guest safety sit at the heart of every treatment. From freshly sanitized styling tools and spotless treatment suites to gentle, thoughtfully chosen products, we uphold strict hygiene standards across every station.',
  },
  {
    id: 'services',
    icon: Palette,
    title: 'Our Professional Services',
    content:
      'From rejuvenating Hydra, Korean, Kaya Kalp, and Pearl Whitening facials to tailored haircuts, hair spa therapies, waxing, body polishing, and signature bridal & party makeup, our salon blends modern techniques with timeless hospitality.',
  },
];

export function About() {
  return (
    <PageLayout
      title={`About Us | ${BUSINESS_INFO.name}`}
      description="Welcome to The Makeover Palace Family Salon & Academy in Narmadapuram — your destination for beauty, hair, makeup, and personal care."
    >
      {/* Editorial Intro */}
      <section className="relative border-b border-[#C99A4A]/25 bg-[#12100D] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="About The Salon"
              title="Welcome to The Makeover Palace"
              subtitle="Your destination for beauty, hair, makeup, and personal care in the heart of Narmadapuram."
            />

            <p className="mt-6 text-base leading-relaxed text-[#B5AA98]">
              Designed with a serene black-and-gold aesthetic and warm personal hospitality,{' '}
              <span className="text-[#F5E6C5]">{BUSINESS_INFO.fullName}</span> offers a sanctuary where thoughtful care meets elevated beauty artistry. Whether you are visiting for routine self-care or preparing for one of life&apos;s milestone celebrations, every session is tailored to leave you feeling poised and radiant.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/services" variant="primary" size="md">
                Explore Our Services
              </Button>
              <Button to="/contact" variant="secondary" size="md">
                Visit Our Salon
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[#C99A4A]/40 bg-[#080706] p-3 shadow-[0_24px_60px_-24px_rgba(201,154,74,0.35)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <img
                  src={preBridalImg}
                  alt="Serene beauty care at The Makeover Palace"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080706]/80 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E7C47D]">
                    Narmadapuram • Madhya Pradesh
                  </span>
                  <p className="mt-1 font-serif text-xl text-[#F7F3EB]">
                    Beauty That Defines You
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Core Narrative Pillars */}
      <section className="bg-[#080706] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {ABOUT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.id}
                  className="card-luxury flex flex-col rounded-2xl p-7 sm:p-9"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C99A4A]/45 bg-[#1A1612] text-[#E7C47D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-serif text-2xl font-semibold tracking-wide text-[#F7F3EB] sm:text-3xl">
                      {pillar.title}
                    </h2>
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

      {/* Visual Highlight Band */}
      <section className="border-t border-[#C99A4A]/20 bg-[#12100D]/50 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#C99A4A]/30 lg:col-span-5">
            <img
              src={skinFacialImg}
              alt="Skincare ritual at The Makeover Palace"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 lg:pl-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C99A4A]">
              Family Salon &amp; Academy
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F7F3EB] sm:text-4xl">
              Crafted for Calm, Comfort &amp; Confidence
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#B5AA98] sm:text-base">
              Visit us at {BUSINESS_INFO.address} for personalized consultations, signature beauty packages, and gentle care for every member of the family.
            </p>
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </PageLayout>
  );
}
