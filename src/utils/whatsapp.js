import { BUSINESS_INFO } from '../data/business';

/**
 * Generates a properly encoded WhatsApp click-to-chat URL.
 * @param {string} message - Custom message to prefill in WhatsApp.
 * @returns {string} Full wa.me URL.
 */
export function buildWhatsAppUrl(message) {
  const defaultMessage = `Hello ${BUSINESS_INFO.name}, I would like to book an appointment. Please share available slots.`;
  const text = encodeURIComponent(message || defaultMessage);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`;
}

/**
 * Formats an appointment enquiry form submission into a clean WhatsApp message.
 */
export function formatAppointmentMessage({ name, phone, service, date, message }) {
  const lines = [
    `*New Appointment Enquiry — ${BUSINESS_INFO.name}*`,
    '',
    `*Name:* ${name || 'Not provided'}`,
    `*Phone:* ${phone || 'Not provided'}`,
    `*Service / Package:* ${service || 'General Consultation'}`,
    `*Preferred Date:* ${date || 'Flexible'}`,
  ];

  if (message && message.trim()) {
    lines.push(`*Notes:* ${message.trim()}`);
  }

  lines.push('', 'Kindly confirm availability. Thank you!');
  return lines.join('\n');
}

/**
 * Formats a quick service or package booking message.
 */
export function formatServiceBookingMessage(itemName, categoryOrPrice) {
  const detail = categoryOrPrice ? ` (${categoryOrPrice})` : '';
  return `Hello ${BUSINESS_INFO.name}, I would like to book *${itemName}*${detail}. Please share available appointment timings and details.`;
}

/**
 * Opens WhatsApp in a new tab safely.
 */
export function openWhatsApp(message) {
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}
