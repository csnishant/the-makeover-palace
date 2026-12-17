import { useCallback } from 'react';
import {
  buildWhatsAppUrl,
  formatAppointmentMessage,
  formatServiceBookingMessage,
  openWhatsApp,
} from '../utils/whatsapp';

/**
 * Hook encapsulating WhatsApp booking actions for future replacement
 * with backend booking / automated WhatsApp notifications in Phase 2 & 3.
 */
export function useWhatsApp() {
  const bookGeneral = useCallback((customMessage) => {
    openWhatsApp(customMessage);
  }, []);

  const bookService = useCallback((serviceName, detail) => {
    const message = formatServiceBookingMessage(serviceName, detail);
    openWhatsApp(message);
  }, []);

  const submitEnquiry = useCallback((formValues) => {
    const message = formatAppointmentMessage(formValues);
    openWhatsApp(message);
  }, []);

  const getUrl = useCallback((message) => buildWhatsAppUrl(message), []);

  return {
    bookGeneral,
    bookService,
    submitEnquiry,
    getUrl,
  };
}
