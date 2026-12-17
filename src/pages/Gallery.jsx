import { useState, useEffect, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { SectionHeading } from '../components/common/SectionHeading';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';
import { BUSINESS_INFO } from '../data/business';

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem =
    activeIndex !== null && filteredItems[activeIndex]
      ? filteredItems[activeIndex]
      : null;

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filteredItems.length]);

  const handleFilterChange = (category) => {
    setSelectedCategory(category);
    setActiveIndex(null);
  };

  return (
    <PageLayout
      title={`Gallery | ${BUSINESS_INFO.name}`}
      description="Explore hair styling, bridal makeup, facial rituals, beauty treatments, and salon interior highlights at The Makeover Palace."
    >
      {/* Header + Filters */}
      <section className="relative border-b border-[#C99A4A]/25 bg-[#12100D] py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,154,74,0.12)_0%,transparent_65%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Portfolio & Studio"
            title="Salon Gallery"
            subtitle="Browse curated looks across hair, makeup, facials, beauty treatments, and our studio space."
          />

          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Gallery Categories"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleFilterChange(category)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#C99A4A] via-[#E7C47D] to-[#C99A4A] text-[#080706] shadow-[0_8px_24px_-8px_rgba(201,154,74,0.55)]'
                      : 'border border-[#C99A4A]/35 bg-[#080706] text-[#F5E6C5] hover:border-[#E7C47D]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="bg-[#080706] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {filteredItems.map((item, idx) => (
              <figure
                key={item.id}
                className="card-luxury group relative break-inside-avoid overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C47D]"
                  aria-label={`Preview ${item.title}`}
                >
                  <div className="relative overflow-hidden bg-[#12100D]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                        item.aspect === 'portrait'
                          ? 'aspect-[3/4]'
                          : item.aspect === 'square'
                          ? 'aspect-square'
                          : 'aspect-[4/3]'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080706]/90 via-[#080706]/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />

                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#C99A4A]/45 bg-[#080706]/75 text-[#E7C47D] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>

                    <figcaption className="absolute inset-x-5 bottom-4">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E7C47D]">
                        {item.category}
                      </span>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-[#F7F3EB]">
                        {item.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[#B5AA98]">
                        {item.caption}
                      </p>
                    </figcaption>
                  </div>
                </button>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Preview Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080706]/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#C99A4A]/45 bg-[#12100D] shadow-[0_25px_70px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#C99A4A]/50 bg-[#080706]/85 text-[#F5E6C5] transition-colors hover:border-[#E7C47D] hover:text-[#E7C47D] cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) =>
                        (prev - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C99A4A]/50 bg-[#080706]/85 text-[#F5E6C5] transition-colors hover:border-[#E7C47D] cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % filteredItems.length)
                  }
                  className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C99A4A]/50 bg-[#080706]/85 text-[#F5E6C5] transition-colors hover:border-[#E7C47D] cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div className="max-h-[72vh] overflow-hidden bg-[#080706]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="mx-auto max-h-[72vh] w-full object-contain"
              />
            </div>

            <div className="border-t border-[#C99A4A]/25 px-6 py-5 sm:px-8">
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C99A4A]">
                {activeItem.category}
              </span>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F7F3EB]">
                {activeItem.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#B5AA98]">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      <AppointmentCTA />
    </PageLayout>
  );
}
