/**
 * FILE: src/mock/faq.ts
 *
 * Frequently Asked Questions for Triads Future.
 * Source of truth: Triads_Future_Website_Content_Development_Brief.pdf (Section 11)
 *
 * Contains the 12 authoritative questions and answers specified in the client brief.
 */

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  displayOrder: number;
  published: boolean;
}

export const faqs: FAQ[] = [
  {
    id: "faq-001",
    question: "What does Triads Future do?",
    answer:
      "Triads Future provides digital marketing, content, creative, branding, website development, lead-generation and business automation services. We help businesses improve their digital presence and create opportunities for growth.",
    category: "General",
    displayOrder: 1,
    published: true,
  },
  {
    id: "faq-002",
    question: "Which businesses do you work with?",
    answer:
      "We work with startups, SMEs, manufacturers, retail brands, service businesses and organizations with different marketing and digital needs.",
    category: "General",
    displayOrder: 2,
    published: true,
  },
  {
    id: "faq-003",
    question: "Do you provide social media management?",
    answer:
      "Yes. Social media services may include strategy, content planning, creative design, captions, short-form video and publishing support. Exact scope is defined in the proposal.",
    category: "Services",
    displayOrder: 3,
    published: true,
  },
  {
    id: "faq-004",
    question: "Do you run paid advertising campaigns?",
    answer:
      "We can plan and manage paid advertising based on objectives, audience, budget and platforms. Media spend and service fees should be clearly separated in the proposal.",
    category: "Services",
    displayOrder: 4,
    published: true,
  },
  {
    id: "faq-005",
    question: "Can you build a website?",
    answer:
      "Website projects can include planning, UI/UX, responsive design, development, content structure, forms and launch support. Scope depends on the project.",
    category: "Services",
    displayOrder: 5,
    published: true,
  },
  {
    id: "faq-006",
    question: "Do you provide SEO?",
    answer:
      "SEO may include keyword research, on-page optimization, content direction and technical recommendations. SEO is ongoing and results depend on multiple factors; rankings or timelines are not guaranteed.",
    category: "Services",
    displayOrder: 6,
    published: true,
  },
  {
    id: "faq-007",
    question: "Can you create reels and videos?",
    answer:
      "Yes. Content and video services can include concepts, scripts, shoot planning, editing and creative assets, depending on agreed scope.",
    category: "Services",
    displayOrder: 7,
    published: true,
  },
  {
    id: "faq-008",
    question: "How much do services cost?",
    answer:
      "Pricing depends on service, scope, deliverables, timeline and resources required. Contact us for a proposal based on your requirements.",
    category: "Pricing",
    displayOrder: 8,
    published: true,
  },
  {
    id: "faq-009",
    question: "How do I get started?",
    answer:
      "Send your business details and goals through the enquiry form or WhatsApp. We’ll review your requirements and discuss a suitable next step.",
    category: "Process",
    displayOrder: 9,
    published: true,
  },
  {
    id: "faq-010",
    question: "Do you work outside Kerala?",
    answer:
      "Yes. While we are based in Thiruvananthapuram, Kerala, we work with businesses across Kerala as well as national and remote clients internationally. Where in-person coordination is needed, we travel to meet clients across Kerala.",
    category: "General",
    displayOrder: 10,
    published: true,
  },
  {
    id: "faq-011",
    question: "How long does a project take?",
    answer:
      "Timeline depends on service and scope. We’ll provide an estimate after understanding requirements and confirming deliverables.",
    category: "Process",
    displayOrder: 11,
    published: true,
  },
  {
    id: "faq-012",
    question: "Can I choose one service?",
    answer:
      "Yes. You can enquire about an individual service or combination of services, depending on availability and requirements.",
    category: "Services",
    displayOrder: 12,
    published: true,
  },
];
