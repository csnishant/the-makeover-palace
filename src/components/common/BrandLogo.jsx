import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../../data/business';

/**
 * Luxury TMP monogram emblem + salon wordmark.
 */
export function BrandLogo({ compact = false, className = '' }) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-3 focus:outline-none ${className}`}
      aria-label={BUSINESS_INFO.fullName}
    >
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C99A4A]/50 bg-[#12100D] shadow-[0_0_24px_-8px_rgba(201,154,74,0.45)] transition-all duration-300 group-hover:border-[#E7C47D] group-hover:shadow-[0_0_28px_-6px_rgba(231,196,125,0.55)]">
        <div className="pointer-events-none absolute inset-1 rounded-full border border-[#C99A4A]/20" />
        <span className="font-serif text-base font-semibold tracking-[0.14em] text-gold-gradient">
          {BUSINESS_INFO.brandShort}
        </span>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-serif text-lg font-semibold tracking-[0.06em] text-[#F7F3EB] transition-colors group-hover:text-[#F5E6C5] sm:text-xl">
            THE MAKEOVER PALACE
          </span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.26em] text-[#C99A4A]">
            Family Salon &amp; Academy
          </span>
        </div>
      )}
    </Link>
  );
}
