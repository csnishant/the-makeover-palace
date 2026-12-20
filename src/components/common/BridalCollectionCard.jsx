import { Check, Sparkles, MessageCircle } from "lucide-react";
import { Button } from "./Button";
import { useWhatsApp } from "../../hooks/useWhatsApp";
import { BRIDAL_INCLUDED_PERKS } from "../../data/bridalMakeupPackages";

export function BridalCollectionCard({ collection }) {
  const { getUrl } = useWhatsApp();

  const buildBookingMessage = (tier) =>
    `Hello The Makeover Palace, I would like to book *${collection.name}* — *${tier.code}. ${tier.name}* (${tier.price}). Please share availability and bridal consultation details.`;

  const defaultMessage = `Hello The Makeover Palace, I am interested in the *${collection.name}* makeup packages. Please share available dates and consultation details.`;

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-[#12100D] transition-all duration-300 ${
        collection.featured
          ? "border-[#E7C47D]/65 shadow-[0_0_55px_-16px_rgba(201,154,74,0.35)]"
          : "border-[#C99A4A]/35 hover:border-[#E7C47D]/55"
      }`}>
      {/* Top Poster Image Header */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080706] sm:aspect-[16/10]">
        <img
          src={collection.image}
          alt={collection.name}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12100D] via-[#080706]/45 to-transparent" />

        <div className="absolute left-4 top-4 sm:left-6 sm:top-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7C47D]/50 bg-[#080706]/85 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E7C47D] backdrop-blur-sm">
            <Sparkles className="h-3 w-3 shrink-0" />
            {collection.badge}
          </span>
        </div>

        <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-5">
          <h3 className="font-serif text-2xl font-semibold tracking-wide text-[#F7F3EB] sm:text-3xl">
            {collection.name}
          </h3>
          <p className="mt-1 text-xs text-[#E7C47D]/90 sm:text-sm">
            {collection.tagline}
          </p>
        </div>
      </div>

      {/* Tiers List */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
        <div className="space-y-2.5">
          {collection.tiers.map((tier) => (
            <div
              key={tier.code}
              className="flex flex-col gap-2.5 rounded-2xl border border-[#C99A4A]/20 bg-[#080706]/80 p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#C99A4A]/45 bg-[#1A1612] font-serif text-xs font-bold text-[#E7C47D]">
                  {tier.code}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-serif text-base font-semibold text-[#F7F3EB]">
                      {tier.name}
                    </h4>
                    {tier.keywords?.length > 0 && (
                      <span className="text-[11px] text-[#C99A4A]">
                        {tier.keywords.join(" • ")}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-[#B5AA98]">
                    {tier.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#C99A4A]/15 pt-2.5 sm:justify-end sm:border-t-0 sm:pt-0">
                <span className="font-serif text-lg font-bold text-gold-gradient">
                  {tier.price}
                </span>
                <a
                  href={getUrl(buildBookingMessage(tier))}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E7C47D]/50 bg-[#1A1612] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5E6C5] transition hover:border-[#E7C47D] hover:text-[#E7C47D]">
                  <MessageCircle className="h-3.5 w-3.5" />
                  Book
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Included With Every Package */}
        <div className="mt-6 rounded-2xl border border-[#C99A4A]/25 bg-[#080706]/60 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E7C47D]">
            Included With Every Package • Hair &amp; Makeup Included
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {BRIDAL_INCLUDED_PERKS.map((perk) => (
              <span
                key={perk}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C99A4A]/25 bg-[#12100D] px-3 py-1 text-xs text-[#F7F3EB]">
                <Check className="h-3 w-3 text-[#E7C47D]" />
                {perk}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <Button
            href={getUrl(defaultMessage)}
            variant="primary"
            size="md"
            icon={MessageCircle}
            iconPosition="left"
            className="w-full justify-center">
            Enquire {collection.badge}
          </Button>
        </div>
      </div>
    </article>
  );
}
