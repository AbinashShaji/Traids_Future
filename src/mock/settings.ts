/**
 * FILE: src/mock/settings.ts
 *
 * Global business and contact settings for Triads Future.
 * Source of truth: Triads_Future_Website_Content_Development_Brief.pdf
 */

export const settings = {
  siteName: "Triads Future",
  category: "Digital Marketing, Creative Services, Web Development & Smart Automation",
  tagline: "Build your brand. Grow your business.",
  positioning:
    "Triads Future is a digital growth partner helping businesses build stronger brands, reach the right audience and turn digital attention into meaningful business opportunities. We combine strategy, creative content, marketing, web experiences and practical technology to support growth.",
  description:
    "A digital marketing and creative agency helping businesses grow through strategy, content, branding, web development and smart automation.",
  location: "Thiruvananthapuram, Kerala, India",
  address: "Triads Future, NH Bypass Road, Muttathara, Thiruvananthapuram, Keralam 695008",
  addressLines: [
    "Triads Future, NH Bypass Road",
    "Muttathara, Thiruvananthapuram",
    "Keralam 695008",
  ] as readonly string[],
  mapQuery: "Triads Future, NH Bypass Road, Muttathara, Thiruvananthapuram, Kerala 695008",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Triads+Future%2C+NH+Bypass+Road%2C+Muttathara%2C+Thiruvananthapuram%2C+Kerala+695008",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Triads+Future,+NH+Bypass+Road,+Muttathara,+Thiruvananthapuram,+Kerala+695008&t=&z=16&ie=UTF8&iwloc=&output=embed",
  email: "info@triadsfuture.com",
  phone: "91886 10273",
  phoneHref: "tel:+919188610273",
  secondaryPhone: "+91 82819 59472",
  secondaryPhoneHref: "tel:+918281959472",
  whatsapp: "919188610273",
  whatsappHref: "https://wa.me/919188610273",
  whatsappPrefilledMessage: "Hi Triads Future, I'm interested in your services. I'd like to discuss how you can help my business.",
  businessHours: "Monday – Friday, 9:00 AM – 6:00 PM IST",
  socials: {
    instagram:
      "https://www.instagram.com/triadsfuture?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==",
    whatsapp: "",
  },
  seo: {
    defaultTitle: "Triads Future | Digital Marketing & Creative Growth Agency in Kerala",
    defaultDescription:
      "Triads Future helps businesses grow through digital marketing, social media, branding, content, website development, lead generation and automation solutions.",
    ogImage: "/static/og-default.jpg",
    keywords: [
      "digital marketing agency Kerala",
      "digital marketing agency Thiruvananthapuram",
      "digital marketing agency Trivandrum",
      "social media marketing Kerala",
      "SEO services Kerala",
      "performance marketing Kerala",
      "website development Trivandrum",
      "branding agency Kerala",
      "business video production Kerala",
      "lead generation services Kerala",
      "business automation services Kerala",
    ],
  },
};

export interface FooterSocialEntry {
  id: "instagram" | "whatsapp";
  label: string;
  /** Leave empty until the verified URL is approved. Empty entries render non-clickable. */
  url: string;
}

/**
 * Builds the official Triads Future WhatsApp URL from the shared configuration,
 * preserving URL-encoded message text when provided.
 */
export function getWhatsAppUrl(
  message: string = settings.whatsappPrefilledMessage
): string {
  const cleanNumber = settings.whatsapp.replace(/[^0-9]/g, "");
  const baseUrl = cleanNumber ? `https://wa.me/${cleanNumber}` : settings.whatsappHref;
  const trimmedMessage = message.trim();
  return trimmedMessage
    ? `${baseUrl}?text=${encodeURIComponent(trimmedMessage)}`
    : baseUrl;
}

/**
 * Central configuration for Footer social channels (Instagram, WhatsApp).
 * Add verified live URLs here when available to activate clickable footer links automatically.
 */
export const footerSocials: readonly FooterSocialEntry[] = [
  {
    id: "instagram",
    label: "Instagram",
    url: settings.socials.instagram,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    url: settings.socials.whatsapp || (settings.whatsapp.replace(/[^0-9]/g, "") ? getWhatsAppUrl() : ""),
  },
];
