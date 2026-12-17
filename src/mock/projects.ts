/**
 * FILE: src/mock/projects.ts
 *
 * Case studies and portfolio projects for Triads Future.
 * Source of truth: .agent/Triads_Future_Website_Case_Studies_Developer_Brief.pdf
 *
 * Note: Copy reflects client-brief draft narratives without invented metrics,
 * unverified testimonials, or stock imagery presented as client deliverables.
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
  serviceCategory: string;
  relatedSolutionId: string;
  summary: string;
  overview: string;
  challenge: string;
  challenges: string[];
  strategy: string;
  solution: string;
  deliverables: string[];
  outcome: string;
  results: ProjectResult[];
  coverImage: string;
  brandLogo?: string;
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
    title:
      "Turning manufacturing capabilities into a clear and compelling digital brand story.",
    client: "Ambience Interior Factory",
    clientName: "Ambience Interior Factory",
    industry: "Digital Marketing Strategy",
    serviceCategory: "Digital Marketing Strategy",
    relatedSolutionId: "digital-marketing-strategy",
    summary:
      "Ambience Interior Factory is an interior manufacturing business with factory-based production capabilities and specialized services.",
    overview:
      "Ambience Interior Factory is an interior manufacturing business with factory-based production capabilities and specialized services. Its expertise, infrastructure and manufacturing processes needed to be communicated clearly to potential customers through digital channels.",
    challenge:
      "Explaining the difference between general interior design services and actual furniture manufacturing, making factory infrastructure and production capabilities understandable, turning technical processes into engaging digital content, and building trust with architects, designers, contractors and out-of-region customers.",
    challenges: [
      "Explaining the difference between interior design services and actual furniture manufacturing",
      "Making factory infrastructure, machinery and production capabilities easier for customers to understand",
      "Turning technical manufacturing processes into accessible, engaging digital content",
      "Building trust with potential customers, architects, designers, contractors and customers living outside the region",
    ],
    strategy:
      "Triads Future approached the project with a strategy centred on positioning the factory as a capable manufacturing partner. The communication direction focused on education, transparency and showing the real work behind the finished product.",
    solution:
      "Digital positioning and brand communication planning, factory-focused content concepts and storytelling, machinery and production-stage content planning, and messaging structured around the manufacturing journey.",
    deliverables: [
      "Digital positioning and brand communication planning",
      "Factory-focused content concepts and storytelling",
      "Content planning to highlight machinery, production stages and manufacturing capabilities",
      "Promotional and educational content direction",
      "Messaging designed to explain the manufacturing journey from process to finished output",
    ],
    outcome:
      "The work was designed to make the factory's capabilities easier to understand online and to strengthen the way the business presents its expertise to prospective customers.",
    results: [],
    coverImage: "",
    gallery: [],
    galleryImages: [],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "Ambience Interior Factory is an interior manufacturing business with factory-based production capabilities and specialized services. Its expertise, infrastructure and manufacturing processes needed to be communicated clearly to potential customers through digital channels.",
      },
      {
        title: "Key Challenges",
        body: "• Explaining the difference between interior design services and actual furniture manufacturing\n• Making factory infrastructure, machinery and production capabilities easier for customers to understand\n• Turning technical manufacturing processes into accessible, engaging digital content\n• Building trust with potential customers, architects, designers, contractors and customers living outside the region",
      },
      {
        title: "Our Approach",
        body: "Triads Future approached the project with a strategy centred on positioning the factory as a capable manufacturing partner. The communication direction focused on education, transparency and showing the real work behind the finished product.",
      },
      {
        title: "What Triads Future Delivered",
        body: "• Digital positioning and brand communication planning\n• Factory-focused content concepts and storytelling\n• Content planning to highlight machinery, production stages and manufacturing capabilities\n• Promotional and educational content direction\n• Messaging designed to explain the manufacturing journey from process to finished output",
      },
      {
        title: "Outcome",
        body: "The work was designed to make the factory's capabilities easier to understand online and to strengthen the way the business presents its expertise to prospective customers.",
      },
    ],
    tags: [
      "Digital Marketing Strategy",
      "Brand Positioning",
      "Content Direction",
      "Manufacturing Storytelling",
    ],
    featured: true,
    published: true,
  },
  {
    id: "proj-002",
    slug: "morespace-interior-design-solutions",
    title:
      "Creating a consistent and professional social presence for an interior brand.",
    client: "Morespace Interior",
    clientName: "Morespace Interior",
    industry: "Social Media Management",
    serviceCategory: "Social Media Management",
    relatedSolutionId: "social-media-marketing",
    summary:
      "Morespace Interior operates in the interior design space, where visual presentation, project showcases and customer confidence are central to brand communication.",
    overview:
      "Morespace Interior operates in the interior design space, where visual presentation, project showcases and customer confidence are important parts of brand communication.",
    challenge:
      "Maintaining a consistent identity across social media posts and formats, presenting interior projects in an organized way, keeping social channels active, and communicating the brand's personality in a competitive visual category.",
    challenges: [
      "Maintaining a consistent identity across social media posts and formats",
      "Presenting interior projects in a visually engaging and organized way",
      "Keeping the brand's social channels active with relevant content",
      "Communicating the brand's work and personality in a competitive visual category",
    ],
    strategy:
      "Triads Future focused on structured social media management, using consistent visual communication and planned content to present the brand's work and maintain a recognizable online presence.",
    solution:
      "Structured social media content planning, calendar coordination, creative post and reel planning, brand-aligned visual presentation, and content themes built around projects, services and brand identity.",
    deliverables: [
      "Social media content planning and calendar coordination",
      "Creative post and reel planning",
      "Brand-aligned visual presentation",
      "Publishing coordination and page management, where included in the agreed scope",
      "Content themes to showcase projects, services and brand identity",
    ],
    outcome:
      "The approach aimed to create a more consistent, organized and professional social media presence for Morespace Interior.",
    results: [],
    coverImage: "",
    brandLogo: "/brand/clients/morespace-interior.svg",
    gallery: [],
    galleryImages: [],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "Morespace Interior operates in the interior design space, where visual presentation, project showcases and customer confidence are important parts of brand communication.",
      },
      {
        title: "Key Challenges",
        body: "• Maintaining a consistent identity across social media posts and formats\n• Presenting interior projects in a visually engaging and organized way\n• Keeping the brand's social channels active with relevant content\n• Communicating the brand's work and personality in a competitive visual category",
      },
      {
        title: "Our Approach",
        body: "Triads Future focused on structured social media management, using consistent visual communication and planned content to present the brand's work and maintain a recognizable online presence.",
      },
      {
        title: "What Triads Future Delivered",
        body: "• Social media content planning and calendar coordination\n• Creative post and reel planning\n• Brand-aligned visual presentation\n• Publishing coordination and page management, where included in the agreed scope\n• Content themes to showcase projects, services and brand identity",
      },
      {
        title: "Outcome",
        body: "The approach aimed to create a more consistent, organized and professional social media presence for Morespace Interior.",
      },
    ],
    tags: [
      "Social Media Management",
      "Content Calendar",
      "Reels Planning",
      "Visual Presentation",
    ],
    featured: true,
    published: true,
  },
  {
    id: "proj-003",
    slug: "shaft-tech-repairs-performance-marketing",
    title:
      "Putting specialized repair services in front of relevant potential customers.",
    client: "Shaft Tech Repairs",
    clientName: "Shaft Tech Repairs",
    industry: "Performance Marketing",
    serviceCategory: "Performance Marketing",
    relatedSolutionId: "performance-advertising",
    summary:
      "Shaft Tech Repairs operates in a technical repair and engineering service category focused on reaching relevant audiences and generating useful enquiries.",
    overview:
      "Shaft Tech Repairs operates in a technical repair and engineering service category. Reaching people with a relevant need and explaining specialized services clearly are central to generating useful enquiries.",
    challenge:
      "Identifying audiences likely to need specialized repair services, communicating technical offerings clearly and persuasively, reducing irrelevant enquiries, and planning campaigns around business enquiries rather than visibility alone.",
    challenges: [
      "Identifying audiences likely to need specialized repair services",
      "Communicating technical offerings in a clear and persuasive way",
      "Reducing irrelevant enquiries and improving audience relevance",
      "Planning campaigns around business enquiries rather than visibility alone",
    ],
    strategy:
      "Triads Future used a performance-focused marketing approach, with campaign planning, audience selection and creative messaging aligned to the client's service offering and enquiry goals.",
    solution:
      "Campaign objective and audience planning, targeting setup, ad creative and messaging direction, lead-generation campaign execution where included in scope, and ongoing campaign monitoring and optimization.",
    deliverables: [
      "Campaign objective and audience planning",
      "Audience targeting and campaign setup",
      "Ad creative and messaging direction",
      "Lead-generation campaign execution, where included in scope",
      "Campaign monitoring and optimization",
    ],
    outcome:
      "The campaign approach was intended to improve the relevance of the audience reached and support enquiry generation.",
    results: [],
    coverImage: "",
    brandLogo: "/brand/clients/shaftech-repairs.png",
    gallery: [],
    galleryImages: [],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "Shaft Tech Repairs operates in a technical repair and engineering service category. Reaching people with a relevant need and explaining specialized services clearly are central to generating useful enquiries.",
      },
      {
        title: "Key Challenges",
        body: "• Identifying audiences likely to need specialized repair services\n• Communicating technical offerings in a clear and persuasive way\n• Reducing irrelevant enquiries and improving audience relevance\n• Planning campaigns around business enquiries rather than visibility alone",
      },
      {
        title: "Our Approach",
        body: "Triads Future used a performance-focused marketing approach, with campaign planning, audience selection and creative messaging aligned to the client's service offering and enquiry goals.",
      },
      {
        title: "What Triads Future Delivered",
        body: "• Campaign objective and audience planning\n• Audience targeting and campaign setup\n• Ad creative and messaging direction\n• Lead-generation campaign execution, where included in scope\n• Campaign monitoring and optimization",
      },
      {
        title: "Outcome",
        body: "The campaign approach was intended to improve the relevance of the audience reached and support enquiry generation.",
      },
    ],
    tags: [
      "Performance Marketing",
      "Audience Targeting",
      "Ad Messaging",
      "Campaign Optimization",
    ],
    featured: false,
    published: true,
  },
  {
    id: "proj-004",
    slug: "nj-neobles-content-creation-video-production",
    title: "Turning brand messages into engaging visual content.",
    client: "NJ Neobles",
    clientName: "NJ Neobles",
    industry: "Content Creation & Video Production",
    serviceCategory: "Content Creation & Video Production",
    relatedSolutionId: "content-marketing-video",
    summary:
      "NJ Neobles is a client project supported through content creation and video production centred on planned visual stories and social-ready creative assets.",
    overview:
      "NJ Neobles is a client project supported through content creation and video production. The work centres on communicating the brand through planned visual stories and social-ready creative assets.",
    challenge:
      "Developing distinctive content ideas, communicating the brand's identity and offering through video, creating content suited to short-form social platforms, and maintaining coherent creative direction across deliverables.",
    challenges: [
      "Developing content ideas that feel distinctive rather than generic",
      "Communicating the brand's identity and offering through video",
      "Creating content suited to short-form social platforms",
      "Maintaining a coherent creative direction across deliverables",
    ],
    strategy:
      "Triads Future focused on creative planning and visual storytelling, shaping content around the brand's message, audience and intended platform.",
    solution:
      "Content concepts and creative direction, script or storyboard development where applicable, video production coordination and editing, promotional and short-form social video assets, and creative adaptation for agreed platforms.",
    deliverables: [
      "Content concepts and creative direction",
      "Script or storyboard development, where applicable",
      "Video production coordination and editing",
      "Promotional and short-form social video assets",
      "Creative adaptation for agreed digital platforms",
    ],
    outcome:
      "The content was developed to give the brand engaging visual material and a more deliberate way to communicate with its audience.",
    results: [],
    coverImage: "",
    gallery: [],
    galleryImages: [],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "NJ Neobles is a client project supported through content creation and video production. The work centres on communicating the brand through planned visual stories and social-ready creative assets.",
      },
      {
        title: "Key Challenges",
        body: "• Developing content ideas that feel distinctive rather than generic\n• Communicating the brand's identity and offering through video\n• Creating content suited to short-form social platforms\n• Maintaining a coherent creative direction across deliverables",
      },
      {
        title: "Our Approach",
        body: "Triads Future focused on creative planning and visual storytelling, shaping content around the brand's message, audience and intended platform.",
      },
      {
        title: "What Triads Future Delivered",
        body: "• Content concepts and creative direction\n• Script or storyboard development, where applicable\n• Video production coordination and editing\n• Promotional and short-form social video assets\n• Creative adaptation for agreed digital platforms",
      },
      {
        title: "Outcome",
        body: "The content was developed to give the brand engaging visual material and a more deliberate way to communicate with its audience.",
      },
    ],
    tags: [
      "Content Creation",
      "Video Production",
      "Short-Form Social",
      "Creative Direction",
    ],
    featured: false,
    published: true,
  },
  {
    id: "proj-005",
    slug: "nj-fitness-fusion-branding-creative-design",
    title:
      "Building a visual language that communicates energy and identity.",
    client: "NJ Fitness Fusion",
    clientName: "NJ Fitness Fusion",
    industry: "Branding & Creative Design",
    serviceCategory: "Branding & Creative Design",
    relatedSolutionId: "branding-creative-design",
    summary:
      "NJ Fitness Fusion is a fitness-sector client project supported through branding and creative design to establish a recognizable visual identity.",
    overview:
      "NJ Fitness Fusion is a fitness-sector client project supported through branding and creative design. In a competitive category, a consistent visual identity can help a business communicate its personality and appear recognizable across touchpoints.",
    challenge:
      "Establishing a distinctive and consistent visual direction, communicating the brand's fitness-focused personality, aligning promotional materials across platforms, and creating clear, recognizable designs fit for purpose.",
    challenges: [
      "Establishing a distinctive and consistent visual direction",
      "Communicating the brand's fitness-focused personality",
      "Keeping promotional materials visually aligned across platforms",
      "Creating designs that are clear, recognizable and fit for purpose",
    ],
    strategy:
      "Triads Future focused on a cohesive creative direction, using brand-aligned design choices to support recognition and consistent communication.",
    solution:
      "Creative direction and visual design planning, promotional graphic design, social media creative assets, brand-aligned layouts, typography and visual elements, and adaptations for agreed marketing requirements.",
    deliverables: [
      "Creative direction and visual design planning",
      "Promotional graphic design",
      "Social media creative assets",
      "Brand-aligned layouts, typography and visual elements",
      "Design adaptations for agreed marketing requirements",
    ],
    outcome:
      "The work aimed to create a more consistent visual presentation and strengthen the brand's communication across its marketing materials.",
    results: [],
    coverImage: "",
    gallery: [],
    galleryImages: [],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "NJ Fitness Fusion is a fitness-sector client project supported through branding and creative design. In a competitive category, a consistent visual identity can help a business communicate its personality and appear recognizable across touchpoints.",
      },
      {
        title: "Key Challenges",
        body: "• Establishing a distinctive and consistent visual direction\n• Communicating the brand's fitness-focused personality\n• Keeping promotional materials visually aligned across platforms\n• Creating designs that are clear, recognizable and fit for purpose",
      },
      {
        title: "Our Approach",
        body: "Triads Future focused on a cohesive creative direction, using brand-aligned design choices to support recognition and consistent communication.",
      },
      {
        title: "What Triads Future Delivered",
        body: "• Creative direction and visual design planning\n• Promotional graphic design\n• Social media creative assets\n• Brand-aligned layouts, typography and visual elements\n• Design adaptations for agreed marketing requirements",
      },
      {
        title: "Outcome",
        body: "The work aimed to create a more consistent visual presentation and strengthen the brand's communication across its marketing materials.",
      },
    ],
    tags: [
      "Branding & Creative Design",
      "Visual Identity",
      "Promotional Graphics",
      "Social Creative",
    ],
    featured: false,
    published: true,
  },
  {
    id: "proj-006",
    slug: "biki-spa-lm-villa-website-design-development",
    title:
      "Creating a digital experience that introduces the business clearly.",
    client: "Biki Spa LM Villa",
    clientName: "Biki Spa LM Villa",
    industry: "Website Design & Development",
    serviceCategory: "Website Design & Development",
    relatedSolutionId: "website-design-development",
    summary:
      "Biki Spa LM Villa is a client project in the spa and hospitality space built around clear information architecture and responsive website presentation.",
    overview:
      "Biki Spa LM Villa is a client project in the spa and hospitality space. A business in this category benefits from a website that presents its experience, facilities and key information in a clear, welcoming way.",
    challenge:
      "Presenting the business and its offering professionally online, organizing information so visitors understand the experience quickly, aligning visuals with the brand identity, and ensuring straightforward navigation across desktop and mobile.",
    challenges: [
      "Presenting the business and its offering professionally online",
      "Organizing information so visitors can understand the experience quickly",
      "Creating a visual experience aligned with the business identity",
      "Making the website straightforward to navigate across desktop and mobile",
    ],
    strategy:
      "Triads Future approached the project through website planning, user experience and development, with an emphasis on clear information architecture and responsive presentation.",
    solution:
      "Website structure and page planning, UI/UX design and visual layout, website development, responsive presentation for mobile and desktop, and clear service information architecture.",
    deliverables: [
      "Website structure and page planning",
      "UI/UX design and visual layout",
      "Website development",
      "Responsive presentation for mobile and desktop",
      "Business information and service presentation",
    ],
    outcome:
      "The website was intended to provide the business with a professional digital touchpoint and make its information easier for visitors to explore.",
    results: [],
    coverImage: "",
    gallery: [],
    galleryImages: [],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "Biki Spa LM Villa is a client project in the spa and hospitality space. A business in this category benefits from a website that presents its experience, facilities and key information in a clear, welcoming way.",
      },
      {
        title: "Key Challenges",
        body: "• Presenting the business and its offering professionally online\n• Organizing information so visitors can understand the experience quickly\n• Creating a visual experience aligned with the business identity\n• Making the website straightforward to navigate across desktop and mobile",
      },
      {
        title: "Our Approach",
        body: "Triads Future approached the project through website planning, user experience and development, with an emphasis on clear information architecture and responsive presentation.",
      },
      {
        title: "What Triads Future Delivered",
        body: "• Website structure and page planning\n• UI/UX design and visual layout\n• Website development\n• Responsive presentation for mobile and desktop\n• Business information and service presentation",
      },
      {
        title: "Outcome",
        body: "The website was intended to provide the business with a professional digital touchpoint and make its information easier for visitors to explore.",
      },
    ],
    tags: [
      "Website Design & Development",
      "UI/UX Architecture",
      "Responsive Web",
      "Service Presentation",
    ],
    featured: false,
    published: true,
  },
  {
    id: "proj-007",
    slug: "mughalgo-seo-search-marketing",
    title: "Improving the foundations for discovery through search.",
    client: "Mughalgo",
    clientName: "Mughalgo",
    industry: "SEO & Search Marketing",
    serviceCategory: "SEO & Search Marketing",
    relatedSolutionId: "search-engine-optimization",
    summary:
      "Mughalgo is a client project supported through SEO and search marketing to align page structure and content relevance with organic search opportunities.",
    overview:
      "Mughalgo is a client project supported through SEO and search marketing. A website needs clear structure and relevant content to help search engines understand its pages and help potential customers discover it.",
    challenge:
      "Identifying relevant search terms, improving page structure and content relevance, helping search engines understand pages cleanly, and building a foundation for sustainable organic discovery.",
    challenges: [
      "Identifying search terms relevant to the business and its audience",
      "Improving page structure and content relevance",
      "Making website pages easier for search engines to understand",
      "Building a foundation for sustainable organic discovery",
    ],
    strategy:
      "Triads Future focused on search intent and website optimization, aligning page content and structure with relevant search opportunities.",
    solution:
      "Keyword research and search intent review, on-page SEO recommendations or implementation, content and metadata optimization where completed, technical SEO review where included in scope, and search visibility improvement planning.",
    deliverables: [
      "Keyword research and search intent review",
      "On-page SEO recommendations or implementation",
      "Website content and metadata optimization, where completed",
      "Technical SEO review, where included in scope",
      "Search visibility monitoring and improvement planning",
    ],
    outcome:
      "The work aimed to strengthen the website's organic search foundations and improve its discoverability.",
    results: [],
    coverImage: "",
    brandLogo: "/brand/clients/mukal-go.webp",
    gallery: [],
    galleryImages: [],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "Mughalgo is a client project supported through SEO and search marketing. A website needs clear structure and relevant content to help search engines understand its pages and help potential customers discover it.",
      },
      {
        title: "Key Challenges",
        body: "• Identifying search terms relevant to the business and its audience\n• Improving page structure and content relevance\n• Making website pages easier for search engines to understand\n• Building a foundation for sustainable organic discovery",
      },
      {
        title: "Our Approach",
        body: "Triads Future focused on search intent and website optimization, aligning page content and structure with relevant search opportunities.",
      },
      {
        title: "What Triads Future Delivered",
        body: "• Keyword research and search intent review\n• On-page SEO recommendations or implementation\n• Website content and metadata optimization, where completed\n• Technical SEO review, where included in scope\n• Search visibility monitoring and improvement planning",
      },
      {
        title: "Outcome",
        body: "The work aimed to strengthen the website's organic search foundations and improve its discoverability.",
      },
    ],
    tags: [
      "SEO & Search Marketing",
      "Keyword Research",
      "On-Page Optimization",
      "Search Visibility",
    ],
    featured: false,
    published: true,
  },
  {
    id: "proj-008",
    slug: "zequa-ai-business-automation",
    title:
      "Using AI and automation to make business communication more efficient.",
    client: "Zequa",
    clientName: "Zequa",
    industry: "AI & Business Automation",
    serviceCategory: "AI & Business Automation",
    relatedSolutionId: "ai-business-automation",
    summary:
      "Zequa is an AI and business automation case study focused on applying AI-powered tools and automated workflows to support customer communication and operations.",
    overview:
      "Zequa is the correctly styled project and brand name for this AI and business automation case study. The project focuses on applying AI-powered tools and automated workflows to support business communication and operations.",
    challenge:
      "Handling repetitive customer enquiries efficiently, reducing manual effort in recurring workflows, organizing customer interactions, and building practical AI automation aligned with real business needs.",
    challenges: [
      "Handling repetitive customer enquiries and routine communication efficiently",
      "Reducing manual effort in recurring business workflows",
      "Making customer interactions more organized and responsive",
      "Exploring practical AI automation while keeping the experience useful for real business needs",
    ],
    strategy:
      "Triads Future explored an AI-led automation approach, combining conversational assistance and workflow automation around the client's operational requirements.",
    solution:
      "AI chatbot and conversational assistant development where implemented, automated customer communication workflows, lead or enquiry handling automation where implemented, integration planning, and AI-assisted process design.",
    deliverables: [
      "AI chatbot and conversational assistant development, where implemented",
      "Automated customer communication workflows",
      "Lead or enquiry handling automation, where implemented",
      "Integration planning for business tools and data",
      "AI-assisted process design and workflow testing",
    ],
    outcome:
      "The project was intended to demonstrate how AI and automation can support faster, more organized business communication and reduce repetitive manual tasks.",
    results: [],
    coverImage: "",
    brandLogo: "/brand/clients/zequa.svg",
    gallery: [],
    galleryImages: [],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "Zequa is the correctly styled project and brand name for this AI and business automation case study. The project focuses on applying AI-powered tools and automated workflows to support business communication and operations.",
      },
      {
        title: "Key Challenges",
        body: "• Handling repetitive customer enquiries and routine communication efficiently\n• Reducing manual effort in recurring business workflows\n• Making customer interactions more organized and responsive\n• Exploring practical AI automation while keeping the experience useful for real business needs",
      },
      {
        title: "Our Approach",
        body: "Triads Future explored an AI-led automation approach, combining conversational assistance and workflow automation around the client's operational requirements.",
      },
      {
        title: "What Triads Future Delivered",
        body: "• AI chatbot and conversational assistant development, where implemented\n• Automated customer communication workflows\n• Lead or enquiry handling automation, where implemented\n• Integration planning for business tools and data\n• AI-assisted process design and workflow testing",
      },
      {
        title: "Outcome",
        body: "The project was intended to demonstrate how AI and automation can support faster, more organized business communication and reduce repetitive manual tasks.",
      },
    ],
    tags: [
      "AI & Business Automation",
      "Conversational Assistant",
      "Workflow Automation",
      "Enquiry Handling",
    ],
    featured: false,
    published: true,
  },
];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const getFeaturedProjects = (): Project[] =>
  projects.filter((p) => p.featured);
