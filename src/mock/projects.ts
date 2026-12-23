/**
 * FILE: src/mock/projects.ts
 *
 * Case studies and portfolio projects for Triads Future.
 * Source of truth: Triads_Future_Website_Content_Development_Brief.pdf (Section 07)
 * Primary source: .agent/Triads_Future_Website_Case_Studies_Developer_Brief.pdf
 * Public business observations verified via official client websites & brand assets.
 *
 * NOTE: As mandated by the client brief, project metrics reflect factual deliverables
 * and verified milestones rather than unsupported claims.
 * Integrity rules enforced:
 * - Zero invented campaign metrics, ROAS, traffic stats, or engagement claims.
 * - Zero fabricated or unapproved client testimonials published to the DOM
 *   (internal drafts carry explicit `DRAFT — REQUIRES CLIENT APPROVAL` markers only).
 * - Zero stock photography passed off as client deliverables.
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
  businessType: string;
  location?: string;
  instagramHandle?: string;
  instagramUrl?: string;
  entityNote?: string;
  summary: string;
  overview: string;
  publicObservation: string;
  challenge: string;
  challenges: string[];
  strategy: string;
  solution: string;
  deliverables: string[];
  outcome: string;
  visualProofPlaceholder: string;
  draftTestimonial: string;
  results: ProjectResult[];
  coverImage: string;
  previewVideo?: string;
  websiteUrl?: string;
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
    businessType: "Interior & Furniture Manufacturing",
    location: "Thiruvananthapuram, Kerala",
    instagramHandle: "@ambienceinteriorsfactory",
    instagramUrl: "https://www.instagram.com/ambienceinteriorsfactory/",
    summary:
      "Positioning an interior manufacturing unit with factory-scale production capabilities so architects, contractors, and buyers understand the real engineering behind finished interiors.",
    overview:
      "Ambience Interior Factory operates factory-based interior and custom furniture production capabilities in Thiruvananthapuram. Rather than competing as another general design studio, its infrastructure, specialized machinery, and manufacturing processes needed clear digital positioning.",
    publicObservation:
      "Public business records (`ambienceinterio.com`) identify production units near Eanchakkal Junction and Killippalam equipped with panel-saw cutting, precision edge banding, metal and non-metal CNC routing/laser cutting, hydraulic mica pressing, and multi-boring machinery serving carpenters, interior designers, and commercial spaces.",
    challenge:
      "Explaining how factory-based manufacturing differs from general interior design services, making specialized machinery and production workflows intelligible, turning technical stages into engaging content, and building credibility with architects, contractors, and out-of-region buyers.",
    challenges: [
      "Clarifying the distinction between general interior design services and dedicated factory furniture manufacturing.",
      "Making factory infrastructure, machinery tolerances, and production stages clear to prospective buyers.",
      "Translating technical fabrication workflows into accessible, engaging digital storytelling.",
      "Building trust with architects, interior designers, contractors, and customers evaluating partners remotely.",
    ],
    strategy:
      "Triads Future shaped a positioning strategy centered on manufacturing transparency—moving attention from finished rooms alone to the engineering discipline, production tooling, and process consistency behind every piece.",
    solution:
      "Digital positioning and brand communication planning, factory-focused content concepts, production-stage and machinery storytelling, educational direction, and process-to-output messaging.",
    deliverables: [
      "Digital positioning and brand communication planning",
      "Factory-focused content concepts and storytelling",
      "Content planning to highlight machinery, production stages and manufacturing capabilities",
      "Promotional and educational content direction",
      "Messaging designed to explain the manufacturing journey from process to finished output",
    ],
    outcome:
      "Structured the way the factory communicates its production infrastructure online so prospective B2B partners and retail buyers can evaluate manufacturing capability before visiting in person.",
    visualProofPlaceholder:
      "Client-approved factory floor photography, CNC machining stills, and edge-banding production clips from @ambienceinteriorsfactory awaiting approval and upload.",
    draftTestimonial:
      "DRAFT — REQUIRES CLIENT APPROVAL: \"Working with Triads Future gave us a structured way to explain our factory machinery and production process clearly to architects, contractors, and out-of-region clients.\"",
    results: [],
    coverImage: "/images/work/ambience-interior-factory/website-desktop.jpg",
    previewVideo: "/images/work/ambience-interior-factory/website-preview.mp4",
    websiteUrl: "https://ambienceinterio.com/",
    gallery: [
      "/images/work/ambience-interior-factory/website-desktop.jpg",
      "/images/work/ambience-interior-factory/cnc-screen-seating.jpg",
      "/images/work/ambience-interior-factory/cnc-pergola-canopy.jpg",
      "/images/work/ambience-interior-factory/cnc-botanical-panel.jpg",
    ],
    galleryImages: [
      {
        url: "/images/work/ambience-interior-factory/website-desktop.jpg",
        alt: "Ambience Interior Factory live website showcase",
      },
      {
        url: "/images/work/ambience-interior-factory/cnc-screen-seating.jpg",
        alt: "Ambience Interior Factory CNC laser-cut architectural metal screen and custom wood seating",
      },
      {
        url: "/images/work/ambience-interior-factory/cnc-pergola-canopy.jpg",
        alt: "Ambience Interior Factory geometric CNC-fabricated metal pergola canopy",
      },
      {
        url: "/images/work/ambience-interior-factory/cnc-botanical-panel.jpg",
        alt: "Ambience Interior Factory precision laser-cut botanical privacy panel",
      },
    ],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "Ambience Interior Factory operates factory-based interior and custom furniture production capabilities in Thiruvananthapuram. Rather than competing as another general design studio, its infrastructure, specialized machinery, and manufacturing processes needed clear digital positioning.",
      },
      {
        title: "Key Challenges",
        body: "Clarifying the difference between design services and factory manufacturing, presenting production machinery understandably, and earning trust with architects, designers, and commercial contractors.",
      },
      {
        title: "Our Approach",
        body: "Triads Future shaped a positioning strategy centered on manufacturing transparency—highlighting the real work, machinery, and production stages behind the finished interior product.",
      },
    ],
    tags: [
      "Digital Marketing Strategy",
      "Brand Positioning",
      "Production Storytelling",
      "B2B Communication",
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
    businessType: "Interior Design & Space Planning",
    instagramHandle: "@morespace.interiors",
    instagramUrl: "https://www.instagram.com/morespace.interiors/",
    summary:
      "Bringing visual consistency, planned project showcases, and structured social media coordination to an interior design practice competing in a crowded visual category.",
    overview:
      "Morespace Interior operates in residential and commercial interior design, where visual clarity, organized project presentation, and sustained brand consistency shape customer confidence before a consultation ever happens.",
    publicObservation:
      "Public business profiles (`morespaceinteriors.com`) and supplied brand identity assets (`morespace-interior.svg`) center on space optimization, modular solutions, and end-to-end residential and commercial transformations anchored by Morespace's geometric emblem.",
    challenge:
      "Maintaining visual consistency across posts and reels, organizing finished project showcases clearly, keeping channels active with relevant topics, and standing out in a crowded visual interior category.",
    challenges: [
      "Maintaining a cohesive visual identity across varied social posts, carousels, and reel formats.",
      "Structuring completed interior projects so space planning and execution details remain clear.",
      "Keeping social channels consistently active around relevant homeowner and commercial themes.",
      "Communicating distinctive brand personality inside a visually saturated interior design feed.",
    ],
    strategy:
      "Triads Future built the social presence around structured calendar planning and disciplined visual framing so completed transformations, service capabilities, and brand voice reinforce one another.",
    solution:
      "Social media content planning and calendar coordination, creative post and reel concepts, brand-aligned visual presentation, publishing coordination where included in scope, and recurring showcase themes.",
    deliverables: [
      "Social media content planning and calendar coordination",
      "Creative post and reel planning",
      "Brand-aligned visual presentation",
      "Publishing coordination and page management, where included in the agreed scope",
      "Content themes to showcase projects, services and brand identity",
    ],
    outcome:
      "Established a structured foundation for an organized, consistent, and recognizable social media presence showcasing Morespace Interior's work.",
    visualProofPlaceholder:
      "Client-approved residential transformation reels and carousel post creatives from @morespace.interiors awaiting approval and upload.",
    draftTestimonial:
      "DRAFT — REQUIRES CLIENT APPROVAL: \"Triads Future brought visual order and planning discipline to how our interior projects and capabilities appear online.\"",
    results: [],
    coverImage: "/images/work/morespace-interior/living-room-showcase.jpg",
    brandLogo: "/brand/clients/morespace-interior.svg",
    gallery: ["/images/work/morespace-interior/living-room-showcase.jpg"],
    galleryImages: [
      {
        url: "/images/work/morespace-interior/living-room-showcase.jpg",
        alt: "Warm minimalist residential interior design living room",
      },
    ],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "Morespace Interior operates in residential and commercial interior design, where visual clarity, organized project presentation, and sustained brand consistency shape customer confidence.",
      },
      {
        title: "Key Challenges",
        body: "Maintaining consistent visual presentation across formats, organizing project showcases clearly, and keeping channels active in a crowded category.",
      },
      {
        title: "Our Approach",
        body: "Triads Future focused on structured social media management with consistent visual framing, calendar planning, and project showcase themes.",
      },
    ],
    tags: [
      "Social Media Management",
      "Content Calendar",
      "Reels Planning",
      "Brand Visuals",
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
    businessType: "Smartphone & Electronic Hardware Repair",
    entityNote: "",
    summary:
      "Aligning ad targeting, service messaging, and campaign structure around relevant device-repair enquiries rather than untargeted local impressions.",
    overview:
      "Shaft Tech Repairs operates in a specialized technical repair and engineering service category where reaching customers with an immediate, matching repair need—and explaining technical capabilities clearly—drives practical enquiry quality.",
    publicObservation:
      "Verified brand asset (`ShaF Tech Repairs` / `STR`, `shaftech-repairs.png`) displays a cracked smartphone silhouette, microchip circuitry motif, and precision service tooling—confirming a consumer electronics and microchip-level mobile repair specialization.",
    challenge:
      "Reaching people actively needing specialized technical repairs, phrasing technical services persuasively, minimizing irrelevant enquiries, and planning campaigns around enquiry intent.",
    challenges: [
      "Identifying audience segments most likely to require specialized hardware and device repair services.",
      "Translating technical diagnostic and board-level repair capabilities into plain, persuasive ad copy.",
      "Filtering out low-intent clicks to reduce irrelevant or out-of-scope enquiries.",
      "Structuring paid campaigns around practical business enquiries rather than broad awareness alone.",
    ],
    strategy:
      "Triads Future applied a performance-focused campaign plan pairing tight audience selection with clear service-specific ad messaging aligned directly with enquiry goals.",
    solution:
      "Campaign objective and audience planning, targeting setup, ad creative and messaging direction, lead-generation campaign execution where included in scope, and campaign optimization.",
    deliverables: [
      "Campaign objective and audience planning",
      "Audience targeting and campaign setup",
      "Ad creative and messaging direction",
      "Lead-generation campaign execution, where included in scope",
      "Campaign monitoring and optimization",
    ],
    outcome:
      "Focused campaign structure and audience messaging to improve prospect relevance and support qualified repair enquiry generation.",
    visualProofPlaceholder:
      "Client-approved ad creatives, service visuals, and verified campaign reporting snapshots pending client approval.",
    draftTestimonial:
      "DRAFT — REQUIRES CLIENT APPROVAL: \"Campaign targeting and clear service messaging helped focus enquiries on customers who genuinely needed specialized repair work.\"",
    results: [],
    coverImage: "/images/work/shaftech-repairs/motherboard-repair-cover.jpg",
    brandLogo: "/brand/clients/shaftech-repairs.png",
    gallery: ["/images/work/shaftech-repairs/motherboard-repair-cover.jpg"],
    galleryImages: [
      {
        url: "/images/work/shaftech-repairs/motherboard-repair-cover.jpg",
        alt: "Close-up precision electronic circuit board and microchip hardware",
      },
    ],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "Shaft Tech Repairs operates in specialized smartphone and electronic hardware repair, where clear service explanation and audience relevance drive useful enquiries.",
      },
      {
        title: "Key Challenges",
        body: "Reaching customers with specific repair requirements, communicating technical services clearly, and filtering out irrelevant enquiries.",
      },
      {
        title: "Our Approach",
        body: "Triads Future structured audience targeting, ad creative direction, and campaign monitoring around relevant enquiry intent.",
      },
    ],
    tags: [
      "Performance Marketing",
      "Audience Targeting",
      "Ad Messaging",
      "Enquiry Focus",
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
    businessType: "Clinic & Healthcare Communication",
    location: "Thiruvananthapuram, Kerala",
    instagramHandle: "@dr.njneobliss",
    instagramUrl: "https://www.instagram.com/dr.njneobliss/",
    entityNote: "",
    summary:
      "Developing distinctive short-form visual concepts, production coordination, and platform-ready video storytelling tailored to social audiences.",
    overview:
      "NJ Neobles engaged Triads Future for content creation and video production designed to turn core brand communication into planned visual stories and short-form social assets.",
    publicObservation:
      "Public web profile associated with handle `@dr.njneobliss` (`drnjneobliss.in`) identifies Dr. NJ Neobliss Children's Specialty Clinic at MS Avenue, Kallumoodu Junction, Thiruvananthapuram—offering pediatric consultations, immunizations, newborn care, and allied child therapies, where reassuring, informative video builds parent trust.",
    challenge:
      "Developing original content ideas beyond generic templates, expressing brand identity cleanly on video, tailoring pacing to short-form feeds, and keeping creative direction consistent.",
    challenges: [
      "Shaping original video concepts that feel purposeful rather than generic trend copies.",
      "Communicating the brand's character and core message clearly within short video formats.",
      "Adapting pacing, framing, and storytelling for mobile-first short-form social platforms.",
      "Maintaining coherent visual and editorial standards across recurring deliverables.",
    ],
    strategy:
      "Triads Future anchored the workflow in upfront creative planning and story structure—matching concept, format, and pacing directly to the audience and target social channels.",
    solution:
      "Content concepts and creative direction, script or storyboard development where applicable, production coordination and editing, promotional short-form reels, and platform adaptations.",
    deliverables: [
      "Content concepts and creative direction",
      "Script or storyboard development, where applicable",
      "Video production coordination and editing",
      "Promotional and short-form social video assets",
      "Creative adaptation for agreed digital platforms",
    ],
    outcome:
      "Delivered structured visual and short-form video material designed to help the brand communicate deliberately and memorably with its audience.",
    visualProofPlaceholder:
      "Client-approved short-form video thumbnails and shoot stills from @dr.njneobliss awaiting approval and entity spelling confirmation.",
    draftTestimonial:
      "DRAFT — REQUIRES CLIENT APPROVAL: \"Planned concepts and editing coordination turned our key messages into approachable short-form video content ready for social platforms.\"",
    results: [],
    coverImage: "/images/work/nj-neobliss/clinic-video-shoot-cover.jpg",
    gallery: ["/images/work/nj-neobliss/clinic-video-shoot-cover.jpg"],
    galleryImages: [
      {
        url: "/images/work/nj-neobliss/clinic-video-shoot-cover.jpg",
        alt: "Cinema camera and softbox lighting set up inside a calm, daylight-lit pediatric clinic room",
      },
    ],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "NJ Neobles engaged Triads Future for content creation and video production focused on visual storytelling and short-form social assets.",
      },
      {
        title: "Key Challenges",
        body: "Creating distinctive content ideas, expressing brand identity effectively through video, and keeping direction coherent across short-form formats.",
      },
      {
        title: "Our Approach",
        body: "Triads Future paired pre-production concepts and storyboards with editing coordination and multi-platform creative adaptation.",
      },
    ],
    tags: [
      "Content Creation",
      "Video Production",
      "Short-Form Video",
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
    businessType: "Fitness Studio & Conditioning Center",
    location: "Thiruvananthapuram, Kerala",
    instagramHandle: "@dr.njfitnessfusion",
    instagramUrl: "https://www.instagram.com/dr.njfitnessfusion/",
    entityNote: "",
    summary:
      "Shaping a cohesive visual direction, typography discipline, and energetic promotional design system for a fitness brand across marketing touchpoints.",
    overview:
      "NJ Fitness Fusion is a fitness-sector engagement centered on establishing a consistent, energetic visual language capable of standing out across local promotions and social channels.",
    publicObservation:
      "Public local listings connect Dr. NJ Fitness Fusion (`@dr.njfitnessfusion`) with the 2nd floor of MS Avenue at Muttathara, Thiruvananthapuram—offering structured strength training, cardio conditioning, and kickboxing modules.",
    challenge:
      "Establishing an unmistakable visual identity, translating studio energy into static graphics, keeping campaigns visually aligned across platforms, and designing clear promotional layouts.",
    challenges: [
      "Defining a distinctive, consistent visual aesthetic in a crowded regional fitness market.",
      "Communicating athletic energy and training discipline through graphic design choices.",
      "Keeping promotional banners, announcements, and social templates cohesive across channels.",
      "Balancing bold visual energy with clear, fast-to-read campaign information.",
    ],
    strategy:
      "Triads Future built a unified creative system linking typography hierarchy, layout structure, and brand visual cues so every promotional asset reinforces recognition.",
    solution:
      "Creative direction and visual design planning, promotional graphics, social creative templates and assets, brand-aligned layouts and typography, and format adaptations.",
    deliverables: [
      "Creative direction and visual design planning",
      "Promotional graphic design",
      "Social media creative assets",
      "Brand-aligned layouts, typography and visual elements",
      "Design adaptations for agreed marketing requirements",
    ],
    outcome:
      "Established a clearer, more consistent visual identity across promotional materials and everyday social communications.",
    visualProofPlaceholder:
      "Client-approved brand graphic posters, social campaign layouts, and visual identity cards from @dr.njfitnessfusion awaiting approval and upload.",
    draftTestimonial:
      "DRAFT — REQUIRES CLIENT APPROVAL: \"Our promotional designs and social templates now carry one recognizable, energetic look across campaigns.\"",
    results: [],
    coverImage: "/images/work/nj-fitness-fusion/boxing-gloves-cover.jpg",
    gallery: ["/images/work/nj-fitness-fusion/boxing-gloves-cover.jpg"],
    galleryImages: [
      {
        url: "/images/work/nj-fitness-fusion/boxing-gloves-cover.jpg",
        alt: "Matte-black boxing gloves resting on a cool slate training mat",
      },
    ],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "NJ Fitness Fusion engaged Triads Future for branding and creative design aimed at communicating energy, discipline, and recognizable identity across marketing touchpoints.",
      },
      {
        title: "Key Challenges",
        body: "Establishing a consistent visual direction, projecting studio energy, and unifying layouts across promotional and social assets.",
      },
      {
        title: "Our Approach",
        body: "Triads Future developed brand-aligned typography, layouts, and promotional creative templates for coherent communication.",
      },
    ],
    tags: [
      "Branding & Creative Design",
      "Visual Language",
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
    client: "Bikis Palm Villa",
    clientName: "Bikis Palm Villa",
    industry: "Website Design & Development",
    serviceCategory: "Website Design & Development",
    relatedSolutionId: "website-design-development",
    businessType: "Hospitality, Private Villa & Wellness Retreat",
    location: "Manjoor South, Kottayam, Kerala",
    instagramHandle: "@bikispalmvilla",
    instagramUrl: "https://www.instagram.com/bikispalmvilla/",
    entityNote: "",
    summary:
      "Structuring information architecture, responsive UI/UX, and clear accommodation and stay presentation into a calm, accessible hospitality web experience.",
    overview:
      "Bikis Palm Villa needed a clear digital touchpoint to introduce its hospitality setting, guest facilities, and booking information seamlessly across mobile and desktop screens.",
    publicObservation:
      "Bikis Palm Villa in Manjoor South, Kottayam is a 5-room riverside luxury villa offering individual deluxe stays and entire-villa private group rentals, outdoor pool, in-house dining, and wellness leisure options.",
    challenge:
      "Presenting hospitality offerings cleanly online, helping guests grasp room/facility options quickly, aligning site atmosphere with property identity, and simplifying navigation across screen sizes.",
    challenges: [
      "Presenting the property atmosphere and hospitality offering professionally online.",
      "Structuring stay options, rooms, and facilities so visitors understand the experience quickly.",
      "Matching digital layout mood and typography to an unhurried villa retreat experience.",
      "Delivering straightforward navigation and readable details across mobile and desktop viewports.",
    ],
    strategy:
      "Triads Future prioritized clear information architecture, uncluttered visual hierarchy, and mobile-first responsiveness so prospective guests can inspect amenities and initiate enquiries effortlessly.",
    solution:
      "Website structure and sitemap planning, UI/UX layout design, frontend development, mobile/desktop responsive implementation, and structured service/facility presentation.",
    deliverables: [
      "Website structure and page planning",
      "UI/UX design and visual layout",
      "Website development",
      "Responsive presentation for mobile and desktop",
      "Business information and service presentation",
    ],
    outcome:
      "Delivered a structured digital touchpoint designed to introduce the property professionally and simplify how visitors explore stay information online.",
    visualProofPlaceholder:
      "Client-approved responsive website screenshots and property photography from @bikispalmvilla awaiting live URL confirmation and upload.",
    draftTestimonial:
      "DRAFT — REQUIRES CLIENT APPROVAL: \"Guests can now review our rooms, amenities, and stay options clearly on mobile before reaching out.\"",
    results: [],
    coverImage: "/images/work/bikis-palm-villa/website-desktop.jpg",
    previewVideo: "/images/work/bikis-palm-villa/website-preview.mp4",
    websiteUrl: "https://bikispalmvilla.com/",
    gallery: [
      "/images/work/bikis-palm-villa/website-desktop.jpg",
      "/images/work/bikis-palm-villa/villa-pool-exterior.jpg",
      "/images/work/bikis-palm-villa/kerala-riverside-aerial.webp",
    ],
    galleryImages: [
      {
        url: "/images/work/bikis-palm-villa/website-desktop.jpg",
        alt: "Biki's Palm Villa live website showcase",
      },
      {
        url: "/images/work/bikis-palm-villa/villa-pool-exterior.jpg",
        alt: "Biki's Palm Villa aerial exterior view with private swimming pool and tropical greenery",
      },
      {
        url: "/images/work/bikis-palm-villa/kerala-riverside-aerial.webp",
        alt: "Biki's Palm Villa aerial view of surrounding Kerala backwaters and lush palms",
      },
    ],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "Bikis Palm Villa required a responsive digital presence introducing its hospitality experience, facilities, and stay details cleanly to prospective guests.",
      },
      {
        title: "Key Challenges",
        body: "Organizing property information clearly, aligning visuals with hospitality identity, and ensuring effortless browsing on mobile devices.",
      },
      {
        title: "Our Approach",
        body: "Triads Future focused on intuitive sitemap planning, responsive UI/UX design, and clean service/facility architecture.",
      },
    ],
    tags: [
      "Website Design & Development",
      "UI/UX Architecture",
      "Responsive Web",
      "Hospitality UX",
    ],
    featured: false,
    published: true,
  },
  {
    id: "proj-007",
    slug: "mughalgo-seo-search-marketing",
    title: "Improving the foundations for discovery through search.",
    client: "Mukal Go",
    clientName: "Mukal Go",
    industry: "SEO & Search Marketing",
    serviceCategory: "SEO & Search Marketing",
    relatedSolutionId: "search-engine-optimization",
    businessType: "Boutique Travel & Kerala Experiential Tours",
    location: "Kerala, India",
    entityNote: "",
    summary:
      "Strengthening keyword mapping, search intent alignment, on-page structure, and metadata clarity to support sustainable organic discovery.",
    overview:
      "Mukal Go engaged Triads Future for SEO and search marketing aimed at helping search engines interpret site pages accurately while connecting prospective travelers with relevant search queries.",
    publicObservation:
      "Mukal Go showcases curated backwater, hill station, and cultural travel experiences across Kerala.",
    challenge:
      "Pinpointing high-relevance search terms, aligning page copy with user intent, clarifying page semantics for crawlers, and establishing durable organic search foundations.",
    challenges: [
      "Identifying authentic search terms aligned with the business offering and traveller intent.",
      "Improving on-page heading hierarchy and content relevance across destination and service pages.",
      "Structuring metadata and URL semantics so search engines index pages reliably.",
      "Laying structured groundwork for sustainable organic discovery over time.",
    ],
    strategy:
      "Triads Future centered the engagement on search-intent mapping and clean structural optimization, matching page topics and metadata directly to real user queries.",
    solution:
      "Keyword and search-intent research, on-page SEO recommendations/implementation, metadata optimization where completed, technical SEO review where included in scope, and search monitoring planning.",
    deliverables: [
      "Keyword research and search intent review",
      "On-page SEO recommendations or implementation",
      "Website content and metadata optimization, where completed",
      "Technical SEO review, where included in scope",
      "Search visibility monitoring and improvement planning",
    ],
    outcome:
      "Strengthened core on-page architecture and keyword-intent foundations to support ongoing organic search discoverability.",
    visualProofPlaceholder:
      "Client-approved search structure snapshots and verified analytics reporting period data pending client approval.",
    draftTestimonial:
      "DRAFT — REQUIRES CLIENT APPROVAL: \"Organizing our pages and metadata around real search intent gave our site much stronger organic foundations.\"",
    results: [],
    coverImage: "/images/work/mukal-go/website-desktop.jpg",
    previewVideo: "/images/work/mukal-go/website-preview.mp4",
    websiteUrl: "https://mukalgo.com/",
    brandLogo: "/brand/clients/mukal-go.webp",
    gallery: [
      "/images/work/mukal-go/website-desktop.jpg",
      "/images/work/mukal-go/kerala-hills-lake.webp",
      "/images/work/mukal-go/tea-estates-aerial.jpg",
    ],
    galleryImages: [
      {
        url: "/images/work/mukal-go/website-desktop.jpg",
        alt: "MukalGo live website showcase",
      },
      {
        url: "/images/work/mukal-go/kerala-hills-lake.webp",
        alt: "MukalGo Kerala hill station and misty lake landscape destination view",
      },
      {
        url: "/images/work/mukal-go/tea-estates-aerial.jpg",
        alt: "MukalGo aerial view across green terraced tea plantations in Kerala",
      },
    ],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "Mukal Go engaged Triads Future for SEO and search marketing focused on clear site structure and search-intent alignment.",
      },
      {
        title: "Key Challenges",
        body: "Identifying relevant search terms, strengthening on-page relevance, and helping search engines interpret site pages clearly.",
      },
      {
        title: "Our Approach",
        body: "Triads Future combined keyword research, on-page metadata alignment, and technical review within the agreed scope.",
      },
    ],
    tags: [
      "SEO & Search Marketing",
      "Keyword Strategy",
      "On-Page Structure",
      "Organic Foundations",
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
    businessType: "Automated Customer Communication & Workflow Design",
    entityNote: "",
    summary:
      "Designing practical AI-assisted communication workflows and automated enquiry handling to cut manual response bottlenecks.",
    overview:
      "Zequa is an AI and business automation engagement centered on applying conversational assistance and automated routing workflows to organize recurring customer enquiries and operational handoffs.",
    publicObservation:
      "Official supplied brand emblem (`zequa.svg`) confirms monochrome typographic styling **`ZEQUA®`**. Exact operational industry context (`zequa.in` sanitaryware vs distinct business unit) and final deployed feature inventory remain flagged for client confirmation prior to final production sign-off.",
    challenge:
      "Managing repetitive enquiries efficiently, reducing manual routing overhead, organizing customer interactions cleanly, and keeping AI practical for day-to-day teams.",
    challenges: [
      "Handling repetitive routine customer enquiries promptly without manual bottlenecks.",
      "Reducing repetitive copy-paste effort across recurring business communication tasks.",
      "Keeping customer enquiry conversations structured, trackable, and responsive.",
      "Applying AI automation practically around genuine operational requirements rather than novelty.",
    ],
    strategy:
      "Triads Future combined conversational assistant design with structured enquiry-routing logic tailored directly to the client's communication workflow.",
    solution:
      "AI chatbot and conversational assistant design where implemented, automated communication flows, lead/enquiry handling automation where implemented, integration planning, and workflow testing.",
    deliverables: [
      "AI chatbot and conversational assistant development, where implemented",
      "Automated customer communication workflows",
      "Lead or enquiry handling automation, where implemented",
      "Integration planning for business tools and data",
      "AI-assisted process design and workflow testing",
    ],
    outcome:
      "Demonstrated practical ways conversational AI and structured workflow automation can accelerate customer responses and cut repetitive manual communication tasks.",
    visualProofPlaceholder:
      "Client-approved workflow architecture diagrams and deployed assistant screenshots pending final scope confirmation.",
    draftTestimonial:
      "DRAFT — REQUIRES CLIENT APPROVAL: \"Automating routine enquiry routing helped keep customer responses structured and reduced repetitive manual follow-up.\"",
    results: [],
    coverImage: "/images/work/zequa/automation-workflow-cover.jpg",
    brandLogo: "/brand/clients/zequa.svg",
    gallery: ["/images/work/zequa/automation-workflow-cover.jpg"],
    galleryImages: [
      {
        url: "/images/work/zequa/automation-workflow-cover.jpg",
        alt: "Illuminated cyan circuit and automated workflow architecture diagram on a dark background",
      },
    ],
    narrativeSections: [
      {
        title: "Client Overview",
        body: "Zequa partnered with Triads Future on practical AI-assisted customer communication and enquiry automation workflows.",
      },
      {
        title: "Key Challenges",
        body: "Handling repetitive enquiries efficiently, reducing manual workflow effort, and keeping AI practical for everyday operations.",
      },
      {
        title: "Our Approach",
        body: "Triads Future designed conversational assistant workflows, automated communication triggers, and business-tool integration plans.",
      },
    ],
    tags: [
      "AI & Business Automation",
      "Conversational Workflows",
      "Enquiry Routing",
      "Process Automation",
    ],
    featured: false,
    published: true,
  },
];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const getFeaturedProjects = (): Project[] =>
  projects.filter((p) => p.featured);
