import Link from "next/link";
import { ArrowUp } from "lucide-react";
import type { PortfolioProfile } from "@/lib/portfolio-db";

export function Footer({ profile }: { profile: PortfolioProfile }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <a
            href="#top"
            className="flex items-center gap-2 text-lg font-semibold text-[var(--ink)]"
          >
            <span className="font-serif text-2xl italic text-[var(--accent)]">
              {profile.monogram}
            </span>
            <span className="text-sm font-medium">{profile.name}</span>
          </a>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            © {year} {profile.name} · {profile.location} ·{" "}
            <a
              href={`tel:${profile.phone}`}
              className="underline-offset-2 hover:text-[var(--ink)] hover:underline"
            >
              {profile.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[var(--ink-muted)]">
          <a href="#work" className="transition-colors hover:text-[var(--ink)]">
            Work
          </a>
          <a
            href="#studio-gallery"
            className="transition-colors hover:text-[var(--ink)]"
          >
            Gallery
          </a>
          <a
            href="#experience"
            className="transition-colors hover:text-[var(--ink)]"
          >
            Experience
          </a>
          <a
            href="#capabilities"
            className="transition-colors hover:text-[var(--ink)]"
          >
            Capabilities
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--ink)]"
          >
            LinkedIn
          </a>
          <Link
            href="/admin"
            className="transition-colors hover:text-[var(--accent)]"
          >
            Studio
          </Link>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
