import { useState } from "react";
import { TicketPercent, Send, CheckCircle2 } from "lucide-react";
import { COUPON_ITEMS } from "../../data/coupons";
import { BUSINESS_INFO } from "../../data/business";

const INITIAL_FORM = {
  clientName: "",
  contactNo: "",
  couponNo: "",
  selectedCouponId: COUPON_ITEMS[0]?.id || "",
  validFrom: "",
  validTill: "",
};

export function CouponRedemptionForm({
  whatsappNumber = BUSINESS_INFO?.whatsapp || "916263616505",
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanPhone = form.contactNo.replace(/\D/g, "");
    if (
      !form.clientName.trim() ||
      cleanPhone.length < 10 ||
      !form.couponNo.trim()
    ) {
      setError(
        "Please enter Client Name, valid 10-digit Contact No., and Coupon No.",
      );
      return;
    }

    if (form.validFrom && form.validTill && form.validTill < form.validFrom) {
      setError("Valid Till date cannot be earlier than Valid From date.");
      return;
    }

    const selectedCoupon = COUPON_ITEMS.find(
      (item) => item.id === form.selectedCouponId,
    );
    const salonName =
      BUSINESS_INFO?.name || "The Makeover Palace, Narmadapuram";
    const targetWa = String(whatsappNumber).replace(/\D/g, "");

    const messageLines = [
      `Hello ${salonName}, I would like to redeem my coupon:`,
      `• Client Name: ${form.clientName.trim()}`,
      `• Contact No.: ${form.contactNo.trim()}`,
      `• Coupon No.: ${form.couponNo.trim()}`,
      selectedCoupon ? `• Coupon Type: ${selectedCoupon.title}` : null,
      `• Valid From: ${form.validFrom || "Not specified"}`,
      `• Valid Till: ${form.validTill || "Not specified"}`,
    ].filter(Boolean);

    const waUrl = `https://wa.me/${targetWa}?text=${encodeURIComponent(messageLines.join("\n"))}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <div className="rounded-2xl border border-[#C99A4A]/30 bg-[#12100D] p-6">
      <div className="flex items-center gap-2.5 text-[#E7C47D]">
        <TicketPercent className="h-5 w-5" />
        <h3 className="font-serif text-xl font-semibold text-[#F7F3EB]">
          Client Details Required at Redemption
        </h3>
      </div>
      <p className="mt-1.5 text-xs text-[#B5AA98]">
        Fill in your coupon details to send a redemption request directly to
        WhatsApp.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="coupon-client-name"
              className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E7D8B8]">
              Client Name *
            </label>
            <input
              id="coupon-client-name"
              name="clientName"
              type="text"
              required
              value={form.clientName}
              onChange={handleChange}
              placeholder="Enter full name"
              className="mt-1.5 w-full rounded-xl border border-[#C99A4A]/25 bg-[#080706] px-4 py-2.5 text-sm text-[#F7F3EB] placeholder-[#7D7365] focus:border-[#E7C47D] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="coupon-contact-no"
              className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E7D8B8]">
              Contact No. *
            </label>
            <input
              id="coupon-contact-no"
              name="contactNo"
              type="tel"
              required
              value={form.contactNo}
              onChange={handleChange}
              placeholder="10-digit mobile number"
              className="mt-1.5 w-full rounded-xl border border-[#C99A4A]/25 bg-[#080706] px-4 py-2.5 text-sm text-[#F7F3EB] placeholder-[#7D7365] focus:border-[#E7C47D] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="coupon-no"
              className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E7D8B8]">
              Coupon No. *
            </label>
            <input
              id="coupon-no"
              name="couponNo"
              type="text"
              required
              value={form.couponNo}
              onChange={handleChange}
              placeholder="e.g. TMP-2026-045"
              className="mt-1.5 w-full rounded-xl border border-[#C99A4A]/25 bg-[#080706] px-4 py-2.5 text-sm text-[#F7F3EB] placeholder-[#7D7365] focus:border-[#E7C47D] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="coupon-type"
              className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E7D8B8]">
              Coupon / Pass
            </label>
            <select
              id="coupon-type"
              name="selectedCouponId"
              value={form.selectedCouponId}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-[#C99A4A]/25 bg-[#080706] px-4 py-2.5 text-sm text-[#F7F3EB] focus:border-[#E7C47D] focus:outline-none">
              {COUPON_ITEMS.map((coupon) => (
                <option key={coupon.id} value={coupon.id}>
                  {coupon.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="coupon-valid-from"
              className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E7D8B8]">
              Valid From
            </label>
            <input
              id="coupon-valid-from"
              name="validFrom"
              type="date"
              value={form.validFrom}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-[#C99A4A]/25 bg-[#080706] px-4 py-2.5 text-sm text-[#F7F3EB] focus:border-[#E7C47D] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="coupon-valid-till"
              className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E7D8B8]">
              Valid Till
            </label>
            <input
              id="coupon-valid-till"
              name="validTill"
              type="date"
              value={form.validTill}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-[#C99A4A]/25 bg-[#080706] px-4 py-2.5 text-sm text-[#F7F3EB] focus:border-[#E7C47D] focus:outline-none"
            />
          </div>
        </div>

        {error && <p className="text-xs text-red-400">{error}</p>}

        {submitted && !error && (
          <div className="flex items-center gap-2 rounded-xl border border-[#C99A4A]/35 bg-[#1A1612] px-3.5 py-2.5 text-xs text-[#E7C47D]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              WhatsApp chat prepared with your coupon redemption details.
            </span>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C99A4A] via-[#E7C47D] to-[#C99A4A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#080706] transition-opacity hover:opacity-95 cursor-pointer">
          <Send className="h-4 w-4" />
          Send Details on WhatsApp
        </button>
      </form>
    </div>
  );
}
