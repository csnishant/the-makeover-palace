export function CouponCard({ coupon }) {
  const tags = coupon.includes || coupon.highlights || [];

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[#C99A4A]/30 bg-[#12100D] p-6 transition-colors hover:border-[#E7C47D]/70">
      <div>
        <span className="inline-block rounded-full border border-[#C99A4A]/40 bg-[#1A1612] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E7C47D]">
          {coupon.badge}
        </span>

        <h3 className="mt-4 font-serif text-2xl font-semibold text-[#F7F3EB]">
          {coupon.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-[#C99A4A]">
          {coupon.valueText}
        </p>

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((item) => (
              <span
                key={item}
                className="rounded-md border border-[#C99A4A]/20 bg-[#080706] px-2.5 py-1 text-xs text-[#E7D8B8]">
                {item}
              </span>
            ))}
          </div>
        )}
      </div>

      <p className="mt-6 border-t border-[#C99A4A]/15 pt-4 text-xs text-[#B5AA98]">
        {coupon.note}
      </p>
    </article>
  );
}
