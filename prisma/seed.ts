import { config } from "dotenv";
config({ path: ".env.local" });
config();

import { PrismaClient } from "@prisma/client";
import {
  EXPERIENCE,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  SERVICES,
  SKILLS,
} from "../src/data/portfolio";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Hayat Mossa portfolio into Neon Postgres...");

  // 1. Profile singleton
  await prisma.profile.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      name: PROFILE.name,
      monogram: PROFILE.monogram,
      role: PROFILE.role,
      tagline: PROFILE.tagline,
      location: PROFILE.location,
      phone: PROFILE.phone,
      phoneDisplay: PROFILE.phoneDisplay,
      whatsappUrl: PROFILE.whatsappUrl,
      linkedinUrl: PROFILE.linkedinUrl,
      linkedinLabel: PROFILE.linkedinLabel,
      availability: PROFILE.availability,
      heroLead: PROFILE.heroLead,
      about: PROFILE.about,
      targetRoles: PROFILE.targetRoles,
      fieldOfWork: PROFILE.fieldOfWork,
      remoteReadiness: PROFILE.remoteReadiness,
      stats: PROFILE.stats,
      marqueeItems: PROFILE.marqueeItems,
    },
  });

  // 2. Projects
  const projectMap = new Map<string, string>();
  for (let i = 0; i < PROJECTS.length; i++) {
    const p = PROJECTS[i];
    const row = await prisma.project.upsert({
      where: { slug: p.id },
      update: {},
      create: {
        slug: p.id,
        index: p.index,
        title: p.title,
        client: p.client,
        year: p.year,
        category: p.category,
        featured: Boolean(p.featured),
        published: true,
        summary: p.summary,
        challenge: p.challenge,
        approach: p.approach,
        outcome: p.outcome,
        platforms: p.platforms,
        deliverables: p.deliverables,
        tools: p.tools,
        image: p.image,
        imageAlt: p.imageAlt,
        accent: p.accent,
        sortOrder: i,
      },
    });
    projectMap.set(p.id, row.id);
  }

  // 3. Seed curated Media Assets only if table is empty (so user deletions stick)
  const existingMediaCount = await prisma.mediaAsset.count();
  if (existingMediaCount === 0) {
    const starterMedia = [
      {
        title: "Anniversary Stationery & Identity System",
        caption: "Embossed milestone branding suite for Emarosh Engineering.",
        fileType: "IMAGE",
        category: "Branding",
        url: "/images/campaign-anniversary.jpg",
        mimeType: "image/jpeg",
        projectSlug: "emarosh-10-year-anniversary",
        featured: true,
      },
      {
        title: "Architectural Residence Launch Visual",
        caption: "Golden-hour real estate campaign visual for social and listings.",
        fileType: "IMAGE",
        category: "Real Estate",
        url: "/images/campaign-realestate.jpg",
        mimeType: "image/jpeg",
        projectSlug: "real-estate-content-launch",
        featured: true,
      },
      {
        title: "Print Collateral & Brochure Suite",
        caption: "Textured flyers, brochures, posters, and brand swatch cards.",
        fileType: "IMAGE",
        category: "Print",
        url: "/images/campaign-print.jpg",
        mimeType: "image/jpeg",
        projectSlug: "amin-print-collateral",
        featured: true,
      },
      {
        title: "Short-Form Video & Reels Production Setup",
        caption: "Vertical framing setup for Reels, TikTok, and corporate clips.",
        fileType: "IMAGE",
        category: "Video",
        url: "/images/campaign-video.jpg",
        mimeType: "image/jpeg",
        projectSlug: "short-form-reels-series",
        featured: false,
      },
      {
        title: "Community Event Visual Direction",
        caption: "Calm cultural campaign mood for event posters and digital outreach.",
        fileType: "IMAGE",
        category: "Graphics",
        url: "/images/campaign-community.jpg",
        mimeType: "image/jpeg",
        projectSlug: "ifada-community-campaigns",
        featured: false,
      },
      {
        title: "Editorial & Operations Planning System",
        caption: "Structured workflow cards for multi-platform publishing and ops.",
        fileType: "IMAGE",
        category: "Real Estate",
        url: "/images/campaign-editorial.jpg",
        mimeType: "image/jpeg",
        projectSlug: "property-ops-editorial-systems",
        featured: false,
      },
      {
        title: "Remote Clinical Care Workspace",
        caption: "Calm, trustworthy visual mood for telehealth & care coordination.",
        fileType: "IMAGE",
        category: "Care & Comms",
        url: "/images/campaign-care.jpg",
        mimeType: "image/jpeg",
        projectSlug: "telehealth-clinical-coordination",
        featured: false,
      },
    ];

    for (let i = 0; i < starterMedia.length; i++) {
      const m = starterMedia[i];
      await prisma.mediaAsset.create({
        data: {
          title: m.title,
          caption: m.caption,
          fileType: m.fileType,
          category: m.category,
          url: m.url,
          mimeType: m.mimeType,
          featured: m.featured,
          sortOrder: i,
          projectId: projectMap.get(m.projectSlug) ?? null,
        },
      });
    }
  }

  // 4. Experience
  for (let i = 0; i < EXPERIENCE.length; i++) {
    const e = EXPERIENCE[i];
    await prisma.experience.upsert({
      where: { slug: e.id },
      update: {},
      create: {
        slug: e.id,
        index: e.index,
        domain: e.domain,
        role: e.role,
        company: e.company,
        employmentType: e.employmentType,
        mode: e.mode,
        period: e.period,
        current: Boolean(e.current),
        summary: e.summary,
        highlights: e.highlights,
        tags: e.tags,
        sortOrder: i,
      },
    });
  }

  // 5. Services
  for (let i = 0; i < SERVICES.length; i++) {
    const s = SERVICES[i];
    await prisma.service.upsert({
      where: { index: s.index },
      update: {},
      create: {
        index: s.index,
        title: s.title,
        description: s.description,
        points: s.points,
        sortOrder: i,
      },
    });
  }

  // 6. Skills
  for (let i = 0; i < SKILLS.length; i++) {
    const sk = SKILLS[i];
    await prisma.skill.upsert({
      where: { name: sk.name },
      update: {},
      create: {
        name: sk.name,
        category: sk.category,
        sortOrder: i,
      },
    });
  }

  // 7. Languages
  for (let i = 0; i < LANGUAGES.length; i++) {
    const lang = LANGUAGES[i];
    await prisma.language.upsert({
      where: { name: lang.name },
      update: {},
      create: {
        name: lang.name,
        proficiency: lang.proficiency,
        levelPercent: lang.levelPercent,
        sortOrder: i,
      },
    });
  }

  console.log("Seed complete.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
