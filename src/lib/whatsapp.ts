import { profile } from '../data/cv'

/** wa.me link that opens a chat with Jennifer and a prefilled message. */
export function whatsappUrl(message: string) {
  return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`
}
