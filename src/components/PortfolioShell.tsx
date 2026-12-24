"use client";

import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PlatformMarquee } from "@/components/PlatformMarquee";
import { WorkSection } from "@/components/WorkSection";
import { MediaGallerySection } from "@/components/MediaGallerySection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CapabilitiesAndSkills } from "@/components/CapabilitiesAndSkills";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import type { PortfolioData } from "@/lib/portfolio-db";

interface PortfolioShellProps {
  data: PortfolioData;
}

export function PortfolioShell({ data }: PortfolioShellProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <Navbar profile={data.profile} />
        <main>
          <Hero profile={data.profile} projects={data.projects} video={data.media.find(m=>m.fileType==="VIDEO")} />
          <PlatformMarquee items={data.profile.marqueeItems} />
          <WorkSection projects={data.projects} />
          <MediaGallerySection media={data.media} projects={data.projects} />
          <ExperienceSection experience={data.experience} />
          <CapabilitiesAndSkills
            profile={data.profile}
            services={data.services}
            skills={data.skills}
            languages={data.languages}
          />
          <ContactSection profile={data.profile} />
        </main>
        <Footer profile={data.profile} />
      </div>
    </MotionConfig>
  );
}
