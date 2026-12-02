import { SITE_CONFIG } from '../config/site.ts';
import type { AudioTrack, TemplateItem } from '../types/index.ts';

/**
 * Builds a properly URL-encoded WhatsApp redirect link.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encoded}`;
}

/**
 * Builds a pre-filled WhatsApp order message for a specific template
 * and optionally a selected custom soundtrack.
 */
export function buildTemplateOrderUrl(
  template: TemplateItem,
  selectedTrack?: AudioTrack | null
): string {
  const trackNote = selectedTrack
    ? ` with soundtrack "${selectedTrack.title}" (${selectedTrack.number})`
    : '';
  const message = `Hello ${SITE_CONFIG.brandName}! I would love to order Template ${template.number} — "${template.name}" (${template.style})${trackNote}. Please share pricing and next steps.`;
  return buildWhatsAppUrl(message);
}

/**
 * Builds a WhatsApp link for ordering with a specific soundtrack choice.
 */
export function buildTrackOrderUrl(track: AudioTrack): string {
  const message = `Hello ${SITE_CONFIG.brandName}! I liked the soundtrack "${track.title}" (${track.mood}) and want to use it for my wedding invitation video.`;
  return buildWhatsAppUrl(message);
}

/**
 * Direct E.164 tel: link for instant phone call redirect.
 */
export function buildPhoneCallUrl(): string {
  return SITE_CONFIG.phoneHref;
}

/**
 * Direct mailto: link with optional subject.
 */
export function buildEmailUrl(subject = 'Wedding Invitation Inquiry'): string {
  return `${SITE_CONFIG.emailHref}?subject=${encodeURIComponent(subject)}`;
}
