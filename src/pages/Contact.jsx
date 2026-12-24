import { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Instagram,
  MapPin,
  ArrowUpRight,
  Calendar,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { BUSINESS_INFO } from '../data/business';
import { SERVICES } from '../data/services';
import { SPECIAL_PACKAGES } from '../data/packages';
import { useWhatsApp } from '../hooks/useWhatsApp';
import { formatAppointmentMessage } from '../utils/whatsapp';

const INITIAL_FORM = {
  name: '',
  phone: '',
  service: '',
  date: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [error, setError] = useState('');
  const { submitEnquiry, getUrl } = useWhatsApp();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your name and phone number so we can assist you.');
      return;
    }

    const formatted = formatAppointmentMessage(form);
    setSubmittedUrl(getUrl(formatted));
    submitEnquiry(form);
  };

  return (
    <PageLayout
      title={`Contact & Appointment | ${BUSINESS_INFO.name}`}
      description="Book your appointment at The Makeover Palace Family Salon & Academy in Narmadapuram via WhatsApp, phone call, or visit 123 Itarsi Road."
    >
      {/* Header */}
      <section className="relative border-b border-[#C99A4A]/25 bg-[#12100D] py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,154,74,0.12)_0%,transparent_65%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Book & Visit"
            title="Contact & Appointments"
            subtitle="Reach out directly by phone or WhatsApp, or send your appointment request using the enquiry form below."
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#080706] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="card-luxury rounded-2xl p-6 sm:p-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C99A4A]">
                Salon Concierge
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#F7F3EB]">
                Visit The Makeover Palace
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B5AA98]">
                {BUSINESS_INFO.hours}. Walk-ins are welcome, and prior appointments are recommended for facials, packages, and bridal consultations.
              </p>

              <div className="my-6 h-px bg-gradient-to-r from-[#C99A4A]/40 to-transparent" />

              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C99A4A]/40 bg-[#12100D] text-[#E7C47D]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-[#B5AA98]">
                      Phone &amp; WhatsApp
                    </span>
                    <a
                      href={`tel:${BUSINESS_INFO.phone}`}
                      className="mt-0.5 block text-base font-medium text-[#F7F3EB] hover:text-[#E7C47D]"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C99A4A]/40 bg-[#12100D] text-[#E7C47D]">
                    <Instagram className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-[#B5AA98]">
                      Instagram
                    </span>
                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 text-base font-medium text-[#F7F3EB] hover:text-[#E7C47D]"
                    >
                      <span>{BUSINESS_INFO.instagramHandle}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#C99A4A]" />
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C99A4A]/40 bg-[#12100D] text-[#E7C47D]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-[#B5AA98]">
                      Address
                    </span>
                    <p className="mt-0.5 text-base leading-relaxed text-[#F7F3EB]">
                      {BUSINESS_INFO.shortAddress}
                    </p>
                  </div>
                </li>
              </ul>

              {/* Quick Action Buttons */}
              <div className="mt-8 flex flex-col gap-3">
                <Button
                  href={getUrl()}
                  variant="primary"
                  size="md"
                  icon={MessageCircle}
                  iconPosition="left"
                  className="w-full whitespace-nowrap"
                >
                  Chat on WhatsApp
                </Button>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Button
                    href={`tel:${BUSINESS_INFO.phone}`}
                    target="_self"
                    rel={undefined}
                    variant="secondary"
                    size="sm"
                    icon={Phone}
                    iconPosition="left"
                    className="w-full whitespace-nowrap py-3"
                  >
                    Call Now
                  </Button>
                  <Button
                    href={BUSINESS_INFO.googleMapsUrl}
                    variant="secondary"
                    size="sm"
                    icon={MapPin}
                    iconPosition="left"
                    className="w-full whitespace-nowrap py-3"
                  >
                    Directions
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Appointment Enquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="card-luxury rounded-2xl p-6 sm:p-9">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-[#E7C47D]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C99A4A]">
                  Instant WhatsApp Enquiry
                </span>
              </div>

              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#F7F3EB]">
                Book Your Appointment
              </h2>
              <p className="mt-2 text-sm text-[#B5AA98]">
                Fill in your preferred service and date below. Submitting opens WhatsApp with your details prefilled for quick confirmation.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-[#F5E6C5]"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-[#C99A4A]/35 bg-[#080706] px-4 py-3 text-sm text-[#F7F3EB] placeholder:text-[#B5AA98]/50 focus:border-[#E7C47D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-[#F5E6C5]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. 98XXXXXXXX"
                      className="w-full rounded-xl border border-[#C99A4A]/35 bg-[#080706] px-4 py-3 text-sm text-[#F7F3EB] placeholder:text-[#B5AA98]/50 focus:border-[#E7C47D] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="service"
                      className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-[#F5E6C5]"
                    >
                      Select Service
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#C99A4A]/35 bg-[#080706] px-4 py-3 text-sm text-[#F7F3EB] focus:border-[#E7C47D] focus:outline-none"
                    >
                      <option value="">General Consultation</option>
                      <optgroup label="Special Packages">
                        {SPECIAL_PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={`${pkg.name} (${pkg.price})`}>
                            {pkg.name} — {pkg.price}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Individual Services">
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.name}>
                            {svc.name}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="date"
                      className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-[#F5E6C5]"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#C99A4A]/35 bg-[#080706] px-4 py-3 text-sm text-[#F7F3EB] focus:border-[#E7C47D] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-[#F5E6C5]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share preferred timing, occasion details, or questions..."
                    className="w-full rounded-xl border border-[#C99A4A]/35 bg-[#080706] px-4 py-3 text-sm text-[#F7F3EB] placeholder:text-[#B5AA98]/50 focus:border-[#E7C47D] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="rounded-xl border border-red-500/35 bg-red-950/30 px-4 py-2.5 text-sm text-red-200">
                    {error}
                  </p>
                )}

                {submittedUrl && (
                  <div className="flex flex-col gap-2 rounded-xl border border-[#C99A4A]/45 bg-[#1A1612] p-4 text-sm text-[#F5E6C5]">
                    <div className="flex items-center gap-2 font-medium text-[#E7C47D]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>Your appointment message is ready on WhatsApp.</span>
                    </div>
                    <p className="text-xs text-[#B5AA98]">
                      If WhatsApp did not open automatically,{' '}
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#E7C47D] underline hover:text-[#F5E6C5]"
                      >
                        click here to send your booking details
                      </a>
                      .
                    </p>
                  </div>
                )}

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon={Send}
                    className="w-full sm:w-auto"
                  >
                    Send Enquiry via WhatsApp
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
