import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Featured category card with editorial photography and Explore Services link.
 */
export function CategoryCard({ category }) {
  return (
    <Link
      to={`/services?category=${category.serviceCategoryId}`}
      className="card-luxury group relative flex flex-col overflow-hidden rounded-2xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#12100D]">
        <img
          src={category.image}
          alt={category.imageAlt || category.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080706] via-[#080706]/35 to-transparent" />
        <div className="pointer-events-none absolute inset-x-4 bottom-4 h-px bg-gradient-to-r from-[#C99A4A]/70 via-[#E7C47D]/40 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-serif text-2xl font-semibold tracking-wide text-[#F7F3EB] transition-colors group-hover:text-[#E7C47D]">
            {category.name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#B5AA98]">
            {category.description}
          </p>
        </div>

        <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C99A4A] transition-colors group-hover:text-[#F5E6C5]">
          <span>Explore Services</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
