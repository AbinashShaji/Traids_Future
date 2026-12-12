/**
 * FILE: src/mock/solutions.ts
 *
 * 9 Core Service Categories offered by Triads Future.
 * Source of truth: Triads_Future_Website_Content_Development_Brief.pdf (Section 05)
 */

export interface Solution {
  id: string;
  title: string;
  tagline: string;
  description: string;
  businessValue: string;
  services: string[];
  idealFor: string;
  ctaText: string;
  icon: string;
}

export const solutions: Solution[] = [
  {
    id: "digital-marketing-strategy",
    title: "Digital Marketing Strategy",
    tagline: "Marketing built around your business goals.",
    description:
      "We build clear marketing plans uniting your brand, audience, and campaign goals.",
    businessValue:
      "Cuts wasted spend by focusing your channels on qualified business enquiries.",
    services: [
      "Marketing strategy development",
      "Audience research & persona mapping",
      "Channel & campaign planning",
      "Content direction & themes",
      "Marketing review & audits",
      "Performance reporting & KPIs",
    ],
    idealFor: "Businesses seeking a structured plan instead of disconnected activities.",
    ctaText: "Build My Marketing Plan",
    icon: "Compass",
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing & Management",
    tagline: "Make your social presence purposeful and consistent.",
    description:
      "We plan, create, and manage purposeful social content across Instagram, LinkedIn, and Facebook.",
    businessValue:
      "Builds steady brand trust and keeps your audience engaged without daily effort from your team.",
    services: [
      "Platform strategy (Instagram, LinkedIn, Facebook)",
      "Monthly content calendar planning",
      "Creative graphic design & carousel posts",
      "Compelling captions & copywriting",
      "Reels & short-form video concepts",
      "Publishing coordination & community support",
    ],
    idealFor: "Brands wanting a consistent social presence without managing it in-house.",
    ctaText: "Improve My Social Media",
    icon: "Users",
  },
  {
    id: "performance-advertising",
    title: "Performance Advertising",
    tagline: "Reach the right audience. Turn attention into action.",
    description:
      "We plan, launch, and optimize targeted Meta and Google ad campaigns focused on conversions.",
    businessValue:
      "Drives qualified enquiries faster, with transparent separation between ad spend and management.",
    services: [
      "Campaign strategy & audience targeting",
      "Creative ad direction & visual assets",
      "Meta (Facebook & Instagram) advertising",
      "Google Ads & search campaigns",
      "Budget pacing & landing-page alignment",
      "Campaign monitoring & transparent reporting",
    ],
    idealFor: "Businesses ready to generate leads and measurable returns from paid ads.",
    ctaText: "Discuss My Ad Campaign",
    icon: "Target",
  },
  {
    id: "search-engine-optimization",
    title: "Search Engine Optimization (SEO)",
    tagline: "Help customers find your business when they search.",
    description:
      "We strengthen search visibility through keyword mapping, on-page structure, and technical improvements.",
    businessValue:
      "Helps local and regional customers find your business organically over time.",
    services: [
      "Keyword research & search intent mapping",
      "On-page SEO & structural optimization",
      "Page titles & meta descriptions",
      "Content recommendations & copywriting",
      "Local SEO & Google Business Profile optimization",
      "Technical audit recommendations & reporting",
    ],
    idealFor: "Companies wanting steady search demand without relying only on paid clicks.",
    ctaText: "Improve My Search Visibility",
    icon: "Search",
  },
  {
    id: "content-marketing-video",
    title: "Content Marketing & Video Production",
    tagline: "Content that tells your story and gives people a reason to care.",
    description:
      "We plan and produce brand videos, reels, and clear copy tailored for digital platforms.",
    businessValue:
      "Shows your products and craftsmanship clearly so audiences connect with your brand.",
    services: [
      "Content strategy & narrative planning",
      "Persuasive copywriting & article drafting",
      "Reels & short-form video concepts",
      "Scriptwriting & shoot coordination",
      "Video editing & visual post-production",
      "Multi-platform creative adaptations",
    ],
    idealFor: "Businesses needing reels, product showcases, or clear storytelling.",
    ctaText: "Create My Content Plan",
    icon: "Video",
  },
  {
    id: "branding-creative-design",
    title: "Branding & Creative Design",
    tagline: "Build a brand people recognize—and remember.",
    description:
      "We shape visual identities, logos, and brand systems so your business looks distinctive everywhere.",
    businessValue:
      "Builds immediate recognition and earns stronger trust from prospective customers.",
    services: [
      "Brand direction & visual strategy",
      "Logo design & brand mark creation",
      "Color palette & typography guidance",
      "Brand collateral & marketing guidelines",
      "Social media templates & digital assets",
      "Campaign graphics & promotional materials",
    ],
    idealFor: "New ventures launching cleanly or established brands updating their look.",
    ctaText: "Build My Brand",
    icon: "Palette",
  },
  {
    id: "website-design-development",
    title: "Website Design & Development",
    tagline: "A website that represents your business and supports action.",
    description:
      "We design and build fast, responsive websites structured to guide visitors toward enquiries.",
    businessValue:
      "Turns your website into a reliable digital storefront that builds trust 24/7.",
    services: [
      "Website planning & sitemap architecture",
      "UI/UX wireframing & responsive design",
      "Modern frontend development (Next.js & Tailwind)",
      "Conversion-focused landing pages",
      "Lead capture forms & WhatsApp action integration",
      "Basic on-page SEO, speed testing & launch support",
    ],
    idealFor: "Businesses needing a modern, fast website that turns visits into leads.",
    ctaText: "Start My Website",
    icon: "Monitor",
  },
  {
    id: "lead-generation-business-development",
    title: "Lead Generation & Business Development",
    tagline: "Turn interest into a structured opportunity.",
    description:
      "We organize lead capture paths, landing offers, and follow-up flows from first click to enquiry.",
    businessValue:
      "Prevents lost enquiries and creates a repeatable path from interest to conversation.",
    services: [
      "Lead generation strategy & funnel mapping",
      "Offer formulation & CTA planning",
      "High-converting landing page recommendations",
      "Lead capture forms & routing setup",
      "Outreach content & messaging frameworks",
      "Follow-up workflow & pipeline reporting",
    ],
    idealFor: "Teams wanting structured, predictable ways to capture and track leads.",
    ctaText: "Grow My Pipeline",
    icon: "TrendingUp",
  },
  {
    id: "ai-business-automation",
    title: "AI & Business Automation",
    tagline: "Reduce repetitive work. Make business processes smarter.",
    description:
      "We build practical workflows that connect enquiries, notifications, and CRM handoffs.",
    businessValue:
      "Reduces repetitive manual work and helps your team reply to leads faster.",
    services: [
      "Workflow discovery & automation roadmap",
      "Customer enquiry routing & automated notifications",
      "Chatbot concepts & instant response setups",
      "CRM & communication platform integrations",
      "Reporting & analytics automation",
      "AI-assisted content & customer-response workflows",
    ],
    idealFor: "Growing teams looking to simplify enquiry handling and daily follow-ups.",
    ctaText: "Explore Automation",
    icon: "Cpu",
  },
];
