/**
 * FILE: src/mock/articles.ts
 *
 * Central editorial content source for Triads Future Insights.
 * Built around all 15 client topics from docs/Triads_Future_Complete_Insights_Article_Content.pdf,
 * rewritten in clear, direct, conversational English without filler or invented claims.
 */

export const INSIGHT_CATEGORIES = [
  "Business Growth",
  "AI & Automation",
  "Branding & Experience",
  "Web & Digital Presence",
  "Digital Marketing & SEO",
] as const;

export type InsightCategory = (typeof INSIGHT_CATEGORIES)[number];

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export interface Article {
  id: string;
  number: string;
  slug: string;
  title: string;
  category: InsightCategory;
  excerpt: string;
  quickSummary: string;
  intro: string[];
  sections: ArticleSection[];
  conclusion: string;
  coverImage: string;
  featuredImage: string;
  sourceImageUrl: string;
  imageAlt: string;
  imageCaption: string;
  published: boolean;
  tags: string[];
  readingTime: number;
  featured: boolean;
  homeFeatured?: boolean;
  relatedService: {
    label: string;
    href: string;
    description: string;
  };
  seoTitle: string;
  seoDescription: string;
}

export function computeReadingTimeMinutes(
  article: Pick<Article, "intro" | "sections" | "conclusion">
): number {
  const words = [
    ...article.intro,
    ...article.sections.flatMap((s) => [
      s.heading,
      ...s.paragraphs,
      ...(s.bullets || []),
      s.callout || "",
    ]),
    article.conclusion,
  ]
    .join(" ")
    .trim()
    .split(/\s+/).length;
  return Math.max(2, Math.ceil(words / 190));
}

export const categories: readonly InsightCategory[] = INSIGHT_CATEGORIES;

const rawArticles: Omit<Article, "readingTime">[] = [
  {
    id: "art-01",
    number: "01",
    slug: "the-future-belongs-to-businesses-that-evolve",
    title: "The Future Belongs to Businesses That Evolve",
    category: "Business Growth",
    excerpt:
      "Being bigger does not protect a business anymore. Staying curious, listening to customers, and updating how you work does.",
    quickSummary:
      "Growth depends on steady adaptation—improving how you serve and communicate before habits go stale.",
    intro: [
      "Size used to feel like safety. A big office, a long history, and word of mouth could carry a business for years. That cushion is much thinner now.",
      "Today, buyers move fast. They compare options on their phones, expect quick answers, and leave when working with a company feels slow or confusing. The businesses that keep winning are simply the ones willing to keep adjusting.",
    ],
    sections: [
      {
        id: "evolution-is-practical",
        heading: "You Do Not Need to Reinvent Everything at Once",
        paragraphs: [
          "Evolving sounds dramatic, like throwing out everything you built and chasing every new trend. In reality, real progress is much quieter.",
          "Sometimes evolution means fixing how quotes are sent so customers do not wait three days. Other times it means rewriting a confusing service page, or dropping a manual spreadsheet that slows your staff down.",
        ],
        callout:
          "Small, deliberate fixes—done consistently—beat massive overnight overhauls every single time.",
      },
      {
        id: "start-with-honest-questions",
        heading: "Three Questions Worth Asking Every Few Months",
        paragraphs: [
          "Before buying new software or planning another campaign, step back and look at how customers actually experience your business today.",
        ],
        bullets: [
          "What do new customers keep asking us to clarify before they buy?",
          "Where do people lose interest or go quiet after first reaching out?",
          "Which everyday task takes our team far longer than it should?",
        ],
      },
    ],
    conclusion:
      "Set a clear direction, listen closely to your customers, and keep testing better ways to work. You do not have to predict the entire future—you just have to keep moving with it.",
    coverImage: "/images/insights/01-future-businesses-evolve.jpg",
    featuredImage: "/images/insights/01-future-businesses-evolve.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/VQXYE2ZEHC.jpg",
    imageAlt: "Founders and team members gathered outdoors around notebooks and laptops planning ahead",
    imageCaption: "Adaptable teams review direction regularly and refine how they work in the open.",
    published: true,
    tags: ["Business Growth", "Strategy", "Adaptability"],
    featured: true,
    homeFeatured: true,
    relatedService: {
      label: "Digital Marketing Strategy",
      href: "/solutions#digital-marketing-strategy",
      description: "Align your goals, audience focus, and digital channels before spending a rupee.",
    },
    seoTitle: "The Future Belongs to Businesses That Evolve — Insights",
    seoDescription:
      "Why adaptability beats company size, and how small steady changes in process and communication build lasting growth.",
  },
  {
    id: "art-02",
    number: "02",
    slug: "ai-is-not-replacing-businesses-its-empowering-them",
    title: "AI Is Not Replacing Businesses. It's Empowering Them.",
    category: "AI & Automation",
    excerpt:
      "Good AI tools take boring admin off your plate so your team can spend more time on the work customers actually pay for.",
    quickSummary:
      "AI shines when it handles repetitive sorting and drafting while real people stay in charge of judgement and relationships.",
    intro: [
      "Every week brings another loud headline claiming artificial intelligence will replace entire teams. Most business owners feel either pressured to buy tools they do not need or worried about falling behind.",
      "Take a breath. In real businesses, AI works best as a quiet helper sitting beside your staff—handling dull background tasks so people can focus on creative thinking, problem-solving, and genuine customer care.",
    ],
    sections: [
      {
        id: "where-ai-helps",
        heading: "Let Software Do the Heavy Lifting on Routine Work",
        paragraphs: [
          "Think about how many hours go into sorting customer enquiries, typing up meeting notes, pulling background research, or rewriting the same standard email reply twenty times a week.",
          "Modern AI tools handle that rough first pass in seconds. They organise messy information cleanly, highlight patterns you might miss, and speed up routine prep without burning out your best people.",
        ],
        bullets: [
          "Turning long enquiry threads into a quick three-line summary before a sales call.",
          "Routing incoming website or WhatsApp messages to the right person immediately.",
          "Helping draft first outlines for guides or product descriptions that a human edits carefully.",
        ],
      },
      {
        id: "keep-people-in-charge",
        heading: "Keep Human Judgement in the Driver's Seat",
        paragraphs: [
          "Tools do not understand nuance, local context, or why a nervous client needs reassurance. Never let software make blind promises, send unreviewed quotes, or expose private customer data.",
          "Pick one repetitive bottleneck your team genuinely dislikes, test a simple tool that fits cleanly into your daily routine, and always check the output before it reaches a client.",
        ],
      },
    ],
    conclusion:
      "Businesses win with AI when they use it to make thoughtful people faster and calmer—not when they try to take people out of the picture.",
    coverImage: "/images/insights/02-ai-empowering-businesses.jpg",
    featuredImage: "/images/insights/02-ai-empowering-businesses.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/T1NUHZ0SU7.jpg",
    imageAlt: "Person working comfortably with a laptop in natural light, focusing on meaningful work",
    imageCaption: "Practical technology supports human clarity and focus rather than replacing people.",
    published: true,
    tags: ["Artificial Intelligence", "Team Productivity", "Human Oversight"],
    featured: false,
    homeFeatured: true,
    relatedService: {
      label: "AI & Business Automation",
      href: "/solutions#ai-business-automation",
      description: "Put practical AI helpers and clean workflows inside the tools your team already uses.",
    },
    seoTitle: "AI Is Not Replacing Businesses. It's Empowering Them. — Insights",
    seoDescription:
      "How real businesses use practical AI tools to clear routine admin while keeping human care and oversight central.",
  },
  {
    id: "art-03",
    number: "03",
    slug: "from-unknown-to-unforgettable-the-power-of-branding",
    title: "From Unknown to Unforgettable: The Power of Branding",
    category: "Branding & Experience",
    excerpt:
      "Your brand is not your logo—it is the lasting impression customers carry away every single time they deal with you.",
    quickSummary:
      "Recognition grows when what you promise, how you look, and how you treat buyers all tell the exact same story.",
    intro: [
      "Many owners think branding starts and ends with choosing two colours and designing a logo. Once those files arrive, they feel done.",
      "But customers do not separate your logo from your service. Your brand is how clear your website feels, how polite your team sounds on the phone, what your packaging looks like, and whether your work matches what you promised.",
    ],
    sections: [
      {
        id: "start-with-identity",
        heading: "Say Who You Are—and Who You Are For",
        paragraphs: [
          "Trying to appeal to everyone makes a business sound invisible. Strong brands know the exact problem they solve and the exact kind of buyer they want to win.",
          "When you get clear on that first, visual choices suddenly become obvious. Colours, fonts, photography, and writing style work together to signal reliability before a prospect even books a call.",
        ],
        callout:
          "Great branding does not need clever tricks. It simply needs to be unmistakable, honest, and repeated consistently.",
      },
      {
        id: "consistency-wins",
        heading: "Trust Builds Across Repeated Moments",
        paragraphs: [
          "People rarely buy the very first time they see you. They notice a social post, glance at your website days later, check reviews, and message your team.",
          "If every touchpoint looks sharp and carries the same clear voice, trust builds naturally. If your Instagram looks modern while your website looks ten years old, doubt creeps in quietly.",
        ],
      },
    ],
    conclusion:
      "Decide what you want to be known for, match your visuals and words to that standard, and show up that same way everywhere your customers look.",
    coverImage: "/images/insights/03-power-of-branding.jpg",
    featuredImage: "/images/insights/03-power-of-branding.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/4PMI1YMWDY.jpg",
    imageAlt: "Brand designer sketching custom concepts alongside packaged product boxes on a studio table",
    imageCaption: "Consistent brand craft connects thoughtful identity sketches directly to physical experience.",
    published: true,
    tags: ["Branding", "Visual Identity", "Positioning"],
    featured: false,
    homeFeatured: true,
    relatedService: {
      label: "Branding & Creative Design",
      href: "/solutions#branding-creative-design",
      description: "Shape clear visual identities, messaging, and cohesive brand materials.",
    },
    seoTitle: "From Unknown to Unforgettable: The Power of Branding — Insights",
    seoDescription:
      "Why branding goes far beyond a logo, and how consistency across design and communication builds customer recognition.",
  },
  {
    id: "art-04",
    number: "04",
    slug: "your-website-is-more-than-a-digital-presence",
    title: "Your Website Is More Than a Digital Presence",
    category: "Web & Digital Presence",
    excerpt:
      "A phone number and a list of services is not enough. Your website should answer buyer questions and guide them cleanly to take action.",
    quickSummary:
      "First-time visitors decide within seconds—organise pages around their questions, mobile comfort, and a clear next step.",
    intro: [
      "Think about the last time you clicked onto a business website looking to hire someone. Within five seconds, you knew whether they felt trustworthy—or confusing.",
      "Too many companies treat a website like a nameplate on a door: just enough information to prove they exist. When visitors land there from Google or a referral, they scroll once, fail to see how you actually help, and leave.",
    ],
    sections: [
      {
        id: "answer-four-things",
        heading: "What Visitors Check in the First Ten Seconds",
        paragraphs: [
          "Do not make buyers hunt around with vague slogans. Put direct answers right in plain sight:",
        ],
        bullets: [
          "What do you actually sell or build, in simple words?",
          "Is this meant for a business or customer like me?",
          "Have you done real work I can look at right now?",
          "How do I message, call, or book with you on my phone?",
        ],
      },
      {
        id: "speed-and-care",
        heading: "Why Speed and Mobile Comfort Matter So Much",
        paragraphs: [
          "Most people browsing local or B2B services today are holding a phone. Tiny text, slow-loading photos, broken buttons, or clunky contact forms silently cost enquiries every week.",
          "Fast pages, clear spacing, honest work examples, and working forms tell buyers you pay attention to details.",
        ],
      },
    ],
    conclusion:
      "Keep your website updated as your offers grow. When it speaks plainly and works smoothly on any screen, it earns trust around the clock.",
    coverImage: "/images/insights/04-website-digital-presence.jpg",
    featuredImage: "/images/insights/04-website-digital-presence.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/RALDM02X8S.jpg",
    imageAlt: "Clean web design workspace showing a modern desktop interface alongside a laptop",
    imageCaption: "Well-structured web design organises information around what visitors actually need to decide.",
    published: true,
    tags: ["Web Design", "User Experience", "Conversion"],
    featured: false,
    homeFeatured: true,
    relatedService: {
      label: "Website Design & Development",
      href: "/solutions#website-design-development",
      description: "Build fast, mobile-first websites designed to turn visits into real enquiries.",
    },
    seoTitle: "Your Website Is More Than a Digital Presence — Insights",
    seoDescription:
      "What visitors look for on a business website, and how plain language, mobile speed, and clear actions drive real enquiries.",
  },
  {
    id: "art-05",
    number: "05",
    slug: "data-driven-decisions-build-stronger-businesses",
    title: "Data-Driven Decisions Build Stronger Businesses",
    category: "Business Growth",
    excerpt:
      "You do not need giant spreadsheets to make smart calls—just a few honest numbers checked regularly alongside real feedback.",
    quickSummary:
      "Ignore vanity dashboards. Track the handful of real numbers that tell you what customers actually value and buy.",
    intro: [
      "Every business leaves clues behind every week: which enquiry forms get filled, which products people reorder, which ads bring genuine conversations, and where callers drop off.",
      "Relying only on memory or gut feeling makes it easy to keep spending time on busy work that brings little back—while ignoring quiet winners right in front of you.",
    ],
    sections: [
      {
        id: "track-what-matters",
        heading: "Pick Four Numbers You Will Actually Read",
        paragraphs: [
          "The fastest way to get sick of analytics is trying to track fifty metrics every Monday. Most of them do not help you make a real choice.",
          "Stick to a small, accurate list connected straight to business health: how many qualified enquiries came in, where they found you, which services converted best, and how many customers came back.",
        ],
      },
      {
        id: "context-completes-the-picture",
        heading: "Numbers Need Real Conversations Beside Them",
        paragraphs: [
          "Data tells you what happened—like noticing a high-traffic page getting zero clicks. Talking to prospects or checking support chats tells you why—maybe the offer sounded unclear or the timing felt off.",
          "Pair clean numbers with common-sense human context, test small changes calmly, and watch what moves.",
        ],
      },
    ],
    conclusion:
      "Good decisions do not require a complex analytics team. Just keep accurate notes on what works, review them honestly once a month, and put your energy where results actually show up.",
    coverImage: "/images/insights/05-data-driven-decisions.jpg",
    featuredImage: "/images/insights/05-data-driven-decisions.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/UNB7V2H5L4.jpg",
    imageAlt: "Laptop showing clear traffic and conversion charts beside a plain notebook for review",
    imageCaption: "Pairing focused metrics with written observations leads to sharper everyday business decisions.",
    published: true,
    tags: ["Analytics", "Business Decisions", "Measurement"],
    featured: false,
    relatedService: {
      label: "Digital Marketing Strategy",
      href: "/solutions#digital-marketing-strategy",
      description: "Track meaningful business outcomes rather than empty clicks or surface vanity stats.",
    },
    seoTitle: "Data-Driven Decisions Build Stronger Businesses — Insights",
    seoDescription:
      "How tracking a small set of honest indicators alongside customer feedback helps business owners make calmer, better decisions.",
  },
  {
    id: "art-06",
    number: "06",
    slug: "marketing-beyond-visibility-creating-real-business-impact",
    title: "Marketing Beyond Visibility: Creating Real Business Impact",
    category: "Digital Marketing & SEO",
    excerpt:
      "Getting views is easy. Getting the right people to understand your value, trust your work, and message you is what actually counts.",
    quickSummary:
      "Reach without relevance wastes budget. Tie every post and ad to a real audience, clear message, and sensible next step.",
    intro: [
      "Plenty of businesses post every day, boost reels, and proudly watch view counts climb—only to notice that actual enquiries barely budge.",
      "Being seen is just step one. If the wrong crowd sees your ad, or if people watch your video and still cannot tell why they should pick you, attention evaporates without helping the business.",
    ],
    sections: [
      {
        id: "speak-to-real-buyers",
        heading: "Make Content Answer What Buyers Actually Worry About",
        paragraphs: [
          "Instead of chasing noisy trends just to fill a calendar, think about the real questions a customer asks before hiring you. Show how your product holds up, explain your process plainly, and share genuine behind-the-scenes work.",
          "When creative work speaks directly to the customer you want—on channels they actually check—it earns serious attention instead of empty likes.",
        ],
      },
      {
        id: "judge-by-real-outcomes",
        heading: "Judge Campaigns by Conversations, Not Applause",
        paragraphs: [
          "Start every campaign knowing what success looks like: phone consultations, showroom visits, qualified WhatsApp leads, or repeat buyers. When results come back, refine the message and landing page rather than guessing blind.",
        ],
      },
    ],
    conclusion:
      "Marketing works best when creativity serves a clear goal. Aim for real understanding and real conversations—visibility takes care of itself from there.",
    coverImage: "/images/insights/06-marketing-beyond-visibility.jpg",
    featuredImage: "/images/insights/06-marketing-beyond-visibility.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/PPBG7E12HH.jpg",
    imageAlt: "Close-up of a sharp camera optical lens symbolising intentional creative focus",
    imageCaption: "Sharp creative focus aims brand storytelling directly at the customers most likely to act.",
    published: true,
    tags: ["Digital Marketing", "Content Strategy", "Performance"],
    featured: false,
    relatedService: {
      label: "Performance Advertising",
      href: "/solutions#performance-advertising",
      description: "Focused Meta and Google campaigns built for qualified enquiries rather than empty reach.",
    },
    seoTitle: "Marketing Beyond Visibility: Creating Real Business Impact — Insights",
    seoDescription:
      "Move past empty views by aligning clear messaging, right-fit audiences, and practical conversion paths.",
  },
  {
    id: "art-07",
    number: "07",
    slug: "work-smarter-not-harder-the-automation-advantage",
    title: "Work Smarter, Not Harder: The Automation Advantage",
    category: "AI & Automation",
    excerpt:
      "Connecting small everyday steps—like enquiry alerts and follow-up reminders—stops leads from slipping through the cracks.",
    quickSummary:
      "Map how work already flows, automate the dull copy-paste handoffs first, and leave client care in human hands.",
    intro: [
      "Look closely at a typical Tuesday in almost any growing office. Someone copies a phone number from an email into a spreadsheet, sends an acknowledgement message, forgets to nudge a prospect back three days later, and spends Friday writing the same summary report.",
      "None of those tasks require deep skill, yet together they eat hours and cause frustrating delays.",
    ],
    sections: [
      {
        id: "fix-the-flow-first",
        heading: "Never Automate a Messy Habit",
        paragraphs: [
          "Automation works smoothly only when you already understand the steps. Write down how an enquiry travels from first click to final answer—where information waits, gets retyped, or goes missing.",
          "Then automate one tiny, safe link first: maybe routing every website form straight to the right person's chat with a clear client summary attached.",
        ],
      },
      {
        id: "people-remain-essential",
        heading: "Keep Care and Judgement Human",
        paragraphs: [
          "Customers notice immediately when an automated script traps them in cold canned messages. Let systems trigger instant alerts, organise notes, and remind your staff on time—while real team members handle pricing, advice, and relationships.",
          "Check your automations every couple of months so nothing quietly breaks when forms or team roles change.",
        ],
      },
    ],
    conclusion:
      "You do not automate to replace warmth—you automate boring paperwork so your team has energy left to deliver warmer, faster service.",
    coverImage: "/images/insights/07-automation-advantage.jpg",
    featuredImage: "/images/insights/07-automation-advantage.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/4SGERWWL1U.jpg",
    imageAlt: "Hands holding a clean digital tablet calendar schedule over a desk workspace",
    imageCaption: "Simple connected scheduling and routing remove everyday follow-up friction cleanly.",
    published: true,
    tags: ["Automation", "Workflows", "Productivity"],
    featured: false,
    relatedService: {
      label: "AI & Business Automation",
      href: "/solutions#ai-business-automation",
      description: "Eliminate manual data shuffling and speed up customer follow-ups cleanly.",
    },
    seoTitle: "Work Smarter, Not Harder: The Automation Advantage — Insights",
    seoDescription:
      "Where small-business automation helps most—removing manual copy-pasting and response delays without losing personal service.",
  },
  {
    id: "art-08",
    number: "08",
    slug: "small-businesses-big-possibilities-scaling-without-limits",
    title: "Small Businesses, Big Possibilities: Scaling Without Limits",
    category: "Business Growth",
    excerpt:
      "Lean teams can compete far beyond their street corner—as long as they grow one clear step at a time and protect their quality.",
    quickSummary:
      "Digital tools open huge new markets to small teams, provided your core offer and delivery habits stay solid.",
    intro: [
      "Years ago, reaching customers outside your own neighbourhood took a giant sales budget or another branch office. Today, a three-person business with a sharp website, online booking, and clear messaging can win work across entire regions.",
      "Technology levels the field—but only if the business behind the screen is steady enough to keep promises once new orders start arriving.",
    ],
    sections: [
      {
        id: "build-repeatable-habits",
        heading: "Tighten What You Deliver Before Expanding Reach",
        paragraphs: [
          "Know which service or product brings your happiest clients and cleanest margins. Put simple checklists in place so work looks just as good for customer number fifty as it did for customer number five.",
          "Pick digital tools that solve real daily headaches—like self-serve appointment slots or a shared enquiry list—instead of paying for bloated software nobody opens.",
        ],
      },
      {
        id: "grow-step-by-step",
        heading: "Improve One Part of the Journey at a Time",
        paragraphs: [
          "Fix how new people find you first. Next, tighten how smoothly they enquire or buy. Then broaden into nearby areas or audiences at a pace your team can comfortably deliver.",
        ],
        callout:
          "Growing carefully protects the personal quality that made early customers recommend you in the first place.",
      },
    ],
    conclusion:
      "Stay focused on solving real problems well, back your team with simple digital tools, and expand steadily without sacrificing the care that sets small businesses apart.",
    coverImage: "/images/insights/08-small-businesses-scaling.jpg",
    featuredImage: "/images/insights/08-small-businesses-scaling.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/I93PW8NE0F.jpg",
    imageAlt: "Welcoming glass storefront with an Open sign inviting customers inside",
    imageCaption: "Thoughtful digital presentation opens independent local shops and studios to much wider reach.",
    published: true,
    tags: ["Small Business", "Scaling", "Customer Journey"],
    featured: false,
    relatedService: {
      label: "Lead Generation & Business Development",
      href: "/solutions#lead-generation-business-development",
      description: "Turn wider regional discovery into reliable, manageable enquiry flow.",
    },
    seoTitle: "Small Businesses, Big Possibilities: Scaling Without Limits — Insights",
    seoDescription:
      "How lean businesses use websites, booking tools, and clear delivery habits to reach wider markets without losing quality.",
  },
  {
    id: "art-09",
    number: "09",
    slug: "going-digital-is-no-longer-an-option-its-an-opportunity",
    title: "Going Digital Is No Longer an Option. It's an Opportunity.",
    category: "Web & Digital Presence",
    excerpt:
      "Going digital is not simply putting old brochures online—it is using modern tools to make your business noticeably easier to work with.",
    quickSummary:
      "True digital progress clears out slow paperwork and awkward handoffs so customers and staff both move faster.",
    intro: [
      "Opening an Instagram page or scanning paper invoices into PDFs is a start, not digital transformation. If customers still have to wait on hold to confirm availability, or employees spend evenings hunting through chat threads for order specs, the real problem has not changed.",
      "Going digital properly means asking: where can online tools remove hassle for the people buying from us—and for the people working here?",
    ],
    sections: [
      {
        id: "tackle-biggest-hassles",
        heading: "Fix the Slowest Friction First",
        paragraphs: [
          "Look at where customers sigh or hesitate: unclear payment steps, slow booking confirmations, or missing product info online. Look at where staff lose time: re-entering invoices, chasing updates, or keeping records in three places.",
          "Solving those everyday frustrations first delivers value people feel straight away.",
        ],
      },
      {
        id: "step-by-step-adoption",
        heading: "Introduce Tools in Stages Your Team Can Master",
        paragraphs: [
          "Replacing every system in one weekend overwhelms staff and invites mistakes. Choose tools that connect cleanly with each other, train everyone calmly on one upgrade at a time, and gather feedback after the first month.",
        ],
      },
    ],
    conclusion:
      "Treat digital tools as a chance to become easier to find, easier to pay, and easier to trust. Do it cleanly in stages, and your business adapts far ahead of slower competitors.",
    coverImage: "/images/insights/09-going-digital-opportunity.jpg",
    featuredImage: "/images/insights/09-going-digital-opportunity.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/ULM3B2GH7R.jpg",
    imageAlt: "Clean desk linking tablet, smartphone, and workstation keyboard in one connected workflow",
    imageCaption: "Connected tools simplify payments, client records, and daily communication across teams.",
    published: true,
    tags: ["Digital Transformation", "Operations", "Modern Tools"],
    featured: false,
    relatedService: {
      label: "Website Design & Development",
      href: "/solutions#website-design-development",
      description: "Build connected online experiences that streamline bookings, enquiries, and trust.",
    },
    seoTitle: "Going Digital Is No Longer an Option. It's an Opportunity. — Insights",
    seoDescription:
      "Why real digital adoption focuses on fixing everyday customer and staff friction step by step instead of chasing flashy tools.",
  },
  {
    id: "art-10",
    number: "10",
    slug: "be-found-be-trusted-be-chosen-the-power-of-seo",
    title: "Be Found. Be Trusted. Be Chosen: The Power of SEO",
    category: "Digital Marketing & SEO",
    excerpt:
      "When someone searches for exactly what you offer, showing up with clear, honest answers beats noisy ad tricks.",
    quickSummary:
      "Good SEO helps search engines understand your business and helps real buyers quickly find pages that answer their needs.",
    intro: [
      "Social ads interrupt people while they are relaxing. Search is completely different: when someone types a need into Google, they are actively looking for help right now.",
      "Search engine optimisation (SEO) is how you make sure your business shows up clearly in those moments—not through shady tricks, but by organising a helpful website that search engines understand easily.",
    ],
    sections: [
      {
        id: "seo-basics-done-right",
        heading: "What Makes Search Engines Trust a Site",
        paragraphs: [
          "Most organic visibility comes down to simple habits done thoroughly:",
        ],
        bullets: [
          "Give each major service and location its own clear, plain-English page.",
          "Write accurate page titles and headings matching how real customers phrase problems.",
          "Make sure mobile pages load fast and contact details match everywhere online.",
          "Publish honest guides answering questions buyers ask right before choosing.",
        ],
      },
      {
        id: "patience-beats-shortcuts",
        heading: "Skip the 'Instant Ranking' Promises",
        paragraphs: [
          "Anyone guaranteeing overnight number-one rankings is selling a shortcut that usually backfires when search algorithms update. Real search authority compounds quietly over months as helpful pages stay accurate, fresh, and easy to read.",
        ],
      },
    ],
    conclusion:
      "Keep answering real customer questions clearly, keep your site fast on mobile, and update your pages as services change. Being useful is still the best search strategy there is.",
    coverImage: "/images/insights/10-power-of-seo.jpg",
    featuredImage: "/images/insights/10-power-of-seo.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/QZ5V5ZZ8UI.jpg",
    imageAlt: "Person holding a smartphone actively searching and calling a local business listing",
    imageCaption: "Showing up clearly when buyers actively search turns urgent intent directly into phone calls and leads.",
    published: true,
    tags: ["SEO", "Local Search", "Organic Growth"],
    featured: false,
    relatedService: {
      label: "Search Engine Optimization (SEO)",
      href: "/solutions#search-engine-optimization",
      description: "Build clean on-page, technical, and local search visibility designed to last.",
    },
    seoTitle: "Be Found. Be Trusted. Be Chosen: The Power of SEO — Insights",
    seoDescription:
      "How straightforward site structure, helpful answers, and local consistency earn lasting search visibility without shortcuts.",
  },
  {
    id: "art-11",
    number: "11",
    slug: "innovation-starts-when-you-think-beyond-the-ordinary",
    title: "Innovation Starts When You Think Beyond the Ordinary",
    category: "AI & Automation",
    excerpt:
      "Innovation rarely means inventing something totally new—often it starts by fixing an everyday annoyance nobody else bothered to rethink.",
    quickSummary:
      "Fresh value starts with listening closely to everyday frustrations and testing smarter ideas on a small scale first.",
    intro: [
      "Hearing the word 'innovation' makes many owners picture billion-dollar tech labs. So they assume innovation is for massive companies, not everyday businesses.",
      "Actually, most useful breakthroughs start small. Someone looks at an awkward quote process, a slow delivery update, or a confusing product guide and asks: 'Why are we still doing it this way—could this be way simpler for the customer?'",
    ],
    sections: [
      {
        id: "ideas-from-real-life",
        heading: "Look Where Customers Hesitate or Staff Sigh",
        paragraphs: [
          "Your best ideas rarely come from brainstorming rooms far away from clients. They show up in support calls, customer questions, and frontline staff shortcuts.",
          "Listen when someone says 'I wasn't sure which package fit me' or 'I wish I could preview how that works before visiting.' Fixing one everyday gap noticeably sets you apart from competitors repeating old routines.",
        ],
      },
      {
        id: "test-small-first",
        heading: "Try Ideas Small Before Bet-the-Farm Spending",
        paragraphs: [
          "You do not need to gamble large budgets on an untested hunch. Run a tiny pilot—a short video walkthrough, a cleaner booking flow, or a revised bundle—measure honest reactions from real buyers, and refine from there.",
        ],
        callout:
          "Curiosity paired with small, safe tests lets any business improve steadily without reckless risk.",
      },
    ],
    conclusion:
      "Encourage your team to notice clumsy habits, reward helpful suggestions, and keep testing better ways to serve. Thinking differently does not have to be noisy to transform results.",
    coverImage: "/images/insights/11-innovation-beyond-ordinary.jpg",
    featuredImage: "/images/insights/11-innovation-beyond-ordinary.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/UM62EOZSRC.jpg",
    imageAlt: "Creative product designer sketching fresh workflow concepts with markers on an architectural desk",
    imageCaption: "Testing visual ideas on paper and trying small experiments spark meaningful improvements.",
    published: true,
    tags: ["Innovation", "Problem Solving", "Creative Thinking"],
    featured: false,
    relatedService: {
      label: "Content Marketing & Video Production",
      href: "/solutions#content-marketing-video",
      description: "Bring fresh visual concepts, reels, and sharper brand storytelling to life.",
    },
    seoTitle: "Innovation Starts When You Think Beyond the Ordinary — Insights",
    seoDescription:
      "Why practical business innovation begins with ordinary customer frustrations and small, low-risk experiments.",
  },
  {
    id: "art-12",
    number: "12",
    slug: "customer-experience-is-the-new-competitive-advantage",
    title: "Customer Experience Is the New Competitive Advantage",
    category: "Branding & Experience",
    excerpt:
      "Anyone can copy your pricing or run similar ads. Nobody can easily copy how easy, calm, and considerate it feels to work with you.",
    quickSummary:
      "Customer experience spans the whole journey—from first search click to helpful follow-up long after payment.",
    intro: [
      "Think about businesses you happily go back to even when cheaper options exist nearby. Usually, it is because dealing with them feels effortless. No surprises, no vague runarounds, fast answers, and genuine follow-through.",
      "Customer experience is not just an after-sales support counter. It begins the second someone opens your site and continues long after delivery.",
    ],
    sections: [
      {
        id: "walk-your-own-journey",
        heading: "Spot the Moments That Make Buyers Unsure",
        paragraphs: [
          "Test your own business like a stranger. Open your site on a phone, fill your enquiry form, wait for a reply, read your own quote email, and check how easy it is to reach a real human.",
          "Unclear next steps, slow replies, and hidden contact buttons quietly drain trust even when your actual service is wonderful.",
        ],
      },
      {
        id: "solve-patterns",
        heading: "Fix Repeating Complaints at the Root",
        paragraphs: [
          "If two clients get confused about timelines or deliverables in the same month, do not brush it off as two bad days. Update your onboarding note, clarify expectations upfront, and ask candidly after finishing: 'What felt harder than it needed to be?'",
        ],
      },
    ],
    conclusion:
      "Clear expectations, reliable follow-through, and respectful communication do more than keep customers happy—they turn ordinary buyers into lifelong advocates.",
    coverImage: "/images/insights/12-customer-experience-advantage.jpg",
    featuredImage: "/images/insights/12-customer-experience-advantage.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/V7HJ1MBGUP.jpg",
    imageAlt: "Hands thoughtfully presenting a freshly crafted latte across a warm cafe counter",
    imageCaption: "Considerate personal care in small everyday moments creates loyalty ads cannot buy.",
    published: true,
    tags: ["Customer Experience", "Loyalty", "Service Quality"],
    featured: false,
    relatedService: {
      label: "Social Media Marketing & Management",
      href: "/solutions#social-media-marketing",
      description: "Keep brand communication warm, clear, and responsive across customer channels.",
    },
    seoTitle: "Customer Experience Is the New Competitive Advantage — Insights",
    seoDescription:
      "How simple communication, clear expectations, and root-cause listening build lasting customer loyalty.",
  },
  {
    id: "art-13",
    number: "13",
    slug: "turning-digital-opportunities-into-revenue",
    title: "Turning Digital Opportunities into Revenue",
    category: "Digital Marketing & SEO",
    excerpt:
      "Social channels, websites, and ads only pay off when your message, your offer, and the buying path click smoothly together.",
    quickSummary:
      "Give every digital channel a clear job and remove needless steps between a buyer's interest and action.",
    intro: [
      "Having an active social page, running paid ads, and owning a modern website does not automatically turn into revenue. Many companies end up busy online yet see enquiries trickle slowly.",
      "Usually, the gap sits right between interest and action: an ad sparks curiosity, clicks onto a slow generic homepage, fails to answer price or capability questions, and loses the buyer before they message.",
    ],
    sections: [
      {
        id: "connect-the-path",
        heading: "Line Up the Promise With the Landing Experience",
        paragraphs: [
          "Make sure every channel knows its exact role. If a video showcases a kitchen transformation, link visitors directly to transformation case studies and an instant project estimate form—not a cluttered general homepage.",
          "Cut needless form fields, show honest proof up front, and answer doubts plainly before asking someone to commit.",
        ],
      },
      {
        id: "measure-real-steps",
        heading: "Refine Using Real Buying Signals",
        paragraphs: [
          "Watch which paths actually turn clicks into qualified enquiries, completed orders, and repeat purchases. Tighten the weak spots honestly and never make claims online that your team cannot stand behind in person.",
        ],
      },
    ],
    conclusion:
      "Digital revenue grows steadily when the message, offer, and enquiry flow work together smoothly from first impression to paid work.",
    coverImage: "/images/insights/13-digital-opportunities-revenue.jpg",
    featuredImage: "/images/insights/13-digital-opportunities-revenue.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/WP1KHDXGOY.jpg",
    imageAlt: "Independent business studio owner preparing packaged customer deliveries beside laptop and lighting",
    imageCaption: "Aligned digital messaging, offers, and streamlined fulfilment turn online reach into real orders.",
    published: true,
    tags: ["Revenue", "Conversion", "Customer Journey"],
    featured: false,
    relatedService: {
      label: "Lead Generation & Business Development",
      href: "/solutions#lead-generation-business-development",
      description: "Build connected campaigns and enquiry pathways engineered for measurable sales.",
    },
    seoTitle: "Turning Digital Opportunities into Revenue — Insights",
    seoDescription:
      "How lining up ads, websites, clear offers, and simple enquiry steps turns digital attention into actual business revenue.",
  },
  {
    id: "art-14",
    number: "14",
    slug: "building-a-business-that-is-ready-for-tomorrow",
    title: "Building a Business That Is Ready for Tomorrow",
    category: "Web & Digital Presence",
    excerpt:
      "A future-ready business does not chase every shiny app—it builds reliable systems, clean security habits, and clear processes.",
    quickSummary:
      "Calm operational foundations—backups, access discipline, documentation, and team learning—let businesses adapt fast.",
    intro: [
      "Future-ready does not mean packed with the newest buzzwords. Some of the sleekest-looking businesses fall apart the moment a key staff member leaves or a critical account locks out because nothing was documented.",
      "Real readiness feels calm. Your systems stay updated, knowledge lives in shared places, risks stay small, and your team knows how to learn new habits cleanly when markets change.",
    ],
    sections: [
      {
        id: "boring-basics-protect-you",
        heading: "Four Quiet Basics Every Business Should Protect",
        paragraphs: [
          "Spend one afternoon tightening the essentials you count on daily:",
        ],
        bullets: [
          "Keep core websites, billing tools, and software updates current.",
          "Restrict account access cleanly and verify regular automated backups.",
          "Write down essential client handoffs so knowledge never sits in just one head.",
          "Drop redundant tools that clutter daily work without helping delivery.",
        ],
      },
      {
        id: "steady-learning-habit",
        heading: "Stay Flexible Without Adding Noise",
        paragraphs: [
          "Once daily operations run cleanly on solid foundations, leadership stops putting out technical fires and gains calm space to test better tools as customer habits change.",
        ],
      },
    ],
    conclusion:
      "Avoid unnecessary complexity. Clean, reliable basics and a team willing to keep learning give any business genuine confidence heading into tomorrow.",
    coverImage: "/images/insights/14-business-ready-tomorrow.jpg",
    featuredImage: "/images/insights/14-business-ready-tomorrow.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/KU273L0WTW.jpg",
    imageAlt: "Hands carefully documenting and signing structured operational plans on crisp paper",
    imageCaption: "Clear documentation, security hygiene, and shared habits keep companies resilient through change.",
    published: true,
    tags: ["Resilience", "Operations", "Security Basics"],
    featured: false,
    relatedService: {
      label: "AI & Business Automation",
      href: "/solutions#ai-business-automation",
      description: "Build dependable, documented digital workflows that grow cleanly with your team.",
    },
    seoTitle: "Building a Business That Is Ready for Tomorrow — Insights",
    seoDescription:
      "Why reliable software, backups, shared process notes, and calm learning prepare companies far better than chasing every trend.",
  },
  {
    id: "art-15",
    number: "15",
    slug: "the-next-era-of-business-growth-starts-today",
    title: "The Next Era of Business Growth Starts Today",
    category: "Business Growth",
    excerpt:
      "Technology speeds things up, but lasting growth still depends on solving real problems clearly, earning trust, and starting small today.",
    quickSummary:
      "Combine clear human understanding, honest creativity, and practical technology—one realistic improvement at a time.",
    intro: [
      "The next chapter of business growth will not be won by companies with the loudest bots or biggest offices. It belongs to teams that bring three simple things together well: genuine human understanding, clear creative communication, and smart practical tools.",
      "Platforms reach further, data clarifies patterns, and automation clears routine clutter. Yet underneath every tool sits the timeless requirement: solve a real customer problem honestly and deliver dependable value.",
    ],
    sections: [
      {
        id: "focus-beats-scattered-effort",
        heading: "Pulling Strategy, Craft, and Systems Together",
        paragraphs: [
          "Many owners feel tired because their website, social channels, sales conversations, and internal tools feel disconnected. Fixing one link helps the whole chain.",
          "Strengthen how clearly your team greets and serves customers, invest in skills that endure regardless of platform shifts, and tighten the daily systems supporting your staff.",
        ],
      },
      {
        id: "start-small-today",
        heading: "Momentum Does Not Happen All at Once",
        paragraphs: [
          "You do not have to overhaul your whole business before Monday. Clarify one core offer, update one confusing webpage, tidy one delayed follow-up step—and watch practical momentum build week by week.",
        ],
      },
    ],
    conclusion:
      "The best time to sharpen how your business thinks, communicates, and operates is never next year—it is with one thoughtful improvement started right now.",
    coverImage: "/images/insights/15-next-era-business-growth.jpg",
    featuredImage: "/images/insights/15-next-era-business-growth.jpg",
    sourceImageUrl: "https://cdn.stocksnap.io/img-thumbs/960w/60RZGXHD06.jpg",
    imageAlt: "Independent business studio owner standing inside a sunlit, orderly modern workspace",
    imageCaption: "Calm focus, creative care, and practical systems turn future ambition into everyday momentum.",
    published: true,
    tags: ["Business Growth", "Future Readiness", "Execution"],
    featured: false,
    relatedService: {
      label: "Digital Marketing Strategy",
      href: "/solutions#digital-marketing-strategy",
      description: "Bring positioning, creative identity, web presence, and systems into clear alignment.",
    },
    seoTitle: "The Next Era of Business Growth Starts Today — Insights",
    seoDescription:
      "How uniting human empathy, clear creative communication, and practical technology creates real momentum starting today.",
  },
];

export const articles: Article[] = rawArticles.map((article) => ({
  ...article,
  readingTime: computeReadingTimeMinutes(article),
}));

export const getInsightBySlug = (slug: string): Article | undefined =>
  articles.find((a) => a.slug === slug);

export const getFeaturedArticle = (): Article | undefined =>
  articles.find((a) => a.featured) || articles[0];

export const getHomeInsights = (limit = 3): Article[] => {
  const curated = articles.filter((a) => a.homeFeatured && !a.featured);
  if (curated.length >= limit) return curated.slice(0, limit);
  return articles.slice(0, limit);
};

export const getRelatedInsights = (
  category: string,
  currentSlug: string,
  limit = 2
): Article[] => {
  const sameCategory = articles.filter(
    (a) => a.category === category && a.slug !== currentSlug
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const remaining = articles.filter(
    (a) => a.slug !== currentSlug && !sameCategory.some((s) => s.slug === a.slug)
  );
  return [...sameCategory, ...remaining].slice(0, limit);
};

export const getAdjacentInsights = (
  slug: string
): { prev: Article | null; next: Article | null } => {
  const idx = articles.findIndex((a) => a.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? articles[idx - 1] : null,
    next: idx < articles.length - 1 ? articles[idx + 1] : null,
  };
};
