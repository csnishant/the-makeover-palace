import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-gradient-to-r from-[#C99A4A] via-[#E7C47D] to-[#C99A4A] text-[#080706] font-semibold shadow-[0_10px_30px_-10px_rgba(201,154,74,0.55)] hover:shadow-[0_14px_34px_-8px_rgba(231,196,125,0.65)] hover:brightness-105',
  secondary:
    'border border-[#C99A4A]/50 bg-[#12100D]/80 text-[#F5E6C5] hover:border-[#E7C47D] hover:bg-[#1A1612] hover:text-[#F7F3EB]',
  ghost:
    'text-[#E7C47D] hover:text-[#F5E6C5] hover:bg-[#C99A4A]/10',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-xs tracking-[0.14em]',
  md: 'px-6 py-3 text-xs sm:text-sm tracking-[0.14em]',
  lg: 'px-7 py-3.5 text-sm tracking-[0.16em]',
};

/**
 * Reusable luxury CTA button supporting <button>, React Router <Link>, or external <a>.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  target,
  rel,
  className = '',
  icon: Icon,
  iconPosition = 'right',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2.5 rounded-full uppercase transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C47D]/70 disabled:opacity-50 disabled:pointer-events-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="h-4 w-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="h-4 w-4 shrink-0" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={target || '_blank'}
        rel={rel || 'noopener noreferrer'}
        className={classes}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
