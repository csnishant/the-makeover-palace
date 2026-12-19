import { useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { SectionHeading } from "../components/common/SectionHeading";
import { ServiceCard } from "../components/common/ServiceCard";
import { PackageCard } from "../components/common/PackageCard";
import { CouponCard } from "../components/common/CouponCard";
import { CouponRedemptionForm } from "../components/common/CouponRedemptionForm";
import { AppointmentCTA } from "../components/common/AppointmentCTA";
import { SERVICE_CATEGORIES, SERVICES } from "../data/services";
import { SPECIAL_PACKAGES } from "../data/packages";
import { COUPON_ITEMS, COUPON_TERMS } from "../data/coupons";
import { BUSINESS_INFO } from "../data/business";

export function Services({ initialCategory = "all" }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const queryCategory = searchParams.get("category");
  const activeCategory = queryCategory || initialCategory || "all";

  const handleCategoryChange = (categoryId) => {
    if (initialCategory !== "all" && categoryId !== initialCategory) {
      navigate(
        categoryId === "all" ? "/services" : `/services?category=${categoryId}`,
      );
      return;
    }

    if (categoryId === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
    }
  };

  const visibleCategories = useMemo(() => {
    if (activeCategory === "all") {
      return SERVICE_CATEGORIES;
    }
    return SERVICE_CATEGORIES.filter((cat) => cat.id === activeCategory);
  }, [activeCategory]);

  return (
    <PageLayout
      title={`Services & Packages | ${BUSINESS_INFO.name}`}
      description="Explore category-wise skin facials, hair care, bridal makeup, waxing & body care, beauty coupons, and exclusive packages at The Makeover Palace in Narmadapuram.">
      {/* Page Hero */}
      <section className="relative border-b border-[#C99A4A]/25 bg-[#12100D] py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,154,74,0.12)_0%,transparent_65%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Service Menu"
            title="Services & Signature Packages"
            subtitle="Every category is thoughtfully curated so you can select individual salon rituals, redeem beauty coupons, or choose one of our all-inclusive beauty packages."
          />

          {/* Category Filter Navigation */}
          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Service Categories">
            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                activeCategory === "all"
                  ? "bg-gradient-to-r from-[#C99A4A] via-[#E7C47D] to-[#C99A4A] text-[#080706] shadow-[0_8px_24px_-8px_rgba(201,154,74,0.55)]"
                  : "border border-[#C99A4A]/35 bg-[#080706] text-[#F5E6C5] hover:border-[#E7C47D]"
              }`}>
              All Categories
            </button>

            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategoryChange(category.id)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-r from-[#C99A4A] via-[#E7C47D] to-[#C99A4A] text-[#080706] shadow-[0_8px_24px_-8px_rgba(201,154,74,0.55)]"
                      : "border border-[#C99A4A]/35 bg-[#080706] text-[#F5E6C5] hover:border-[#E7C47D]"
                  }`}>
                  {category.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Category-wise Service Sections */}
      <section className="bg-[#080706] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {visibleCategories.map((category) => {
            const isPackagesCategory = category.id === "special-packages";
            const isCouponsCategory = category.id === "coupons";
            const categoryServices = SERVICES.filter(
              (service) => service.categoryId === category.id,
            );

            return (
              <div key={category.id} id={category.id} className="scroll-mt-24">
                <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#C99A4A]/25 pb-6 md:flex-row md:items-end">
                  <div>
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C99A4A]">
                      <span>Category {category.number}</span>
                    </span>
                    <h2 className="mt-2 font-serif text-3xl font-semibold tracking-wide text-[#F7F3EB] sm:text-4xl">
                      {category.name}
                    </h2>
                  </div>
                  <p className="max-w-xl text-sm leading-relaxed text-[#B5AA98]">
                    {category.description}
                  </p>
                </div>

                {isPackagesCategory ? (
                  <div className="grid gap-8 lg:grid-cols-2">
                    {SPECIAL_PACKAGES.map((pkg) => (
                      <PackageCard key={pkg.id} pkg={pkg} />
                    ))}
                  </div>
                ) : isCouponsCategory ? (
                  <div className="space-y-10">
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                      {COUPON_ITEMS.map((coupon) => (
                        <CouponCard key={coupon.id} coupon={coupon} />
                      ))}
                    </div>

                    {/* Redemption Form & Terms */}
                    <div className="grid gap-6 lg:grid-cols-2">
                      <CouponRedemptionForm />

                      <div className="rounded-2xl border border-[#C99A4A]/30 bg-[#12100D] p-6">
                        <h3 className="font-serif text-xl font-semibold text-[#F7F3EB]">
                          Terms &amp; Conditions
                        </h3>
                        <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#B5AA98]">
                          {COUPON_TERMS.map((term) => (
                            <li key={term} className="flex items-start gap-2.5">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C99A4A]" />
                              <span>{term}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {categoryServices.map((service) => (
                      <ServiceCard
                        key={service.id}
                        service={service}
                        categoryName={category.shortLabel}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* Custom Consultation Note */}
          <div className="rounded-2xl border border-[#C99A4A]/30 bg-[#12100D] p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C99A4A]/45 bg-[#1A1612] text-[#E7C47D]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#F7F3EB]">
                    Looking for a Personalized Combination?
                  </h3>
                  <p className="mt-1 text-sm text-[#B5AA98]">
                    Individual service pricing is shared upon enquiry based on
                    hair length, skin needs, and occasion preferences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </PageLayout>
  );
}
