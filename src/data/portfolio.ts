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
  metric: string;
  metricLabel: string;
  role: string;
  impactPoints: string[];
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
  keyResult: string;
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
  role: "Social Media, Real Estate Content & Remote Operations",
  tagline:
    "Problem-Solving Campaigns · Property Systems · Clinical-Grade Precision",
  location: "Saudi Arabia",
  phone: "+966545398452",
  phoneDisplay: "+966 54 539 8452",
  whatsappUrl: "https://wa.me/966545398452",
  linkedinUrl: "https://www.linkedin.com/in/hayat-mossa-765120424/",
  linkedinLabel: "linkedin.com/in/hayat-mossa-765120424",
  availability: "Available for Remote Teams",
  heroLead:
    "Built for hiring managers who want results, not resumes. Explore real campaigns, workflow fixes, visual deliverables, and measurable improvements across social media, real estate operations, and healthcare communication.",
  about:
    "Teams bring Hayat in to replace scattered posting, slow handoffs, and inconsistent messaging with reliable systems, crisp design, and calm execution.",
  targetRoles: [
    "Social Media Manager",
    "Real Estate Content Writer",
    "Virtual Property & Ops Manager",
    "Remote Clinical Coordinator",
  ],
  fieldOfWork: [
    "Social Growth & Brand Consistency",
    "Real Estate Content & Property Workflows",
    "Short-Form Video & Print Production",
    "Telehealth & Stakeholder Coordination",
  ],
  remoteReadiness: [
    {
      label: "Availability",
      value: "Full-time, part-time, or contract remote roles",
    },
    {
      label: "Execution",
      value: "Independent async delivery across global time zones",
    },
    {
      label: "Setup",
      value: "Dedicated workspace & reliable high-speed internet",
    },
    {
      label: "References",
      value: "Available immediately upon request",
    },
  ],
  stats: [
    { value: "6", label: "Active Channels Unified" },
    { value: "4", label: "Problem Areas Solved" },
    { value: "4+ yrs", label: "Deadline-Driven Delivery" },
  ],
  marqueeItems: [
    "Problems Solved",
    "6 Platforms Unified",
    "Brand Campaigns",
    "Real Estate SEO",
    "Lease & Vendor Ops",
    "Short-Form Reels",
    "Press-Ready Print",
    "Async Workflows",
    "Clinical Documentation",
    "Audience Growth",
    "Editorial Calendars",
    "Visual Systems",
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    index: "01",
    title: "Scattered Channels → One Cohesive Engine",
    description:
      "Fixes inconsistent posting and fragmented visuals by unifying strategy, design, captions, and publishing under a single monthly calendar.",
    points: [
      "6-platform publishing cadence (IG, TikTok, LinkedIn, FB, YT, Telegram)",
      "Scroll-stopping reels, carousels & campaign visuals",
      "Engagement tracking & format iteration",
    ],
  },
  {
    index: "02",
    title: "Unconverted Traffic → Clear Buyer Copy",
    description:
      "Replaces vague property descriptions with structured listings, SEO articles, and neighborhood guides that answer buyer questions upfront.",
    points: [
      "Persuasive listings, brochures & launch copy",
      "Search-friendly real estate guides & market updates",
      "Tight copyediting aligned to brand voice",
    ],
  },
  {
    index: "03",
    title: "Manual Handoffs → Calm Property Ops",
    description:
      "Eliminates missed renewals, stalled vendor tickets, and buried files with clean tracking, proactive updates, and confidential record-keeping.",
    points: [
      "Owner, tenant & vendor coordination workflows",
      "Lease, inspection & compliance file accuracy",
      "Clear weekly status reporting for leadership",
    ],
  },
  {
    index: "04",
    title: "High-Stakes Inquiries → Trusted Care Comms",
    description:
      "Brings clinical nursing rigor and calm, empathetic explanations to remote patient support, telehealth scheduling, and health content.",
    points: [
      "Accurate, confidential clinical documentation",
      "Plain-language patient & family education",
      "Calm triage and multidisciplinary coordination",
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
    role: "Lead Designer, Video Editor & Social Media Manager",
    metric: "6 Channels",
    metricLabel: "Unified under one milestone identity",
    summary:
      "Turned a decade-long engineering milestone into a cohesive multi-channel rollout spanning graphics, promotional reels, and executive-ready print collateral.",
    challenge:
      "Corporate milestones often fragment across teams—looking formal on LinkedIn, outdated on Instagram, and mismatched in event print materials.",
    approach:
      "Built a single modular visual system and sequenced release calendar covering teaser reels, commemorative carousels, corporate captions, and physical branding assets.",
    outcome:
      "Aligned executive messaging and audience-facing visuals across all six platforms and offline touchpoints without extra agency overhead.",
    impactPoints: [
      "Unified visual language across Instagram, LinkedIn, Facebook, TikTok, YouTube & Telegram",
      "Shipped both digital campaign assets and print/event materials from one design kit",
      "Replaced ad-hoc anniversary posts with a scheduled, progressive rollout",
    ],
    platforms: ["Instagram", "LinkedIn", "Facebook", "TikTok", "YouTube", "Telegram"],
    deliverables: [
      "Milestone Visual System",
      "Commemorative Social Series",
      "Promotional Reels",
      "Print & Event Materials",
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
    role: "Real Estate Writer & Social Campaign Designer",
    metric: "Web → Social",
    metricLabel: "End-to-end property content funnel",
    summary:
      "Eliminated disconnected property marketing by pairing clear SEO listings and buyer guides directly with architectural launch graphics and social calendars.",
    challenge:
      "Prospective buyers and investors were dropping off when listings lacked clarity or social posts failed to match web property details.",
    approach:
      "Authored accurate, scannable property descriptions, market updates, and neighborhood guides—then repackaged each insight into platform-native carousels and promo captions.",
    outcome:
      "Gave sales and marketing teams a consistent, trustworthy message from first social impression straight through to detailed buyer education.",
    impactPoints: [
      "Converted complex housing trends into scannable guides for buyers, renters & investors",
      "Synced written property briefs directly with visual launch calendars",
      "Delivered editorial copy independently on deadline with brokers & editors",
    ],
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
      "SEO Blog Articles",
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
    role: "Virtual Property & Workflow Coordinator",
    metric: "Zero Drift",
    metricLabel: "Owners, tenants & deadlines aligned",
    summary:
      "Replaced reactive follow-ups and scattered spreadsheets with repeatable tracking for leases, vendor scheduling, compliance files, and editorial sprints.",
    challenge:
      "Multi-stakeholder operations break down quickly when renewals, maintenance requests, and content approvals live in disconnected email threads.",
    approach:
      "Introduced structured documentation folders, renewal & inspection checklists, vendor scheduling logs, and weekly async planning sprints with clear status ownership.",
    outcome:
      "Improved response speed, audit-ready confidentiality, and predictable execution across both property portfolios and digital publishing queues.",
    impactPoints: [
      "Centralized leases, renewals, inspections & compliance docs with strict confidentiality",
      "Streamlined vendor & maintenance handoffs between owners and tenants",
      "Eliminated last-minute content scrambles via weekly editorial sprint templates",
    ],
    platforms: ["CRM & Property Software", "Google Workspace", "Video Conferencing"],
    deliverables: [
      "Lease & Renewal Tracker",
      "Vendor Scheduling System",
      "Compliance Documentation",
      "Editorial Sprint Calendar",
    ],
    tools: ["Google Workspace", "Microsoft Office", "CRM", "Video Conferencing"],
    image: "/images/campaign-editorial.jpg",
    imageAlt:
      "Overhead flatlay of strategist desk with blank ivory layout cards and coral tabs",
    accent: "#5A6B53",
  },
  {
    id: "telehealth-clinical-coordination",
    index: "04",
    title: "Clinical Care & Empathetic Communication",
    client: "Healthcare & Telehealth Ops",
    year: "Clinical Practice",
    category: "Care & Comms",
    role: "Nursing Professional & Care Coordinator",
    metric: "High-Trust",
    metricLabel: "Precision under urgent conditions",
    summary:
      "Delivered accurate clinical documentation, multidisciplinary prioritization, and plain-language patient education built for telehealth and remote care teams.",
    challenge:
      "Patients and families often feel overwhelmed by medical plans, while high-pressure environments leave zero room for documentation errors or missed escalations.",
    approach:
      "Combined structured patient assessments with calm, empathetic communication, strict privacy compliance, and synchronized team handoffs across shifting priorities.",
    outcome:
      "Reduced confusion around care plans and strengthened safety standards—bringing reliable triage and clear written communication straight into remote clinical roles.",
    impactPoints: [
      "Maintained precise, confidential clinical records during high-pressure shifts",
      "Translated complex health topics into calm, actionable family education",
      "Coordinated urgent priorities across multidisciplinary healthcare teams",
    ],
    platforms: ["Telehealth", "Patient Education", "Health Content"],
    deliverables: [
      "Clinical Documentation",
      "Care-Plan Patient Guides",
      "Multidisciplinary Scheduling",
      "Calm Triage Support",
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
    role: "Remote Communication & Visual Designer",
    metric: "Remote Sync",
    metricLabel: "Consistent branding across events",
    summary:
      "Upgraded event promotion and community outreach with unified campaign visuals, short videos, and engagement-led iteration—100% remotely.",
    challenge:
      "Remote volunteer and communication teams frequently ship mismatched event graphics and miss peak audience windows.",
    approach:
      "Standardized repeatable templates for posters, social posts, and short videos, while actively tracking post engagement to refine timing and visual hooks.",
    outcome:
      "Delivered dignified, cohesive branding across every community announcement and continuously sharpened content for stronger audience reach.",
    impactPoints: [
      "Standardized visual identity across event posters, images & short videos",
      "Collaborated seamlessly with a distributed communication team",
      "Monitored engagement trends and iteratively improved post performance",
    ],
    platforms: ["Instagram", "Facebook", "Telegram"],
    deliverables: [
      "Event Posters & Flyers",
      "Social Campaign Visuals",
      "Short Event Videos",
      "Engagement Optimization",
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
    role: "Full-Time Graphic Designer",
    metric: "4 Years",
    metricLabel: "Press-ready delivery on deadline",
    summary:
      "Turned tight-turnaround client briefs into press-ready banners, posters, flyers, and brochures—balancing speed with consistent production quality.",
    challenge:
      "Printing agencies juggle competing client deadlines where a single layout, bleed, or brand-color mistake causes costly reprints.",
    approach:
      "Worked directly with publishers and clients to lock requirements early, apply clean typographic hierarchy, and deliver verified print- and web-ready files.",
    outcome:
      "Four consecutive years of dependable, quality-checked marketing deliverables shipped under fast-moving agency timelines.",
    impactPoints: [
      "Delivered banners, posters, flyers, brochures & web graphics on tight turnarounds",
      "Translated raw client briefs directly into polished campaign visuals",
      "Reduced revision cycles through clear publisher & client alignment",
    ],
    platforms: ["Print", "Outdoor Banners", "Web Graphics"],
    deliverables: [
      "Banners & Posters",
      "Flyers & Brochures",
      "Client Branding Assets",
      "Press-Ready Files",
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
    role: "Short-Form Video Editor",
    metric: "Mobile-First",
    metricLabel: "3-second hook pacing for retention",
    summary:
      "Converted static project updates and announcements into dynamic vertical reels and corporate clips built to hold attention on TikTok, Reels & Shorts.",
    challenge:
      "Dense corporate updates and static real-estate photos rarely stop mobile scrollers or generate shares.",
    approach:
      "Re-cut raw footage and milestones with sharp 3-second visual hooks, crisp pacing, clean framing, and branded covers tailored per vertical platform.",
    outcome:
      "Elevated routine updates into polished, shareable video stories that keep feeds active and visually competitive.",
    impactPoints: [
      "Transformed static project updates into engaging vertical promo reels",
      "Tailored pacing, framing & cover thumbnails for IG, TikTok & YouTube",
      "Cut production turnaround time using repeatable ScreenFlow edit workflows",
    ],
    platforms: ["TikTok", "Instagram", "YouTube"],
    deliverables: [
      "Promotional Reels",
      "Project Walkthrough Clips",
      "Corporate Update Videos",
      "Branded Cover Frames",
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
    keyResult:
      "Unified 6 social channels, real-estate campaigns & the 10-year anniversary rollout under one design system.",
    summary:
      "Eliminated fragmented corporate marketing by owning strategy, graphics, short-form video, and campaign rollouts end-to-end.",
    highlights: [
      "Consolidated branding and publishing calendars across Instagram, Facebook, TikTok, LinkedIn, YouTube & Telegram.",
      "Delivered real-estate promotional graphics, project updates, and launch campaigns aligned with sales milestones.",
      "Replaced static announcements with edited short-form reels and corporate storytelling videos.",
      "Co-led visual collateral for the company's 10-year anniversary brand campaign.",
    ],
    tags: [
      "6-Channel Strategy",
      "Real Estate Campaigns",
      "Reels Editing",
      "Photoshop",
      "Illustrator",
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
    keyResult:
      "Turned complex housing trends & specs into clear listings, SEO articles & buyer guides shipped on deadline.",
    summary:
      "Closed the gap between technical property specs and buyer confidence through clear, reader-first copywriting.",
    highlights: [
      "Authored accurate property listings, brochures, and market guides tailored to buyers, renters & investors.",
      "Simplified complex market shifts into scannable, SEO-ready blog articles.",
      "Managed editorial deadlines independently across brokers, editors & remote marketing teams.",
    ],
    tags: [
      "Property Listings",
      "SEO Blog Articles",
      "Neighborhood Guides",
      "Copyediting",
      "Async Delivery",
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
    keyResult:
      "Streamlined owner–tenant–vendor coordination while keeping leases & compliance files audit-ready.",
    summary:
      "Prevented operational bottlenecks and renewal delays through structured tracking and proactive stakeholder communication.",
    highlights: [
      "Coordinated day-to-day workflows smoothly across property owners, tenants & external service vendors.",
      "Maintained accurate, confidential records for leases, renewals, inspections & compliance docs.",
      "Resolved tenant inquiries and upkeep issues promptly to protect retention and property standards.",
    ],
    tags: [
      "Tenant Relations",
      "Lease Tracking",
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
    keyResult:
      "Standardized remote event campaigns & optimized social posts using ongoing engagement tracking.",
    summary:
      "Kept community messaging consistent and high-reach while collaborating remotely across a distributed team.",
    highlights: [
      "Built cohesive graphics, social posts, posters & short videos for timely event promotion.",
      "Aligned distributed team contributors around consistent brand presentation.",
      "Monitored engagement metrics and iterated formats to improve reach.",
    ],
    tags: [
      "Remote Collaboration",
      "Event Visuals",
      "Brand Consistency",
      "Analytics",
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
    keyResult:
      "Delivered error-conscious clinical documentation & calm patient education under high-pressure shifts.",
    summary:
      "Built the triage discipline, confidentiality rigor, and empathetic communication that remote healthcare teams depend on.",
    highlights: [
      "Maintained precise, confidential clinical documentation while executing evidence-based care.",
      "Educated patients and families clearly—directly transferable to telehealth support & health content.",
      "Coordinated urgent priorities across multidisciplinary teams without compromising safety standards.",
    ],
    tags: [
      "Clinical Docs",
      "Care Coordination",
      "Health Education",
      "Crisis Prioritization",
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
    keyResult:
      "4 consecutive years delivering press-ready banners, posters, flyers & brochures under tight deadlines.",
    summary:
      "Translated varied client briefs directly into print-accurate visual deliverables with zero quality compromise.",
    highlights: [
      "Designed banners, posters, flyers, brochures & campaign visuals tailored to client brand needs.",
      "Partnered closely with publishers and clients to minimize revisions and hit press schedules.",
      "Maintained consistent production standards across simultaneous fast-turnaround jobs.",
    ],
    tags: [
      "Print Production",
      "Web Graphics",
      "Client Delivery",
      "Photoshop",
      "Illustrator",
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
