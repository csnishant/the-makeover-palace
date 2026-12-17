import { MessageCircle } from 'lucide-react';
import { Button } from './Button';
import { useWhatsApp } from '../../hooks/useWhatsApp';

/**
 * Reusable individual service card.
 * Reads all details dynamically from services data.
 */
export function ServiceCard({ service, categoryName }) {
  const { getUrl } = useWhatsApp();

  const bookingMessage = `Hello The Makeover Palace, I would like to book *${service.name}*${
    categoryName ? ` (${categoryName})` : ''
  }. Please share pricing and available appointment timings.`;

  return (
    <article className="card-luxury group flex flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#12100D]">
        <img
          src={service.image}
          alt={service.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080706]/90 via-[#080706]/25 to-transparent" />
        {categoryName && (
          <span className="absolute left-4 top-4 rounded-full border border-[#C99A4A]/45 bg-[#080706]/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#E7C47D] backdrop-blur-sm">
            {categoryName}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="font-serif text-2xl font-semibold tracking-wide text-[#F7F3EB] transition-colors group-hover:text-[#F5E6C5]">
            {service.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#B5AA98]">
            {service.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#C99A4A]/20 pt-4">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B5AA98]">
              Pricing
            </span>
            <span className="font-serif text-base font-semibold tracking-wide text-[#E7C47D]">
              {service.price}
            </span>
          </div>

          <Button
            href={getUrl(bookingMessage)}
            variant="secondary"
            size="sm"
            icon={MessageCircle}
            iconPosition="left"
          >
            Book Now
          </Button>
        </div>
      </div>
    </article>
  );
}
