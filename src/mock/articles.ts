/**
 * FILE: src/mock/articles.ts
 *
 * Articles, insights and thought leadership for Triads Future.
 * Aligned with the client's digital marketing, branding, SEO and automation services.
 */

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  coverImage: string;
  featuredImage: string;
  published: boolean;
  category: string;
  tags: string[];
  readingTime: number;
  publishedAt: string;
  featured: boolean;
}

export const categories = [
  "Digital Marketing",
  "Social Media",
  "Branding & Design",
  "SEO & Search",
  "Business Automation",
];

export const articles: Article[] = [
  {
    id: "art-001",
    slug: "why-most-business-websites-fail",
    title: "Why most business websites fail to generate enquiries (And how to fix it)",
    excerpt:
      "Most business websites look polished but fail to convert visitors into phone calls, WhatsApp messages, or consultations. Here is what makes the difference.",
    content: `
Your website has one primary commercial role: to turn digital attention into qualified enquiries and business opportunities.

Yet many businesses invest in visually impressive websites that deliver little to no measurable return.

## The problem is not design — it is communication

Businesses often spend months perfecting aesthetics, selecting photography, and debating color schemes. When the site launches, traffic arrives, browsers look around, and they leave without taking action.

The problem was rarely the visual design. The problem was that the website failed to answer three immediate questions:

*What does your business do?*
*Who do you help?*
*What should I do next?*

Visitors make decisions within seconds. If your homepage cannot communicate clear value immediately, you have already lost them.

## Strategy before activity

Effective websites are built around a clear commercial objective. Rather than talking exclusively about internal history, awards, or technical specifications, they address the customer's situation first.

They lead with the specific challenge the customer faces. They explain how the business solves it through clear services. They provide verifiable evidence through real work and testimonials. And they make taking the next step completely frictionless.

## Practical improvements you can make today

1. **Clarify your hero headline**: State what problem you solve and who you help rather than using vague slogans.
2. **Feature prominent next steps**: Ensure consultation and WhatsApp buttons are clearly visible across mobile and desktop.
3. **Showcase authentic work**: Feature real project outcomes, video stills, and client stories over generic stock photography.
4. **Optimize for mobile speed**: Most regional visitors browse on mobile devices; fast loading and clear typography are essential.
`,
    author: "Abinash Shaji",
    authorRole: "Founder & Growth Director",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    featuredImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    published: true,
    category: "Digital Marketing",
    tags: ["Digital Marketing", "Web Design", "Conversion", "Strategy"],
    readingTime: 4,
    publishedAt: "2026-10-15",
    featured: true,
  },
  {
    id: "art-002",
    slug: "strategic-social-media-vs-random-posting",
    title: "Strategic social media vs random posting: What actually builds an audience",
    excerpt:
      "Posting daily without a clear strategy leads to team exhaustion without business results. Here is how to create content that communicates and converts.",
    content: `
Many businesses mistake social media activity for social media marketing. They post daily updates, product photos, or trending audios without a clear business objective.

After months of effort, follower counts may fluctuate, but customer enquiries remain inconsistent.

## Creativity that communicates

At Triads Future, one of our core messaging pillars is **Creativity that communicates**. Design and social content must be clear, memorable, and relevant to the audience you want to attract.

When social media works, it accomplishes three distinct tasks:

1. **Builds awareness**: Introduces your brand to people who have never heard of you.
2. **Builds trust**: Demonstrates real expertise, behind-the-scenes craftsmanship, and client transformations.
3. **Creates opportunity**: Offers a clear, comfortable pathway to enquire, message, or visit your website.

## Content themes that work for growing businesses

Instead of wondering what to post every morning, structure your monthly content around proven pillars:

- **Proof of capability**: Real project walkthroughs, manufacturing processes, and finished transformations.
- **Client education**: Answering the top questions customers ask before making an enquiry.
- **Brand values & team**: Showing the people behind the work to build authentic human rapport.
- **Clear invitations**: Direct calls to action inviting interested clients to discuss their upcoming project.
`,
    author: "Abinash Shaji",
    authorRole: "Founder & Growth Director",
    coverImage: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&q=80",
    featuredImage: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&q=80",
    published: true,
    category: "Social Media",
    tags: ["Social Media", "Content Strategy", "Video Production", "Branding"],
    readingTime: 5,
    publishedAt: "2026-10-18",
    featured: false,
  },
  {
    id: "art-003",
    slug: "practical-automation-for-growing-businesses",
    title: "Practical automation for growing businesses: Where to start without the confusion",
    excerpt:
      "Technology for smarter work. How practical automation eliminates manual data handling, speeds up lead responses, and supports team growth.",
    content: `
Automation does not require massive budgets or complex enterprise software. For most growing businesses, the biggest gains come from automating simple, repetitive communication steps.

## The cost of delayed response

When a prospective customer submits an enquiry on your website or sends a WhatsApp message, response speed matters. Research consistently shows that businesses that respond within 15 minutes are significantly more likely to secure the consultation.

Yet in many offices, enquiries sit in an unattended email inbox for hours or days because staff are occupied with manual tasks.

## 3 high-impact automation opportunities

1. **Instant enquiry routing**: Automatically notify the right team member via WhatsApp or notification when an enquiry form is submitted.
2. **Follow-up reminders**: Trigger scheduled check-ins so no warm prospect is forgotten after an initial discussion.
3. **Information consolidation**: Connect website forms, WhatsApp leads, and social enquiries into one simple dashboard or shared spreadsheet.

Start small. Automate where it eliminates daily friction, and build systems that make operations easier for your team.
`,
    author: "Abinash Shaji",
    authorRole: "Founder & Growth Director",
    coverImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80",
    featuredImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80",
    published: true,
    category: "Business Automation",
    tags: ["Business Automation", "Lead Generation", "Operations", "AI"],
    readingTime: 4,
    publishedAt: "2026-10-22",
    featured: false,
  },
];

export const getInsightBySlug = (slug: string): Article | undefined =>
  articles.find((a) => a.slug === slug);

export const getFeaturedArticle = (): Article | undefined =>
  articles.find((a) => a.featured);

export const getRelatedInsights = (category: string, currentSlug: string): Article[] =>
  articles.filter((a) => a.category === category && a.slug !== currentSlug);
