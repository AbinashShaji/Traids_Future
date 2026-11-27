/**
 * FILE: src/mock/projects.ts
 *
 * Case studies and portfolio projects for Triads Future.
 * Source of truth: Triads_Future_Website_Content_Development_Brief.pdf (Section 07)
 *
 * NOTE: As mandated by the client brief, project metrics reflect factual deliverables
 * and verified milestones rather than unsupported claims.
 */

export interface ProjectResult {
  metric: string;
  value: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  clientName: string;
  industry: string;
  summary: string;
  challenge: string;
  strategy: string;
  solution: string;
  results: ProjectResult[];
  coverImage: string;
  gallery: string[];
  galleryImages: { url: string; alt: string }[];
  narrativeSections: { title: string; body: string }[];
  tags: string[];
  featured: boolean;
  published: boolean;
  testimonialId?: string;
}

export const projects: Project[] = [
  {
    id: "proj-001",
    slug: "ambience-interior-factory-manufacturing-showcase",
    title: "Presenting large-scale interior manufacturing and factory capability",
    client: "Ambience Interior Factory",
    clientName: "Ambience Interior Factory",
    industry: "Interior & Manufacturing",
    summary:
      "Ambience Interior Factory required a distinct digital presentation that communicated their extensive factory infrastructure, specialized machinery, and precision manufacturing capabilities to architects, commercial clients, and B2B buyers.",
    challenge:
      "Despite operating sophisticated manufacturing facilities and delivering high-volume interior fit-outs, the company's online visibility did not reflect their true production scale. Potential B2B clients and commercial partners had little visibility into factory capacity before in-person visits.",
    strategy:
      "We mapped out a visual storytelling strategy focused on transparency and capability. By highlighting production stages, material craftsmanship, and precision engineering through video and structured digital catalogues, we bridged the gap between factory floor and commercial buyer.",
    solution:
      "We developed comprehensive brand assets, video walkthrough concepts, and a structured B2B digital catalogue showcasing precision machinery, assembly processes, and completed commercial installations.",
    results: [
      { metric: "Visual Strategy", value: "Factory Video & Stills" },
      { metric: "Deliverable", value: "B2B Production Catalogue" },
      { metric: "Digital Asset", value: "Responsive Web Showcase" },
      { metric: "Enquiry Pathway", value: "Direct B2B Inquiries" },
    ],
    coverImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80",
    ],
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&q=80", alt: "Manufacturing Facility" },
      { url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80", alt: "Craftsmanship & Materials" },
    ],
    narrativeSections: [
      {
        title: "The Challenge",
        body: "Commercial interior buyers and architects demand proof of manufacturing capacity, precision tolerances, and timely fulfillment. Ambience Interior Factory had the infrastructure but lacked a cohesive digital platform to demonstrate it.",
      },
      {
        title: "The Strategy",
        body: "Rather than relying on generic product galleries, our approach centered on showing the work in progress—documenting the factory floor, material selection, precision woodworking, and rigorous quality checks.",
      },
      {
        title: "The Execution",
        body: "We planned and produced visual content assets, factory walkthrough concepts, and a structured digital catalogue tailored to commercial contractors and institutional clients.",
      },
    ],
    tags: ["Branding", "Content Marketing & Video", "Manufacturing", "Campaigns"],
    featured: true,
    published: true,
    testimonialId: "test-001",
  },
  {
    id: "proj-002",
    slug: "morespace-interior-design-solutions",
    title: "Connecting residential and commercial clients with bespoke interior solutions",
    client: "Morespace Interior",
    clientName: "Morespace Interior",
    industry: "Interior Design & Architecture",
    summary:
      "Morespace Interior needed a refreshed brand identity and conversion-focused web presence to showcase finished living transformations and generate qualified homeowner and business renovation enquiries.",
    challenge:
      "The regional interior design sector is crowded with fragmented marketing. Morespace needed to stand out by presenting completed transformations, space-optimization expertise, and client trust markers without relying on generic stock photography.",
    strategy:
      "We focused on authentic visual proof: before-and-after project breakdowns, clear explanation of the design-to-execution workflow, and streamlined contact pathways for consultations across Kerala.",
    solution:
      "We delivered a clean, responsive portfolio website, structured service pages, high-engagement reel concepts for social media, and an easy WhatsApp enquiry integration for prospective home and business owners.",
    results: [
      { metric: "Brand Asset", value: "Refined Visual Identity" },
      { metric: "Platform", value: "Conversion-Focused Web" },
      { metric: "Social Focus", value: "Project Transformation Reels" },
      { metric: "Lead Pathway", value: "Integrated WhatsApp Routing" },
    ],
    coverImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
    ],
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80", alt: "Living Space Transformation" },
      { url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80", alt: "Architectural Interior Fit-Out" },
    ],
    narrativeSections: [
      {
        title: "The Challenge",
        body: "Homeowners and business owners planning renovation projects often struggle to visualize quality and understand the execution process. Morespace needed a platform that articulated design clarity, material honesty, and reliable delivery.",
      },
      {
        title: "The Strategy",
        body: "We positioned Morespace around functional elegance and structured project management, emphasizing completed transformations and clear consultation steps.",
      },
      {
        title: "The Execution",
        body: "We designed a responsive website that makes exploring completed residential and commercial projects intuitive, paired with social media templates and frictionless WhatsApp enquiry channels.",
      },
    ],
    tags: ["Websites", "Branding", "Social Media", "Digital Marketing"],
    featured: true,
    published: true,
    testimonialId: "test-002",
  },
  {
    id: "proj-003",
    slug: "brand-identity-digital-growth-framework",
    title: "Building distinctive brand identity and lead generation pathways for growing ventures",
    client: "Triads Growth Framework",
    clientName: "Growth Framework Showcase",
    industry: "Professional Services",
    summary:
      "A strategic showcase illustrating how cohesive brand positioning, targeted search visibility, and conversion-engineered landing pages work together as a single growth engine.",
    challenge:
      "Many growing businesses invest in isolated marketing activities—a standalone social post, an ad-hoc website update, or disconnected ad boosts—without a unified brand message or clear conversion pathway.",
    strategy:
      "We demonstrated the Triads connected growth approach: uniting strategic positioning, distinct visual identity, on-page SEO foundations, and automated enquiry capture into a repeatable client acquisition system.",
    solution:
      "We developed comprehensive brand guidelines, responsive landing page architectures, local SEO mapping, and automated lead notification workflows.",
    results: [
      { metric: "Integration", value: "Brand & Web Alignment" },
      { metric: "Search", value: "Local SEO Foundations" },
      { metric: "Automation", value: "Enquiry Notification Routing" },
      { metric: "Execution", value: "Connected Growth Engine" },
    ],
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&q=80",
    ],
    galleryImages: [
      { url: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&q=80", alt: "Strategic Framework & Analytics" },
    ],
    narrativeSections: [
      {
        title: "The Challenge",
        body: "Disconnected marketing wastes time and budget. Businesses frequently switch agencies because campaigns lack purpose and lead channels fail to convert visitors into business conversations.",
      },
      {
        title: "The Strategy",
        body: "We begin with business-first thinking: identifying commercial goals, mapping target audience pain points, and constructing an integrated digital presence where branding, website, content, and automation reinforce one another.",
      },
      {
        title: "The Execution",
        body: "We architected an end-to-end framework combining distinct brand design, speed-optimized web experiences, local search optimization, and practical lead routing.",
      },
    ],
    tags: ["Digital Marketing", "Branding", "Websites", "Automation", "Campaigns"],
    featured: false,
    published: true,
    testimonialId: "test-003",
  },
];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const getFeaturedProjects = (): Project[] =>
  projects.filter((p) => p.featured);
