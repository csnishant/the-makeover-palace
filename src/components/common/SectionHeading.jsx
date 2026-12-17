/**
 * Editorial luxury section heading with gold ornament divider.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <div
      className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : 'text-left'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#C99A4A] ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          <span className="h-px w-6 bg-[#C99A4A]/60" />
          <span>{eyebrow}</span>
          <span className="h-px w-6 bg-[#C99A4A]/60" />
        </div>
      )}

      <h2 className="font-serif text-3xl font-semibold leading-tight tracking-wide text-[#F7F3EB] sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-[#B5AA98] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
