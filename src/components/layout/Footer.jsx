import { Link } from 'react-router-dom';
import { Phone, Instagram, MapPin, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { BUSINESS_INFO } from '../../data/business';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services & Packages', to: '/services' },
  { label: 'Special Packages', to: '/packages' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-[#C99A4A]/30 bg-[#080706]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <BrandLogo />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#B5AA98]">
              {BUSINESS_INFO.fullName} — {BUSINESS_INFO.locationSummary}
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#C99A4A]">
              {BUSINESS_INFO.hours}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold tracking-wider text-[#F5E6C5]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#B5AA98] transition-colors hover:text-[#E7C47D]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="font-serif text-lg font-semibold tracking-wider text-[#F5E6C5]">
              Visit &amp; Connect
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#B5AA98]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A4A]" />
                <div>
                  <p className="text-[#F7F3EB]">{BUSINESS_INFO.address}</p>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.14em] text-[#E7C47D] hover:text-[#F5E6C5]"
                  >
                    <span>Google Maps Directions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C99A4A]" />
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="text-[#F7F3EB] transition-colors hover:text-[#E7C47D]"
                >
                  {BUSINESS_INFO.phoneFormatted}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Instagram className="h-4 w-4 shrink-0 text-[#C99A4A]" />
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F7F3EB] transition-colors hover:text-[#E7C47D]"
                >
                  {BUSINESS_INFO.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#C99A4A]/20 pt-6 text-center text-xs text-[#B5AA98] sm:flex-row sm:text-left">
          <p>{BUSINESS_INFO.copyright}</p>
          <p className="tracking-[0.14em] text-[#C99A4A]/90 uppercase">
            Beauty That Defines You
          </p>
        </div>
      </div>
    </footer>
  );
}
