import { siteConfig } from "@/config/siteConfig";

/** Opens WhatsApp chat with Mahalakshmi, pre-filled with a short note. */
export function whatsappLink(message: string) {
  return `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function enquiryText(subject: string) {
  return `Hi Akka! I saw "${subject}" on your website and would love to know more.`;
}
