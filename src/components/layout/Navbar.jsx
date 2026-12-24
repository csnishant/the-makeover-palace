import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, CalendarCheck } from "lucide-react";
import { Button } from "../common/Button";
import { useWhatsApp } from "../../hooks/useWhatsApp";
import { BUSINESS_INFO } from "../../data/business";
import logoImg from "../../assets/logo.jpg";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Packages", to: "/packages" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { getUrl } = useWhatsApp();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#C99A4A]/30 bg-[#080706]/95 shadow-[0_8px_30px_rgba(0,0,0,0.6)] backdrop-blur-md"
          : "border-b border-[#C99A4A]/15 bg-[#080706]/85 backdrop-blur-sm"
      }`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className="flex items-center gap-3 group"
          aria-label={BUSINESS_INFO.name}>
          <img
            src={logoImg}
            alt={`${BUSINESS_INFO.name} logo`}
            className="h-12 w-12 rounded-full  object-cover shadow-[0_0_18px_-4px_rgba(201,154,74,0.45)] transition-transform duration-200 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-serif text-base font-semibold tracking-wide text-[#F7F3EB] sm:text-lg">
              {BUSINESS_INFO.name}
            </span>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-[#E7C47D]">
              Beauty Beyond Trends
            </span>
          </div>
        </NavLink>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `relative py-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
                  isActive
                    ? "text-[#E7C47D]"
                    : "text-[#F7F3EB]/85 hover:text-[#F5E6C5]"
                }`
              }>
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-1 h-px bg-gradient-to-r from-transparent via-[#E7C47D] to-transparent" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            href={getUrl()}
            size="sm"
            variant="primary"
            icon={CalendarCheck}
            iconPosition="left">
            Book Appointment
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C99A4A]/40 bg-[#12100D] text-[#E7C47D] transition-colors hover:border-[#E7C47D] lg:hidden"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileOpen}>
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#C99A4A]/25 bg-[#080706]/98 px-4 pb-6 pt-4 backdrop-blur-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? "border border-[#C99A4A]/35 bg-[#12100D] text-[#E7C47D]"
                      : "text-[#F7F3EB]/85 hover:bg-[#12100D]/70 hover:text-[#F5E6C5]"
                  }`
                }>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 border-t border-[#C99A4A]/20 pt-4">
            <Button
              href={getUrl()}
              size="md"
              variant="primary"
              icon={CalendarCheck}
              iconPosition="left"
              className="w-full">
              Book Appointment
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
