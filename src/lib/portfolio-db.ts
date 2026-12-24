import { prisma } from "./prisma";
import {
  EXPERIENCE as FALLBACK_EXPERIENCE,
  LANGUAGES as FALLBACK_LANGUAGES,
  PROFILE as FALLBACK_PROFILE,
  PROJECTS as FALLBACK_PROJECTS,
  SERVICES as FALLBACK_SERVICES,
  SKILLS as FALLBACK_SKILLS,
} from "@/data/portfolio";

export interface PortfolioProfile {
  name: string;
  monogram: string;
  role: string;
  tagline: string;
  location: string;
  secondAddress?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  tiktokUrl?: string;
  youtubeUrl?: string;
  xUrl?: string;
  behanceUrl?: string;
  websiteUrl?: string;
  contactEmail?: string;
  phone: string;
  phoneDisplay: string;
  whatsappUrl: string;
  linkedinUrl: string;
  linkedinLabel: string;
  availability: string;
  heroLead: string;
  about: string;
  targetRoles: string[];
  fieldOfWork: string[];
  remoteReadiness: { label: string; value: string }[];
  stats: { value: string; label: string }[];
  marqueeItems: string[];
}

export interface PortfolioMediaAsset {
  id: string;
  title: string;
  caption: string;
  fileType: string;
  category: string;
  bucketKey: string | null;
  url: string;
  mimeType: string;
  sizeBytes: number;
  featured: boolean;
  sortOrder: number;
  projectId: string | null;
  projectTitle?: string | null;
  createdAt: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  index: string;
  title: string;
  client: string;
  year: string;
  category: string;
  featured: boolean;
  published: boolean;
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
  sortOrder: number;
  media: PortfolioMediaAsset[];
}

export interface PortfolioExperience {
  id: string;
  slug: string;
  index: string;
  domain: string;
  role: string;
  company: string;
  employmentType: string;
  mode: string;
  period: string;
  current: boolean;
  keyResult: string;
  summary: string;
  highlights: string[];
  tags: string[];
  sortOrder: number;
}

export interface PortfolioService {
  id: string;
  index: string;
  title: string;
  description: string;
  points: string[];
  sortOrder: number;
}

export interface PortfolioSkill {
  id: string;
  name: string;
  category: string;
  sortOrder: number;
}

export interface PortfolioLanguage {
  id: string;
  name: string;
  proficiency: string;
  levelPercent: number;
  sortOrder: number;
}

export interface PortfolioData {
  profile: PortfolioProfile;
  projects: PortfolioProject[];
  media: PortfolioMediaAsset[];
  experience: PortfolioExperience[];
  services: PortfolioService[];
  skills: PortfolioSkill[];
  languages: PortfolioLanguage[];
}

export async function getPortfolioData(options?: {
  includeUnpublished?: boolean;
}): Promise<PortfolioData> {
  const includeUnpublished = Boolean(options?.includeUnpublished);
  try {
    const [
      profileRow,
      projectRows,
      mediaRows,
      experienceRows,
      serviceRows,
      skillRows,
      languageRows,
    ] = await Promise.all([
      prisma.profile.findUnique({ where: { id: "default" } }),
      prisma.project.findMany({
        where: includeUnpublished ? undefined : { published: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        include: {
          media: {
            orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
          },
        },
      }),
      prisma.mediaAsset.findMany({
        orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
        include: { project: { select: { title: true } } },
      }),
      prisma.experience.findMany({
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      }),
      prisma.service.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.skill.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }),
      prisma.language.findMany({ orderBy: { sortOrder: "asc" } }),
    ]);

    const profile: PortfolioProfile = profileRow
      ? {
          name: profileRow.name,
          monogram: profileRow.monogram,
          role: profileRow.role,
          tagline: profileRow.tagline,
          location: profileRow.location,
          secondAddress: profileRow.secondAddress,
          instagramUrl: profileRow.instagramUrl,
          facebookUrl: profileRow.facebookUrl,
          tiktokUrl: profileRow.tiktokUrl,
          youtubeUrl: profileRow.youtubeUrl,
          xUrl: profileRow.xUrl,
          behanceUrl: profileRow.behanceUrl,
          websiteUrl: profileRow.websiteUrl,
          contactEmail: profileRow.contactEmail,
          phone: profileRow.phone,
          phoneDisplay: profileRow.phoneDisplay,
          whatsappUrl: profileRow.whatsappUrl,
          linkedinUrl: profileRow.linkedinUrl,
          linkedinLabel: profileRow.linkedinLabel,
          availability: profileRow.availability,
          heroLead: profileRow.heroLead,
          about: profileRow.about,
          targetRoles: profileRow.targetRoles,
          fieldOfWork: profileRow.fieldOfWork,
          remoteReadiness: profileRow.remoteReadiness as {
            label: string;
            value: string;
          }[],
          stats: profileRow.stats as { value: string; label: string }[],
          marqueeItems: profileRow.marqueeItems,
        }
      : { ...FALLBACK_PROFILE };

    const projects: PortfolioProject[] = projectRows.map((p) => ({
      id: p.id,
      slug: p.slug,
      index: p.index,
      title: p.title,
      client: p.client,
      year: p.year,
      category: p.category,
      featured: p.featured,
      published: p.published,
      summary: p.summary,
      challenge: p.challenge,
      approach: p.approach,
      outcome: p.outcome,
      metric: p.metric,
      metricLabel: p.metricLabel,
      role: p.role,
      impactPoints: p.impactPoints,
      platforms: p.platforms,
      deliverables: p.deliverables,
      tools: p.tools,
      image: p.image,
      imageAlt: p.imageAlt,
      accent: p.accent,
      sortOrder: p.sortOrder,
      media: p.media.map((m) => ({
        id: m.id,
        title: m.title,
        caption: m.caption,
        fileType: m.fileType,
        category: m.category,
        bucketKey: m.bucketKey,
        url: m.url,
        mimeType: m.mimeType,
        sizeBytes: m.sizeBytes,
        featured: m.featured,
        sortOrder: m.sortOrder,
        projectId: m.projectId,
        createdAt: m.createdAt.toISOString(),
      })),
    }));

    const media: PortfolioMediaAsset[] = mediaRows.map((m) => ({
      id: m.id,
      title: m.title,
      caption: m.caption,
      fileType: m.fileType,
      category: m.category,
      bucketKey: m.bucketKey,
      url: m.url,
      mimeType: m.mimeType,
      sizeBytes: m.sizeBytes,
      featured: m.featured,
      sortOrder: m.sortOrder,
      projectId: m.projectId,
      projectTitle: m.project?.title ?? null,
      createdAt: m.createdAt.toISOString(),
    }));

    return {
      profile,
      projects,
      media,
      experience: experienceRows.map((e) => ({
        id: e.id,
        slug: e.slug,
        index: e.index,
        domain: e.domain,
        role: e.role,
        company: e.company,
        employmentType: e.employmentType,
        mode: e.mode,
        period: e.period,
        current: e.current,
        keyResult: e.keyResult,
        summary: e.summary,
        highlights: e.highlights,
        tags: e.tags,
        sortOrder: e.sortOrder,
      })),
      services: serviceRows.map((s) => ({
        id: s.id,
        index: s.index,
        title: s.title,
        description: s.description,
        points: s.points,
        sortOrder: s.sortOrder,
      })),
      skills: skillRows.map((sk) => ({
        id: sk.id,
        name: sk.name,
        category: sk.category,
        sortOrder: sk.sortOrder,
      })),
      languages: languageRows.map((l) => ({
        id: l.id,
        name: l.name,
        proficiency: l.proficiency,
        levelPercent: l.levelPercent,
        sortOrder: l.sortOrder,
      })),
    };
  } catch (error) {
    console.error("Failed to load portfolio from Neon Postgres, using fallback:", error);
    return {
      profile: { ...FALLBACK_PROFILE },
      projects: FALLBACK_PROJECTS.map((p, i) => ({
        ...p,
        slug: p.id,
        featured: Boolean(p.featured),
        published: true,
        sortOrder: i,
        media: [],
      })),
      media: [],
      experience: FALLBACK_EXPERIENCE.map((e, i) => ({
        ...e,
        slug: e.id,
        current: Boolean(e.current),
        sortOrder: i,
      })),
      services: FALLBACK_SERVICES.map((s, i) => ({
        ...s,
        id: s.index,
        sortOrder: i,
      })),
      skills: FALLBACK_SKILLS.map((sk, i) => ({
        ...sk,
        id: sk.name,
        sortOrder: i,
      })),
      languages: FALLBACK_LANGUAGES.map((l, i) => ({
        ...l,
        id: l.name,
        sortOrder: i,
      })),
    };
  }
}
