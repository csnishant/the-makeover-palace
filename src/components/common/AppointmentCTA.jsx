import { WhatsAppButton } from './WhatsAppButton';
import { Button } from './Button';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';

/**
 * Reusable bottom Appointment CTA banner linking directly to WhatsApp.
 */
export function AppointmentCTA({
  heading = 'Your Beauty Journey Starts Here',
  subtext = 'Reserve your preferred slot for skincare, hair styling, bridal makeovers, or signature packages with our specialists in Narmadapuram.',
}) {
  return (
    <section className="relative overflow-hidden border-t border-[#C99A4A]/25 bg-[#12100D] py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,74,0.14)_0%,transparent_65%)]" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-4 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C99A4A]">
          <span className="h-px w-8 bg-[#C99A4A]/60" />
          <span>The Makeover Palace</span>
          <span className="h-px w-8 bg-[#C99A4A]/60" />
        </div>

        <h2 className="font-serif text-3xl font-semibold tracking-wide text-[#F7F3EB] sm:text-5xl">
          {heading}
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#B5AA98] sm:text-base">
          {subtext}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <WhatsAppButton
            label="Book Your Appointment"
            size="lg"
            variant="primary"
          />
          <Button
            href={`tel:${BUSINESS_INFO.phone}`}
            target="_self"
            rel={undefined}
            size="lg"
            variant="secondary"
            icon={Phone}
            iconPosition="left"
          >
            Call {BUSINESS_INFO.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}
