import { MessageCircle } from 'lucide-react';
import { Button } from './Button';
import { useWhatsApp } from '../../hooks/useWhatsApp';

/**
 * Dedicated WhatsApp CTA button with prefilled message support.
 */
export function WhatsAppButton({
  label = 'Book Your Appointment',
  message,
  variant = 'primary',
  size = 'md',
  className = '',
  showIcon = true,
}) {
  const { getUrl } = useWhatsApp();

  return (
    <Button
      href={getUrl(message)}
      variant={variant}
      size={size}
      icon={showIcon ? MessageCircle : undefined}
      iconPosition="left"
      className={className}
    >
      {label}
    </Button>
  );
}
