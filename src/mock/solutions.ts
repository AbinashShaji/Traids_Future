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
      "We develop digital marketing plans that bring your brand, audience, content and campaign objectives into alignment. Rather than treating every channel separately, we help identify the right priorities and build a practical approach for improving visibility, engagement and enquiries.",
    businessValue:
      "An aligned digital strategy eliminates wasted marketing spend, connects channels into one coherent ecosystem, and drives measurable commercial inquiries.",
    services: [
      "Marketing strategy development",
      "Audience research & persona mapping",
      "Channel & campaign planning",
      "Content direction & themes",
      "Marketing review & audits",
      "Performance reporting & KPIs",
    ],
    idealFor: "Businesses wanting a clear, objective-driven marketing roadmap rather than random activities.",
    ctaText: "Build My Marketing Plan",
    icon: "Compass",
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing & Management",
    tagline: "Make your social presence purposeful and consistent.",
    description:
      "We help brands plan, create and manage social media content that communicates their value, builds audience connection and supports business objectives.",
    businessValue:
      "Consistent, strategic social content builds brand trust, engages local and regional audiences, and turns social attention into business opportunities.",
    services: [
      "Platform strategy (Instagram, LinkedIn, Facebook)",
      "Monthly content calendar planning",
      "Creative graphic design & carousel posts",
      "Compelling captions & copywriting",
      "Reels & short-form video concepts",
      "Publishing coordination & community support",
    ],
    idealFor: "Brands wanting an active, authentic social presence without the daily burden of content creation.",
    ctaText: "Improve My Social Media",
    icon: "Users",
  },
  {
    id: "performance-advertising",
    title: "Performance Advertising",
    tagline: "Reach the right audience. Turn attention into action.",
    description:
      "Paid campaigns can help businesses reach targeted audiences and create measurable pathways to enquiries, sales or other conversion goals. We plan, launch and optimize advertising campaigns based on objectives, audiences, creative and available data.",
    businessValue:
      "Targeted ad campaigns generate immediate qualified enquiries with clear separation between media spend and agency management.",
    services: [
      "Campaign strategy & audience targeting",
      "Creative ad direction & visual assets",
      "Meta (Facebook & Instagram) advertising",
      "Google Ads & search campaigns",
      "Budget pacing & landing-page alignment",
      "Campaign monitoring & transparent reporting",
    ],
    idealFor: "Businesses looking to generate qualified customer leads and measurable return on advertising spend.",
    ctaText: "Discuss My Ad Campaign",
    icon: "Target",
  },
  {
    id: "search-engine-optimization",
    title: "Search Engine Optimization (SEO)",
    tagline: "Help customers find your business when they search.",
    description:
      "We improve the foundations of search visibility through keyword research, content direction, on-page optimization and technical recommendations. SEO is a long-term process designed to strengthen organic discoverability when customers search for your products or services.",
    businessValue:
      "Sustainable organic search visibility establishes local and regional discoverability without continuous per-click costs.",
    services: [
      "Keyword research & search intent mapping",
      "On-page SEO & structural optimization",
      "Page titles & meta descriptions",
      "Content recommendations & copywriting",
      "Local SEO & Google Business Profile optimization",
      "Technical audit recommendations & reporting",
    ],
    idealFor: "Companies seeking long-term discoverability for high-intent search queries in Kerala and beyond.",
    ctaText: "Improve My Search Visibility",
    icon: "Search",
  },
  {
    id: "content-marketing-video",
    title: "Content Marketing & Video Production",
    tagline: "Content that tells your story and gives people a reason to care.",
    description:
      "We develop content ideas and creative assets that help brands communicate, educate, entertain and connect with audiences across digital platforms.",
    businessValue:
      "Authentic video and tailored content communicate craftsmanship and value far more persuasively than generic stock marketing.",
    services: [
      "Content strategy & narrative planning",
      "Persuasive copywriting & article drafting",
      "Reels & short-form video concepts",
      "Scriptwriting & shoot coordination",
      "Video editing & visual post-production",
      "Multi-platform creative adaptations",
    ],
    idealFor: "Businesses needing engaging video storytelling, factory walkthroughs, and compelling visual content.",
    ctaText: "Create My Content Plan",
    icon: "Video",
  },
  {
    id: "branding-creative-design",
    title: "Branding & Creative Design",
    tagline: "Build a brand people recognize—and remember.",
    description:
      "We help businesses create or refine their visual identity and marketing communication so their brand looks consistent, feels distinctive and communicates clearly.",
    businessValue:
      "A distinctive visual brand establishes immediate credibility, sets you apart from competitors, and commands higher commercial trust.",
    services: [
      "Brand direction & visual strategy",
      "Logo design & brand mark creation",
      "Color palette & typography guidance",
      "Brand collateral & marketing guidelines",
      "Social media templates & digital assets",
      "Campaign graphics & promotional materials",
    ],
    idealFor: "Startups establishing a new identity or established businesses modernizing their brand presentation.",
    ctaText: "Build My Brand",
    icon: "Palette",
  },
  {
    id: "website-design-development",
    title: "Website Design & Development",
    tagline: "A website that represents your business and supports action.",
    description:
      "We design and develop responsive websites that explain your services, strengthen trust, provide a better user experience and guide visitors toward enquiries or other actions.",
    businessValue:
      "A fast, modern website serves as your primary 24/7 digital asset, turning visitors into qualified consultation enquiries.",
    services: [
      "Website planning & sitemap architecture",
      "UI/UX wireframing & responsive design",
      "Modern frontend development (Next.js & Tailwind)",
      "Conversion-focused landing pages",
      "Lead capture forms & WhatsApp action integration",
      "Basic on-page SEO, speed testing & launch support",
    ],
    idealFor: "Companies needing a modern, conversion-focused website that genuinely reflects the quality of their work.",
    ctaText: "Start My Website",
    icon: "Monitor",
  },
  {
    id: "lead-generation-business-development",
    title: "Lead Generation & Business Development",
    tagline: "Turn interest into a structured opportunity.",
    description:
      "We help businesses create clearer lead-generation pathways, improve outreach and organize the steps between discovery, enquiry and follow-up.",
    businessValue:
      "Clear enquiry pathways eliminate lost leads, shorten buying cycles, and convert digital interest into confirmed business relationships.",
    services: [
      "Lead generation strategy & funnel mapping",
      "Offer formulation & CTA planning",
      "High-converting landing page recommendations",
      "Lead capture forms & routing setup",
      "Outreach content & messaging frameworks",
      "Follow-up workflow & pipeline reporting",
    ],
    idealFor: "Businesses wanting structured, dependable ways to capture and nurture client enquiries.",
    ctaText: "Grow My Pipeline",
    icon: "TrendingUp",
  },
  {
    id: "ai-business-automation",
    title: "AI & Business Automation",
    tagline: "Reduce repetitive work. Make business processes smarter.",
    description:
      "We explore practical automation opportunities and implement workflows that reduce manual tasks, organize information and help teams respond more efficiently.",
    businessValue:
      "Practical automation speeds up customer response times, eliminates manual data handling, and lets your team focus on business growth.",
    services: [
      "Workflow discovery & automation roadmap",
      "Customer enquiry routing & automated notifications",
      "Chatbot concepts & instant response setups",
      "CRM & communication platform integrations",
      "Reporting & analytics automation",
      "AI-assisted content & customer-response workflows",
    ],
    idealFor: "Growing teams wanting to streamline enquiry management and daily operational handoffs.",
    ctaText: "Explore Automation",
    icon: "Cpu",
  },
];
