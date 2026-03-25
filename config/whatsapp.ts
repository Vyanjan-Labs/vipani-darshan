/**
 * WhatsApp deep-link message templates (encode at call site).
 */
export function buildWhatsappListingMessage(listingTitle: string): string {
  return `Hi, I saw your listing "${listingTitle}" on Vipani`;
}
