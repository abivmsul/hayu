export interface Project {
  id: string;
  index: string;
  title: string;
  client: string;
  year: string;
  category:
    | "Social Media"
    | "Real Estate & Ops"
    | "Brand & Print"
    | "Short-Form Video"
    | "Care & Comms";
  featured?: boolean;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  platforms: string[];
  deliverables: string[];
  tools: string[];
  image: string;
  imageAlt: string;
  accent: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  domain: "Social & Creative" | "Real Estate & Ops" | "Healthcare";
  role: string;
  company: string;
  employmentType: string;
  mode: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillItem {
  name: string;
  category:
    | "Social & Design"
    | "Real Estate"
    | "Healthcare"
    | "Remote Ops";
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  points: string[];
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  levelPercent: number;
}

export const PROFILE = {
  name: "Hayat Mossa",
  monogram: "HM.",
  role: "Social Media Manager & Remote Operations Specialist",
  tagline:
    "Social Media · Real Estate Content & Operations · Clinical Care Coordination",
  location: "Saudi Arabia",
  phone: "+966545398452",
  phoneDisplay: "+966 54 539 8452",
  whatsappUrl: "https://wa.me/966545398452",
  linkedinUrl: "https://www.linkedin.com/in/hayat-mossa-765120424/",
  linkedinLabel: "linkedin.com/in/hayat-mossa-765120424",
  availability: "Open for 100% Remote Roles",
  heroLead:
    "I unite social media storytelling, real estate content & property operations, and clinical nursing precision to run high-trust workflows and grow modern brands remotely.",
  about:
    "Versatile, detail-oriented professional bringing a rare blend of social media management, visual content creation, real estate writing & property operations, and clinical nursing care. Proven at managing high-responsibility workflows independently, translating complex details into clear and empathetic communication, and coordinating diverse stakeholders across fast-paced environments—ready to deliver measurable results in fully remote roles.",
  targetRoles: [
    "Social Media Manager",
    "Remote Real Estate Content Writer",
    "Virtual Property & Operations Manager",
    "Telehealth / Remote Clinical Coordinator",
  ],
  fieldOfWork: [
    "Social Media Marketing & Community Management",
    "Real Estate Content & Property Operations",
    "Brand Strategy & Creative Production",
    "Clinical Care & Telehealth Coordination",
  ],
  remoteReadiness: [
    {
      label: "Availability",
      value: "Full-time, part-time, or contract remote opportunities",
    },
    {
      label: "Work Setup",
      value: "Dedicated quiet workspace & reliable high-speed internet",
    },
    {
      label: "Collaboration",
      value: "Independent async execution across global time zones",
    },
    {
      label: "References",
      value: "Professional references available upon request",
    },
  ],
  stats: [
    { value: "4", label: "Core Disciplines United" },
    { value: "6", label: "Social Platforms Managed" },
    { value: "100%", label: "Remote-Ready Workflows" },
  ],
  marqueeItems: [
    "Social Media Management",
    "Real Estate Writing",
    "Property Operations",
    "Instagram & TikTok",
    "Clinical Coordination",
    "SEO Content",
    "Brand Campaigns",
    "Tenant Relations",
    "Short-Form Reels",
    "Health Education",
    "LinkedIn & Telegram",
    "Print & Visual Design",
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    index: "01",
    title: "Social Media Strategy & Management",
    description:
      "End-to-end channel stewardship built around clear positioning, consistent publishing, visual polish, and genuine audience connection.",
    points: [
      "Monthly editorial calendars & captions",
      "Cross-platform publishing (6 channels)",
      "Trend awareness & engagement optimization",
    ],
  },
  {
    index: "02",
    title: "Real Estate Writing & Content",
    description:
      "Reader-friendly, persuasive copy that translates housing market trends and property features into clear decisions for buyers, renters, and investors.",
    points: [
      "Property listings, brochures & descriptions",
      "Market updates & neighborhood guides",
      "SEO blog articles & copyediting",
    ],
  },
  {
    index: "03",
    title: "Virtual Property & Operations Management",
    description:
      "Structured day-to-day operational coordination keeping owners, tenants, documentation, and service vendors aligned without friction.",
    points: [
      "Tenant inquiries & stakeholder relations",
      "Lease, renewal & compliance documentation",
      "Vendor scheduling & operational reporting",
    ],
  },
  {
    index: "04",
    title: "Clinical Care & Remote Coordination",
    description:
      "Evidence-based nursing discipline paired with warm, empathetic communication suited for telehealth support, remote coordination, and health content.",
    points: [
      "Patient assessment & care coordination",
      "Precise, confidential clinical documentation",
      "Health education & calm crisis management",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "emarosh-10-year-anniversary",
    index: "01",
    title: "10-Year Anniversary Brand Campaign",
    client: "Emarosh Engineering",
    year: "2025—2026",
    category: "Brand & Print",
    featured: true,
    summary:
      "Company-wide milestone branding and multi-channel storytelling celebrating a decade of engineering and real-estate delivery.",
    challenge:
      "Translate a 10-year corporate milestone into a warm, cohesive visual narrative that felt proud on LinkedIn, vibrant on Instagram and TikTok, and polished in physical campaign collateral.",
    approach:
      "Built a unified milestone campaign kit spanning commemorative social graphics, teaser captions, promotional reels, and branded print/digital assets—rolling them out sequentially across six platforms.",
    outcome:
      "Delivered a consistent, high-visibility anniversary presence aligning executive messaging, visual identity, and audience engagement across every company touchpoint.",
    platforms: ["Instagram", "LinkedIn", "Facebook", "TikTok", "YouTube", "Telegram"],
    deliverables: [
      "Campaign Visual Direction",
      "Milestone Social Series",
      "Promotional Reels",
      "Branded Print & Event Materials",
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "ScreenFlow", "Canva"],
    image: "/images/campaign-anniversary.jpg",
    imageAlt:
      "Editorial flatlay of anniversary branding stationery and embossed geometric cards",
    accent: "#E84D2E",
  },
  {
    id: "real-estate-content-launch",
    index: "02",
    title: "Real-Estate Listings, Guides & Social Launch",
    client: "Emarosh & Editorial Writing",
    year: "2024—Present",
    category: "Real Estate & Ops",
    featured: true,
    summary:
      "Combined real-estate content writing and multi-platform launch visuals—spanning property listings, SEO articles, buyer guides, and social campaigns.",
    challenge:
      "Bridge accurate property information with engaging storytelling so prospective buyers, renters, and investors immediately grasp value across both web search and fast-moving social feeds.",
    approach:
      "Authored clear, persuasive property descriptions, market updates, and neighborhood guides while pairing them with architectural social graphics, editorial calendars, and platform-native captions.",
    outcome:
      "Created a cohesive acquisition funnel—from discoverable written guides to high-visibility social campaigns—that strengthens trust and brand clarity.",
    platforms: [
      "Property Portals",
      "SEO Blog",
      "Instagram",
      "LinkedIn",
      "Facebook",
      "TikTok",
    ],
    deliverables: [
      "Property Listings & Brochures",
      "Market & Neighborhood Guides",
      "SEO Blog & Buyer Education",
      "Launch Graphics & Calendars",
    ],
    tools: ["Google Workspace", "Microsoft Office", "Canva", "Adobe Photoshop"],
    image: "/images/campaign-realestate.jpg",
    imageAlt:
      "Modern sunlit minimalist architectural residence photographed for a real-estate campaign",
    accent: "#1F5E5B",
  },
  {
    id: "property-ops-editorial-systems",
    index: "03",
    title: "Property Operations & Editorial Workflows",
    client: "Remote Operations Practice",
    year: "Ongoing",
    category: "Real Estate & Ops",
    summary:
      "Structured remote tracking systems for tenant relations, lease & compliance records, vendor scheduling, and synchronized content calendars.",
    challenge:
      "Keep multi-stakeholder timelines—owners, tenants, service vendors, brokers, and editorial reviewers—moving cleanly without missed renewals, late maintenance, or reactive posting.",
    approach:
      "Designed organized documentation workflows, proactive follow-up checklists, transparent status reporting, and weekly planning sprints built for asynchronous remote teams.",
    outcome:
      "Improved response speed, confidentiality, and operational consistency across both property portfolios and digital publishing pipelines.",
    platforms: ["CRM & Property Software", "Google Workspace", "Slack / Zoom"],
    deliverables: [
      "Lease & Renewal Tracking",
      "Vendor & Maintenance Scheduling",
      "Compliance Documentation",
      "Editorial Calendar Systems",
    ],
    tools: ["Google Workspace", "Microsoft Office", "Video Conferencing", "CRM"],
    image: "/images/campaign-editorial.jpg",
    imageAlt:
      "Overhead flatlay of strategist desk with blank ivory layout cards and coral tabs",
    accent: "#5A6B53",
  },
  {
    id: "telehealth-clinical-coordination",
    index: "04",
    title: "Clinical Care & Empathetic Communication",
    client: "Healthcare & Telehealth Readiness",
    year: "Core Practice",
    category: "Care & Comms",
    summary:
      "Evidence-based patient care, precise confidential documentation, and calm family education—directly transferable to telehealth and health content roles.",
    challenge:
      "Support patients and families navigating stressful health decisions while keeping clinical records accurate and coordinating urgent priorities across multidisciplinary teams.",
    approach:
      "Applied structured patient assessment, clear non-jargon health education, strict privacy standards, and disciplined time management under high-pressure conditions.",
    outcome:
      "Built the empathetic communication, documentation rigor, and calm prioritization required to excel in remote clinical coordination and patient support.",
    platforms: ["Telehealth", "Patient Education", "Health Content"],
    deliverables: [
      "Patient Assessment & Care Notes",
      "Family Care-Plan Education",
      "Multidisciplinary Scheduling",
      "Confidential Documentation",
    ],
    tools: ["Clinical Documentation", "Google Workspace", "Video Conferencing"],
    image: "/images/campaign-care.jpg",
    imageAlt:
      "Serene sunlit minimalist desk with brushed-brass stethoscope, cream linen journal, and teacup",
    accent: "#4A676A",
  },
  {
    id: "ifada-community-campaigns",
    index: "05",
    title: "Community & Event Communications",
    client: "Ifada Islamic Organization",
    year: "2024—Present",
    category: "Social Media",
    summary:
      "Purpose-driven visual storytelling, event posters, and remote communication workflows that keep communities informed and connected.",
    challenge:
      "Communicate timely community initiatives and events with warmth, clarity, and dignified visual consistency while collaborating remotely with the communication team.",
    approach:
      "Created cohesive campaign visuals—including images, videos, and event posters—paired with ongoing engagement monitoring to refine reach and message resonance.",
    outcome:
      "Maintained unified brand presentation across community channels and continually optimized posts for stronger audience reach and participation.",
    platforms: ["Instagram", "Facebook", "Telegram"],
    deliverables: [
      "Event Posters & Flyers",
      "Social Campaign Visuals",
      "Short Event Videos",
      "Engagement Monitoring",
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Canva"],
    image: "/images/campaign-community.jpg",
    imageAlt:
      "Serene arched plaster alcoves with warm sunlight and minimalist brass lantern",
    accent: "#9C6B3B",
  },
  {
    id: "amin-print-collateral",
    index: "06",
    title: "Print & Brand Collateral Suite",
    client: "Amin Printing & Advertisement",
    year: "2021—2025",
    category: "Brand & Print",
    summary:
      "Four years of client-ready banners, posters, flyers, brochures, and campaign artwork delivered on tight production schedules.",
    challenge:
      "Translate diverse client briefs and publisher requirements into print-sharp, persuasive visual pieces—often under fast-moving agency deadlines.",
    approach:
      "Collaborated directly with publishers and clients from concept to press-ready artwork, balancing typographic hierarchy, color fidelity, and clear promotional messaging.",
    outcome:
      "Shipped a broad portfolio of consistent, high-standard marketing materials across print and web formats over four consecutive years.",
    platforms: ["Print", "Outdoor Banners", "Web Graphics"],
    deliverables: [
      "Banners & Posters",
      "Flyers & Brochures",
      "Client Branding Assets",
      "Press-Ready Production Files",
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
    image: "/images/campaign-print.jpg",
    imageAlt:
      "Overhead flatlay of matte printed brochures, posters, flyers, and color swatches",
    accent: "#B8472F",
  },
  {
    id: "short-form-reels-series",
    index: "07",
    title: "Short-Form Reels & Corporate Video",
    client: "Multi-Brand Production",
    year: "2024—Present",
    category: "Short-Form Video",
    summary:
      "Dynamic vertical video edits, promotional reels, and bite-sized project updates designed for rapid social discovery.",
    challenge:
      "Capture viewers within the first three seconds while preserving a refined corporate and brand-aligned look across mobile-first feeds.",
    approach:
      "Structured crisp visual hooks, rhythmic pacing, clean motion framing, and purposeful calls to action—tailoring cuts for Reels, TikTok, and YouTube Shorts.",
    outcome:
      "Turned static project milestones and brand announcements into engaging, shareable video stories that elevate feed retention.",
    platforms: ["TikTok", "Instagram", "YouTube"],
    deliverables: [
      "Promotional Reels",
      "Project Walkthrough Clips",
      "Corporate Update Videos",
      "Thumbnail & Cover Frames",
    ],
    tools: ["ScreenFlow", "Adobe Photoshop", "Canva"],
    image: "/images/campaign-video.jpg",
    imageAlt:
      "Minimalist creative desk with vertical smartphone on tripod for short-form video production",
    accent: "#2D3142",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "emarosh",
    index: "01",
    domain: "Social & Creative",
    role: "Graphics, Video Editor & Social Media Manager",
    company: "Emarosh Engineering",
    employmentType: "Full Time",
    mode: "Onsite",
    period: "Oct 2025 — Present",
    current: true,
    summary:
      "Leading social media management, visual campaigns, and short-form video production for engineering and real-estate initiatives across six platforms.",
    highlights: [
      "Manage social media content and branding across Instagram, Facebook, TikTok, LinkedIn, YouTube, and Telegram.",
      "Design marketing graphics, promotional materials, project campaigns, and branded content for real-estate projects.",
      "Develop content strategies, social media calendars, captions, and visual campaigns to strengthen brand visibility and engagement.",
      "Create and edit short-form videos, project updates, promotional reels, and corporate content.",
      "Support company-wide branding initiatives, including the 10-year anniversary campaign and marketing materials.",
    ],
    tags: [
      "Social Media Management",
      "Content Creation",
      "Print Design",
      "Adobe Photoshop",
      "Adobe Illustrator",
    ],
  },
  {
    id: "real-estate-writer",
    index: "02",
    domain: "Real Estate & Ops",
    role: "Real Estate Writer / Content Creator",
    company: "Real Estate Editorial & Client Projects",
    employmentType: "Content & SEO",
    mode: "Remote",
    period: "Real Estate Content",
    summary:
      "Authoring accurate, persuasive real-estate descriptions, market updates, and educational buyer/seller guides tailored to diverse property audiences.",
    highlights: [
      "Authored compelling, accurate property descriptions, market updates, and real estate guides tailored to prospective buyers, renters, and investors.",
      "Translated complex housing market trends and property features into clear, engaging, and reader-friendly content.",
      "Managed editorial deadlines independently, collaborating remotely with brokers, editors, and marketing teams to refine messaging and brand voice.",
    ],
    tags: [
      "Property Listings",
      "SEO Blog Articles",
      "Neighborhood Guides",
      "Copyediting",
      "Brand Voice",
    ],
  },
  {
    id: "real-estate-manager",
    index: "03",
    domain: "Real Estate & Ops",
    role: "Real Estate / Property Manager",
    company: "Property Portfolio Operations",
    employmentType: "Operations",
    mode: "Stakeholder Management",
    period: "Property Operations",
    summary:
      "Overseeing daily property operations, confidential documentation, and seamless coordination among owners, tenants, and external vendors.",
    highlights: [
      "Oversaw day-to-day property operations, coordinating seamlessly between property owners, tenants, and external service vendors.",
      "Maintained accurate records for leases, renewals, inspections, and compliance documentation with strict confidentiality and attention to detail.",
      "Resolved tenant inquiries and operational issues promptly, ensuring high client satisfaction and smooth property upkeep.",
    ],
    tags: [
      "Tenant Relations",
      "Lease Coordination",
      "Vendor Scheduling",
      "Compliance",
      "Reporting",
    ],
  },
  {
    id: "ifada",
    index: "04",
    domain: "Social & Creative",
    role: "Communication Team Member",
    company: "Ifada Islamic Organization",
    employmentType: "Part Time",
    mode: "Remote",
    period: "Jan 2024 — Present",
    current: true,
    summary:
      "Designing campaign visuals, event content, and audience-informed communication assets in close remote collaboration.",
    highlights: [
      "Designed and developed graphics, social media posts, and campaign visuals.",
      "Created engaging content including images, videos, and posters to promote events.",
      "Collaborated with the communication team to ensure consistent branding.",
      "Monitored online engagement and optimized content for better reach.",
    ],
    tags: [
      "Content Design",
      "Social Media Content Creation",
      "Print Design",
      "Adobe Photoshop",
      "Adobe Illustrator",
    ],
  },
  {
    id: "nursing-professional",
    index: "05",
    domain: "Healthcare",
    role: "Nursing Professional",
    company: "Clinical Care & Patient Support",
    employmentType: "Healthcare",
    mode: "Patient-Centered Care",
    period: "Clinical Experience",
    summary:
      "Delivering evidence-based patient care, confidential clinical documentation, and empathetic health education across multidisciplinary teams.",
    highlights: [
      "Delivered attentive, evidence-based patient care while maintaining precise, confidential clinical documentation under high-pressure conditions.",
      "Educated patients and families on care plans and health topics—building the clear, empathetic communication essential for telehealth, remote patient support, and health content roles.",
      "Collaborated across multidisciplinary teams to prioritize urgent needs, manage schedules, and uphold strict safety and quality standards.",
    ],
    tags: [
      "Patient Care",
      "Clinical Documentation",
      "Health Education",
      "Crisis Management",
      "Telehealth Ready",
    ],
  },
  {
    id: "amin",
    index: "06",
    domain: "Social & Creative",
    role: "Graphic Designer",
    company: "Amin Printing & Advertisement",
    employmentType: "Full Time",
    mode: "Onsite",
    period: "Feb 2021 — Feb 2025",
    summary:
      "Built four years of hands-on production design experience crafting banners, posters, flyers, brochures, and custom brand visuals.",
    highlights: [
      "Designed banners, posters, flyers, brochures, and other marketing materials.",
      "Delivered creative visuals tailored to client branding and campaign needs.",
      "Worked closely with publishers and clients to translate ideas into effective designs.",
      "Completed projects under tight deadlines while ensuring quality standards.",
    ],
    tags: [
      "Content Design",
      "Print Design",
      "Web Graphics",
      "Adobe Photoshop",
      "Adobe Illustrator",
    ],
  },
];

export const SKILLS: SkillItem[] = [
  // Social & Design
  { name: "Social Media Management", category: "Social & Design" },
  { name: "Social Media Content Creation", category: "Social & Design" },
  { name: "Editorial Calendar Management", category: "Social & Design" },
  { name: "Media Planning", category: "Social & Design" },
  { name: "Trend Awareness", category: "Social & Design" },
  { name: "Marketing Promotions", category: "Social & Design" },
  { name: "Content Design", category: "Social & Design" },
  { name: "Print Design", category: "Social & Design" },
  { name: "Web Graphics", category: "Social & Design" },
  { name: "Adobe Photoshop", category: "Social & Design" },
  { name: "Adobe Illustrator", category: "Social & Design" },
  { name: "Canva", category: "Social & Design" },
  { name: "ScreenFlow", category: "Social & Design" },
  // Real Estate
  { name: "Property Listings & Descriptions", category: "Real Estate" },
  { name: "Market & Neighborhood Guides", category: "Real Estate" },
  { name: "SEO Blog Articles", category: "Real Estate" },
  { name: "Buyer & Seller Education", category: "Real Estate" },
  { name: "Copyediting & Proofreading", category: "Real Estate" },
  { name: "Tenant & Client Relations", category: "Real Estate" },
  { name: "Lease & Compliance Docs", category: "Real Estate" },
  { name: "Vendor & Maintenance Scheduling", category: "Real Estate" },
  { name: "Property Operations & Reporting", category: "Real Estate" },
  // Healthcare
  { name: "Patient Assessment & Care Coordination", category: "Healthcare" },
  { name: "Clinical Documentation", category: "Healthcare" },
  { name: "Empathetic Communication", category: "Healthcare" },
  { name: "Health Education", category: "Healthcare" },
  { name: "Crisis & Time Management", category: "Healthcare" },
  // Remote Ops
  { name: "Asynchronous Communication", category: "Remote Ops" },
  { name: "Independent Task Ownership", category: "Remote Ops" },
  { name: "Stakeholder Engagement", category: "Remote Ops" },
  { name: "Interpersonal Skills", category: "Remote Ops" },
  { name: "CRM & Property Software", category: "Remote Ops" },
  { name: "Google Workspace", category: "Remote Ops" },
  { name: "Microsoft Office", category: "Remote Ops" },
  { name: "Video Conferencing", category: "Remote Ops" },
];

export const LANGUAGES: LanguageItem[] = [
  { name: "Amharic", proficiency: "Full professional proficiency", levelPercent: 100 },
  { name: "English", proficiency: "Full professional proficiency", levelPercent: 95 },
  { name: "Arabic", proficiency: "Elementary proficiency", levelPercent: 35 },
];
