import { Scissors, Sparkles, Phone } from "lucide-react";
import { BUSINESS_INFO } from "../../data/business";

export function MensGroomingPackageCard({ pkg, bookingPhone = "6263616505" }) {
  const cleanPhone = String(
    bookingPhone || BUSINESS_INFO?.phone || "6263616505",
  ).replace(/\D/g, "");
  const waNumber = cleanPhone.startsWith("91") ? cleanPhone : `91${cleanPhone}`;
  const waText = encodeURIComponent(
    `Hello ${BUSINESS_INFO?.name || "The Makeover Palace"}, I would like to book the Men's ${pkg.tier} (${pkg.priceLabel}).`,
  );

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[#C99A4A]/35 bg-[#12100D] p-6 sm:p-7 transition-colors hover:border-[#E7C47D]/75">
      <div>
        <div className="flex items-start justify-between gap-4 border-b border-[#C99A4A]/20 pb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C99A4A]/40 bg-[#1A1612] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E7C47D]">
              <Scissors className="h-3 w-3" />
              Men&apos;s Grooming
            </span>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F7F3EB] sm:text-3xl">
              {pkg.tier}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#B5AA98]">
              {pkg.tagline}
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-[#C99A4A]/45 bg-[#080706] px-4 py-2.5 text-right">
            <div className="font-serif text-2xl font-semibold text-[#E7C47D]">
              {pkg.currency}
              {pkg.price.toLocaleString("en-IN")}
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B5AA98]">
              Only
            </div>
          </div>
        </div>

        <ul className="mt-6 space-y-4">
          {pkg.services.map((item) => (
            <li key={item.name} className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A4A]" />
              <div>
                <p className="text-sm font-semibold text-[#F7F3EB]">
                  {item.name}
                </p>
                <p className="text-xs leading-relaxed text-[#B5AA98]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#C99A4A]/20 pt-5">
        <a
          href={`tel:${cleanPhone}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E7D8B8] hover:text-[#E7C47D]">
          <Phone className="h-3.5 w-3.5 text-[#C99A4A]" />
          {bookingPhone}
        </a>

        <a
          href={`https://wa.me/${waNumber}?text=${waText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-gradient-to-r from-[#C99A4A] via-[#E7C47D] to-[#C99A4A] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#080706] transition-opacity hover:opacity-95">
          Book Package
        </a>
      </div>
    </article>
  );
}
3