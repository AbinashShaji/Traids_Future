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
  email: "contact@triadsfuture.com",
  phone: "", // To be confirmed with client before public release
  whatsapp: "", // To be confirmed with client before public release
  whatsappPrefilledMessage: "Hi Triads Future, I'm interested in your services. I'd like to discuss how you can help my business.",
  businessHours: "Monday – Friday, 9:00 AM – 6:00 PM IST",
  socials: {
    instagram: "",
    x: "",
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
  id: "instagram" | "x" | "whatsapp";
  label: string;
  /** Leave empty until the verified URL is approved. Empty entries render non-clickable. */
  url: string;
}

/**
 * Central configuration for Footer social channels (Instagram, X, WhatsApp).
 * Add verified live URLs here when available to activate clickable footer links automatically.
 */
export const footerSocials: readonly FooterSocialEntry[] = [
  {
    id: "instagram",
    label: "Instagram",
    url: settings.socials.instagram,
  },
  {
    id: "x",
    label: "X",
    url: settings.socials.x,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    url: settings.socials.whatsapp || (settings.whatsapp.replace(/[^0-9]/g, "")
      ? `https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(settings.whatsappPrefilledMessage)}`
      : ""),
  },
];
