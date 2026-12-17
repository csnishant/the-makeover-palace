import { Check, Sparkles, MessageCircle } from 'lucide-react';
import { Button } from './Button';
import { useWhatsApp } from '../../hooks/useWhatsApp';

/**
 * Luxury promotional offer / package card inspired by black-and-gold salon posters.
 */
export function PackageCard({ pkg }) {
  const { getUrl } = useWhatsApp();

  const message = `Hello The Makeover Palace, I am interested in booking the *${pkg.name}* (${pkg.price}). Please share available dates and consultation details.`;

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-[#12100D] transition-all duration-300 ${
        pkg.featured
          ? 'border-[#E7C47D]/60 shadow-[0_0_50px_-16px_rgba(201,154,74,0.35)]'
          : 'border-[#C99A4A]/35 hover:border-[#E7C47D]/55'
      }`}
    >
      {/* Subtle inner hairline decorative frame */}
      <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C99A4A]/15" />

      {/* Top poster-style editorial header */}
      <div className="relative h-52 overflow-hidden sm:h-56">
        <img
          src={pkg.image}
          alt={pkg.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12100D] via-[#080706]/55 to-[#080706]/25" />

        <div className="absolute inset-x-6 top-6 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7C47D]/50 bg-[#080706]/80 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E7C47D] backdrop-blur-sm">
            <Sparkles className="h-3 w-3" />
            {pkg.badge}
          </span>
        </div>

        <div className="absolute inset-x-6 bottom-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C99A4A]">
              {pkg.highlight}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold tracking-wide text-[#F7F3EB] sm:text-3xl">
              {pkg.name}
            </h3>
          </div>

          <div className="rounded-2xl border border-[#E7C47D]/55 bg-[#080706]/90 px-4 py-2 text-right backdrop-blur-md">
            <span className="block text-[9px] uppercase tracking-[0.24em] text-[#B5AA98]">
              Special Offer
            </span>
            <span className="font-serif text-2xl font-bold tracking-wide text-gold-gradient sm:text-3xl">
              {pkg.price}
            </span>
          </div>
        </div>
      </div>

      {/* Included services list */}
      <div className="relative flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <p className="text-sm leading-relaxed text-[#B5AA98]">{pkg.subtitle}</p>

          <div className="my-5 h-px bg-gradient-to-r from-transparent via-[#C99A4A]/40 to-transparent" />

          <h4 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E7C47D]">
            Included Services
          </h4>

          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {pkg.services.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-[#C99A4A]/15 bg-[#080706]/70 px-3.5 py-2.5 text-sm text-[#F7F3EB]"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#C99A4A]/40 bg-[#C99A4A]/15 text-[#E7C47D]">
                  <Check className="h-3 w-3" />
                </span>
                <span>{item}</span>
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
          >
            Book Package
          </Button>
        </div>
      </div>
    </article>
  );
}
