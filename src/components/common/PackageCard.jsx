import { Check, Sparkles, MessageCircle } from "lucide-react";
import { Button } from "./Button";
import { useWhatsApp } from "../../hooks/useWhatsApp";

/**
 * Luxury promotional offer / package card inspired by black-and-gold salon posters.
 */
export function PackageCard({ pkg }) {
  const { getUrl } = useWhatsApp();

  const message = `Hello The Makeover Palace, I am interested in booking the *${pkg.name}* (${pkg.price}). Please share available dates and consultation details.`;
  const imagePositionClass = pkg.imagePosition || "object-top";

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-[#12100D] transition-all duration-300 ${
        pkg.featured
          ? "border-[#E7C47D]/60 shadow-[0_0_50px_-16px_rgba(201,154,74,0.35)]"
          : "border-[#C99A4A]/35 hover:border-[#E7C47D]/55"
      }`}>
      {/* Subtle inner hairline decorative frame */}
      <div className="pointer-events-none absolute inset-3 z-10 rounded-2xl border border-[#C99A4A]/15" />

      {/* Responsive image frame — avoids harsh mobile cropping */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080706] sm:aspect-[16/10]">
        <img
          src={pkg.image}
          alt={pkg.name}
          loading="lazy"
          className={`h-full w-full object-cover ${imagePositionClass} transition-transform duration-700 group-hover:scale-105`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12100D] via-[#080706]/35 to-transparent" />

        {/* Badge stays crisp in top-left without covering faces */}
        <div className="absolute left-4 top-4 z-20 sm:left-6 sm:top-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7C47D]/50 bg-[#080706]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E7C47D] backdrop-blur-sm">
            <Sparkles className="h-3 w-3 shrink-0" />
            {pkg.badge}
          </span>
        </div>

        {/* Desktop/tablet overlaid title & price */}
        <div className="absolute inset-x-6 bottom-5 z-20 hidden items-end justify-between gap-4 sm:flex">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C99A4A]">
              {pkg.highlight}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold tracking-wide text-[#F7F3EB] lg:text-3xl">
              {pkg.name}
            </h3>
          </div>

          <div className="shrink-0 rounded-2xl border border-[#E7C47D]/55 bg-[#080706]/90 px-4 py-2 text-right backdrop-blur-md">
            <span className="block text-[9px] uppercase tracking-[0.24em] text-[#B5AA98]">
              Special Offer
            </span>
            <span className="font-serif text-2xl font-bold tracking-wide text-gold-gradient lg:text-3xl">
              {pkg.price}
            </span>
          </div>
        </div>
      </div>

      {/* Content area */}
      <div className="relative z-20 flex flex-1 flex-col justify-between p-5 sm:p-8">
        <div>
          {/* Mobile-only title & price below image so photo stays unobstructed */}
          <div className="mb-4 flex items-start justify-between gap-3 sm:hidden">
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#C99A4A]">
                {pkg.highlight}
              </p>
              <h3 className="mt-0.5 font-serif text-xl font-semibold leading-snug text-[#F7F3EB]">
                {pkg.name}
              </h3>
            </div>

            <div className="shrink-0 rounded-xl border border-[#E7C47D]/55 bg-[#080706]/90 px-3 py-1.5 text-right">
              <span className="block text-[8px] uppercase tracking-[0.2em] text-[#B5AA98]">
                Offer
              </span>
              <span className="font-serif text-lg font-bold text-gold-gradient">
                {pkg.price}
              </span>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#B5AA98]">
            {pkg.subtitle}
          </p>

          <div className="my-5 h-px bg-gradient-to-r from-transparent via-[#C99A4A]/40 to-transparent" />

          <h4 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E7C47D]">
            Included Services
          </h4>

          <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {pkg.services.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-[#C99A4A]/15 bg-[#080706]/70 px-3.5 py-2.5 text-sm text-[#F7F3EB]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#C99A4A]/40 bg-[#C99A4A]/15 text-[#E7C47D]">
                  <Check className="h-3 w-3" />
                </span>
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs text-[#B5AA98]">
            Prior appointment recommended • Narmadapuram Salon
          </span>
          <Button
            href={getUrl(message)}
            variant="primary"
            size="md"
            icon={MessageCircle}
            iconPosition="left"
            className="w-full justify-center sm:w-auto">
            Book Package
          </Button>
        </div>
      </div>
    </article>
  );
}
