/**
 * FILE: src/mock/navigation.ts
 *
 * Navigation menu links for Desktop, Tablet, Mobile and Footer.
 * Aligned with Triads_Future_Website_Content_Development_Brief.pdf (Section 02 & 13)
 * Suggested navigation: Home | About | Services | Work | Insights | Contact.
 */

export interface NavItem {
  label: string;
  href: string;
}

// Menu items shown on desktop screens.
export const desktopNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/solutions" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];

// Menu items shown on tablet screens.
export const tabletNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/solutions" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

// Menu items shown on mobile phone screens.
export const mobileNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/solutions" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

// Primary links rendered inside the mobile navigation drawer (Book a Strategy Call CTA covers /contact).
export const mobileDrawerNav: NavItem[] = mobileNav.filter((item) => item.href !== "/contact");

// Menu items shown in the footer layout.
export const footerNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/solutions" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

// Legal agreement links.
export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];
