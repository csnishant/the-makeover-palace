import { ArrowLeft } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/common/Button';
import { BUSINESS_INFO } from '../data/business';

export function NotFound() {
  return (
    <PageLayout
      title={`Page Not Found | ${BUSINESS_INFO.name}`}
      description="The requested page could not be found."
    >
      <section className="flex min-h-[65vh] items-center justify-center bg-[#080706] px-4 py-20 text-center">
        <div className="max-w-lg rounded-3xl border border-[#C99A4A]/35 bg-[#12100D] p-10">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C99A4A]">
            404
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#F7F3EB]">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#B5AA98]">
            The page you are looking for is unavailable. Return to The Makeover Palace homepage to explore our services and packages.
          </p>
          <div className="mt-7">
            <Button to="/" variant="primary" size="md" icon={ArrowLeft} iconPosition="left">
              Return Home
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
