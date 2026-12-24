"use client";
import {Picker} from "./Picker";

import { useEffect, useRef, useState, type DragEvent, type FormEvent } from "react";
import { FileText, Loader2, Save, UploadCloud, X } from "lucide-react";
import type {
  PortfolioExperience,
  PortfolioMediaAsset,
  PortfolioProject,
} from "@/lib/portfolio-db";

export const MEDIA_CATEGORIES = [
  "Graphics",
  "Video",
  "Branding",
  "Print",
  "Real Estate",
  "Care & Comms",
  "Other",
];

export const PROJECT_CATEGORIES = [
  "Social Media",
  "Real Estate & Ops",
  "Brand & Print",
  "Care & Comms",
  "Short-Form Video",
];

export const EXPERIENCE_DOMAINS = [
  "Social & Creative",
  "Real Estate & Ops",
  "Healthcare",
];

function useEscapeAndLock(onClose: () => void) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);
}

function ModalShell({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string;
  subtitle: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEscapeAndLock(onClose);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#141311]/70 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-6 py-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
              {subtitle}
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight text-[var(--ink)]">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none";

const labelClass =
  "mb-1 block font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]";

/* ---------------- MEDIA EDIT MODAL ---------------- */

interface MediaEditModalProps {
  asset: PortfolioMediaAsset;
  projects: PortfolioProject[];
  onClose: () => void;
  onSaved: (updated: PortfolioMediaAsset, setAsCoverForProjectId?: string) => void;
  onError: (msg: string) => void;
}

export function MediaEditModal({
  asset,
  projects,
  onClose,
  onSaved,
  onError,
}: MediaEditModalProps) {
  const [title, setTitle] = useState(asset.title);
  const [caption, setCaption] = useState(asset.caption || "");
  const [category, setCategory] = useState(asset.category);
  const [projectId, setProjectId] = useState(asset.projectId || "");
  const [featured, setFeatured] = useState(asset.featured);
  const [sortOrder, setSortOrder] = useState(String(asset.sortOrder ?? 0));
  const [setAsCover, setSetAsCover] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      const parsedOrder = Number.parseInt(sortOrder, 10);
      const res = await fetch(`/api/media/${asset.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          caption: caption.trim(),
          category,
          projectId: projectId || null,
          featured,
          sortOrder: Number.isFinite(parsedOrder) ? parsedOrder : 0,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        onError(err.error || "Could not update media asset.");
        return;
      }
      const row = await res.json();

      let coverUpdatedForId: string | undefined;
      if (setAsCover && asset.fileType === "IMAGE" && projectId) {
        const coverRes = await fetch(`/api/projects/${projectId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            image: asset.url,
            imageAlt: title.trim(),
          }),
        });
        if (!coverRes.ok) {
          onError("Media saved, but could not update project cover image.");
        } else {
          coverUpdatedForId = projectId;
        }
      }

      onSaved(
        {
          ...row,
          projectTitle: row.project?.title ?? null,
          createdAt:
            typeof row.createdAt === "string"
              ? row.createdAt
              : new Date(row.createdAt).toISOString(),
        },
        coverUpdatedForId
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalShell
      subtitle={`Edit ${asset.fileType}`}
      title="Edit Media Asset"
      onClose={onClose}
    >
      <div className="mb-5 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)]">
        {asset.fileType === "IMAGE" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset.url}
            alt={title}
            className="max-h-56 w-full object-contain"
          />
        ) : asset.fileType === "VIDEO" ? (
          <video
            src={asset.url}
            controls
            playsInline
            className="max-h-56 w-full bg-black object-contain"
          />
        ) : (
          <div className="flex items-center gap-3 p-4">
            <FileText className="h-6 w-6 text-[var(--accent)]" />
            <a
              href={asset.url}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate text-sm font-medium underline"
            >
              {asset.url}
            </a>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={labelClass} htmlFor="edit-media-title">
            Title *
          </label>
          <input
            id="edit-media-title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="edit-media-caption">
            Caption
          </label>
          <textarea
            id="edit-media-caption"
            rows={3}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className={`${inputClass} resize-none`}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="edit-media-cat">
              Category
            </label>
            <Picker
              id="edit-media-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputClass}
            >
              {MEDIA_CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </Picker>
          </div>
          <div className="sm:col-span-1">
            <label className={labelClass} htmlFor="edit-media-order">
              Sort Order
            </label>
            <input
              id="edit-media-order"
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edit-media-project">
              Attach to Project
            </label>
            <Picker
              id="edit-media-project"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              className={inputClass}
            >
              <option value="">Standalone</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </Picker>
          </div>
        </div>

        <div className="flex flex-wrap gap-5">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--ink)]">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="accent-[var(--accent)]"
            />
            Feature at top of Visual Archive gallery
          </label>

          {asset.fileType === "IMAGE" && projectId && (
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--accent)]">
              <input
                type="checkbox"
                checked={setAsCover}
                onChange={(e) => setSetAsCover(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              Set as cover image for attached project
            </label>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-[#fbf9f5] hover:bg-[var(--accent)] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>{saving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

/* ---------------- PROJECT EDIT MODAL ---------------- */

interface ProjectEditModalProps {
  project: PortfolioProject;
  imageAssets: PortfolioMediaAsset[];
  onClose: () => void;
  onSaved: (updated: PortfolioProject) => void;
  onUploadedAsset: (asset: PortfolioMediaAsset) => void;
  onError: (msg: string) => void;
}

export function ProjectEditModal({
  project,
  imageAssets,
  onClose,
  onSaved,
  onUploadedAsset,
  onError,
}: ProjectEditModalProps) {
  const coverInputRef = useRef<HTMLInputElement | null>(null);
  const [title, setTitle] = useState(project.title);
  const [client, setClient] = useState(project.client);
  const [year, setYear] = useState(project.year);
  const [category, setCategory] = useState(project.category);
  const [summary, setSummary] = useState(project.summary);
  const [challenge, setChallenge] = useState(project.challenge);
  const [approach, setApproach] = useState(project.approach);
  const [outcome, setOutcome] = useState(project.outcome);
  const [metric, setMetric] = useState(project.metric || "");
  const [metricLabel, setMetricLabel] = useState(project.metricLabel || "");
  const [projRole, setProjRole] = useState(project.role || "");
  const [impactPoints, setImpactPoints] = useState(
    (project.impactPoints || []).join("\n")
  );
  const [image, setImage] = useState(project.image);
  const [imageAlt, setImageAlt] = useState(project.imageAlt);
  const [accent, setAccent] = useState(project.accent || "#E84D2E");
  const [platforms, setPlatforms] = useState(project.platforms.join(", "));
  const [deliverables, setDeliverables] = useState(
    project.deliverables.join(", ")
  );
  const [tools, setTools] = useState(project.tools.join(", "));
  const [sortOrder, setSortOrder] = useState(String(project.sortOrder ?? 0));
  const [featured, setFeatured] = useState(project.featured);
  const [published, setPublished] = useState(project.published);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [draggingCover, setDraggingCover] = useState(false);

  const handleCoverUpload = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      onError("Please choose an image file (PNG, JPG, WebP, etc.) for the cover.");
      return;
    }
    setUploadingCover(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", `${title.trim() || project.title} — Cover`);
      formData.append(
        "category",
        category === "Real Estate & Ops"
          ? "Real Estate"
          : category === "Brand & Print"
            ? "Branding"
            : category === "Care & Comms"
              ? "Care & Comms"
              : "Graphics"
      );
      formData.append("projectId", project.id);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        onError(err.error || "Cover image upload failed.");
        return;
      }
      const created = await res.json();
      const normalized: PortfolioMediaAsset = {
        ...created,
        projectTitle: created.project?.title ?? project.title,
        createdAt:
          typeof created.createdAt === "string"
            ? created.createdAt
            : new Date(created.createdAt).toISOString(),
      };
      setImage(normalized.url);
      if (!imageAlt.trim()) setImageAlt(title.trim() || project.title);
      onUploadedAsset(normalized);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Cover image upload failed.");
    } finally {
      setUploadingCover(false);
      if (coverInputRef.current) coverInputRef.current.value = "";
    }
  };

  const handleCoverDrop = (e: DragEvent) => {
    e.preventDefault();
    setDraggingCover(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void handleCoverUpload(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    setSaving(true);
    try {
      const parsedOrder = Number.parseInt(sortOrder, 10);
      const res = await fetch(`/api/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          client: client.trim() || "Portfolio Project",
          year: year.trim() || "2026",
          category,
          summary: summary.trim(),
          challenge: challenge.trim(),
          approach: approach.trim(),
          outcome: outcome.trim(),
          metric: metric.trim(),
          metricLabel: metricLabel.trim(),
          role: projRole.trim(),
          impactPoints: impactPoints
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
          image: image.trim() || project.image,
          imageAlt: imageAlt.trim() || title.trim(),
          accent: accent.trim() || "#E84D2E",
          platforms: platforms
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          deliverables: deliverables
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          tools: tools
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          sortOrder: Number.isFinite(parsedOrder) ? parsedOrder : 0,
          featured,
          published,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        onError(err.error || "Could not update project.");
        return;
      }
      const row = await res.json();
      onSaved({
        ...row,
        media: (row.media ?? project.media ?? []).map(
          (m: PortfolioMediaAsset & { createdAt: string | Date }) => ({
            ...m,
            createdAt:
              typeof m.createdAt === "string"
                ? m.createdAt
                : new Date(m.createdAt).toISOString(),
          })
        ),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalShell
      subtitle={`Project ${project.index}`}
      title="Edit Case Study Project"
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="edit-proj-title">
              Title *
            </label>
            <input
              id="edit-proj-title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edit-proj-client">
              Client / Organization
            </label>
            <input
              id="edit-proj-client"
              required
              value={client}
              onChange={(e) => setClient(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-4">
          <div>
            <label className={labelClass} htmlFor="edit-proj-year">
              Year
            </label>
            <input
              id="edit-proj-year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="edit-proj-cat">
              Category
            </label>
            <Picker
              id="edit-proj-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={inputClass}
            >
              {PROJECT_CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </Picker>
          </div>
          <div>
            <label className={labelClass} htmlFor="edit-proj-order">
              Sort Order
            </label>
            <input
              id="edit-proj-order"
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="edit-proj-summary">
            Summary *
          </label>
          <textarea
            id="edit-proj-summary"
            required
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className={`${inputClass} resize-none`}
          />
        </div>

        <div className="grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)]/35 p-3.5 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="edit-proj-metric">
              Headline Metric
            </label>
            <input
              id="edit-proj-metric"
              value={metric}
              onChange={(e) => setMetric(e.target.value)}
              placeholder="e.g. 6 Channels"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edit-proj-metric-label">
              Metric Subtitle
            </label>
            <input
              id="edit-proj-metric-label"
              value={metricLabel}
              onChange={(e) => setMetricLabel(e.target.value)}
              placeholder="e.g. Unified under 1 identity"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edit-proj-role">
              Your Role
            </label>
            <input
              id="edit-proj-role"
              value={projRole}
              onChange={(e) => setProjRole(e.target.value)}
              placeholder="e.g. Social Media Manager"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="edit-proj-challenge">
              The Problem
            </label>
            <textarea
              id="edit-proj-challenge"
              rows={3}
              value={challenge}
              onChange={(e) => setChallenge(e.target.value)}
              className={`${inputClass} resize-none text-xs`}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edit-proj-approach">
              How It Was Solved
            </label>
            <textarea
              id="edit-proj-approach"
              rows={3}
              value={approach}
              onChange={(e) => setApproach(e.target.value)}
              className={`${inputClass} resize-none text-xs`}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edit-proj-outcome">
              Outcome &amp; Result
            </label>
            <textarea
              id="edit-proj-outcome"
              rows={3}
              value={outcome}
              onChange={(e) => setOutcome(e.target.value)}
              className={`${inputClass} resize-none text-xs`}
            />
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="edit-proj-impact">
            Verified Impact Points (one per line)
          </label>
          <textarea
            id="edit-proj-impact"
            rows={3}
            value={impactPoints}
            onChange={(e) => setImpactPoints(e.target.value)}
            placeholder="One concrete improvement per line..."
            className={`${inputClass} resize-none text-xs`}
          />
        </div>

        {/* Cover Image Uploader + Picker + Preview */}
        <div className="grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3.5 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDraggingCover(true);
              }}
              onDragLeave={() => setDraggingCover(false)}
              onDrop={handleCoverDrop}
              onClick={() => coverInputRef.current?.click()}
              className={`group relative cursor-pointer overflow-hidden rounded-xl border-2 border-dashed transition-colors ${
                draggingCover
                  ? "border-[var(--accent)]"
                  : "border-transparent hover:border-[var(--accent)]/60"
              }`}
              title="Click or drag an image here to replace cover"
            >
              <input
                ref={coverInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleCoverUpload(file);
                }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image || "/images/campaign-realestate.jpg"}
                alt={imageAlt || title}
                className="aspect-[16/10] w-full rounded-[10px] object-contain"
              />
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center rounded-[10px] bg-[#141311]/55 text-white transition-opacity ${
                  uploadingCover || draggingCover
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                }`}
              >
                {uploadingCover ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <UploadCloud className="h-5 w-5" />
                )}
                <span className="mt-1 text-[10px] font-medium">
                  {uploadingCover ? "Uploading..." : "Replace cover"}
                </span>
              </div>
            </div>
            <button
              type="button"
              disabled={uploadingCover}
              onClick={() => coverInputRef.current?.click()}
              className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[11px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-60"
            >
              {uploadingCover ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <UploadCloud className="h-3 w-3" />
              )}
              <span>{uploadingCover ? "Uploading..." : "Upload New Cover"}</span>
            </button>
          </div>
          <div className="space-y-2.5 sm:col-span-8">
            <div>
              <label className={labelClass} htmlFor="edit-proj-pick-img">
                Pick Uploaded Image
              </label>
              <Picker
                id="edit-proj-pick-img"
                value={
                  imageAssets.some((m) => m.url === image) ? image : ""
                }
                onChange={(e) => {
                  if (e.target.value) setImage(e.target.value);
                }}
                className={inputClass}
              >
                <option value="">Keep current / custom URL</option>
                {imageAssets.map((m) => (
                  <option key={m.id} value={m.url}>
                    {m.title}
                  </option>
                ))}
              </Picker>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="edit-proj-img-url">
                  Cover Image URL
                </label>
                <input
                  id="edit-proj-img-url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="edit-proj-accent">
                  Accent Color
                </label>
                <input
                  id="edit-proj-accent"
                  type="color"
                  value={/^#[0-9a-fA-F]{6}$/.test(accent) ? accent : "#E84D2E"}
                  onChange={(e) => setAccent(e.target.value)}
                  className="h-[42px] w-full cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1"
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="edit-proj-alt">
            Image Alt Text
          </label>
          <input
            id="edit-proj-alt"
            value={imageAlt}
            onChange={(e) => setImageAlt(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="edit-proj-platforms">
              Platforms (comma-separated)
            </label>
            <input
              id="edit-proj-platforms"
              value={platforms}
              onChange={(e) => setPlatforms(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edit-proj-deliverables">
              Deliverables (comma-separated)
            </label>
            <input
              id="edit-proj-deliverables"
              value={deliverables}
              onChange={(e) => setDeliverables(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edit-proj-tools">
              Tools (comma-separated)
            </label>
            <input
              id="edit-proj-tools"
              value={tools}
              onChange={(e) => setTools(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-5 pt-1">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--ink)]">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="accent-[var(--accent)]"
            />
            Feature in Hero card deck
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--ink)]">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="accent-[var(--accent)]"
            />
            Published on live portfolio
          </label>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-[#fbf9f5] hover:bg-[var(--accent)] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>{saving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

/* ---------------- EXPERIENCE EDIT MODAL ---------------- */

interface ExperienceEditModalProps {
  item: PortfolioExperience;
  onClose: () => void;
  onSaved: (updated: PortfolioExperience) => void;
  onError: (msg: string) => void;
}

export function ExperienceEditModal({
  item,
  onClose,
  onSaved,
  onError,
}: ExperienceEditModalProps) {
  const [domain, setDomain] = useState(item.domain);
  const [role, setRole] = useState(item.role);
  const [company, setCompany] = useState(item.company);
  const [employmentType, setEmploymentType] = useState(item.employmentType);
  const [mode, setMode] = useState(item.mode);
  const [period, setPeriod] = useState(item.period);
  const [current, setCurrent] = useState(item.current);
  const [keyResult, setKeyResult] = useState(item.keyResult || "");
  const [summary, setSummary] = useState(item.summary);
  const [highlights, setHighlights] = useState(item.highlights.join("\n"));
  const [tags, setTags] = useState(item.tags.join(", "));
  const [sortOrder, setSortOrder] = useState(String(item.sortOrder ?? 0));
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!role.trim() || !company.trim() || !summary.trim()) return;
    setSaving(true);
    try {
      const parsedOrder = Number.parseInt(sortOrder, 10);
      const res = await fetch(`/api/experience/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          domain,
          role: role.trim(),
          company: company.trim(),
          employmentType: employmentType.trim() || "Full Time",
          mode: mode.trim() || "Remote",
          period: period.trim() || "2026",
          current,
          keyResult: keyResult.trim(),
          summary: summary.trim(),
          highlights: highlights
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
          tags: tags
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          sortOrder: Number.isFinite(parsedOrder) ? parsedOrder : 0,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        onError(err.error || "Could not update experience role.");
        return;
      }
      const updated: PortfolioExperience = await res.json();
      onSaved(updated);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalShell
      subtitle={`Experience ${item.index}`}
      title="Edit Experience Role"
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="edit-exp-domain">
              Domain
            </label>
            <Picker
              id="edit-exp-domain"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              className={inputClass}
            >
              {EXPERIENCE_DOMAINS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </Picker>
          </div>
          <div>
            <label className={labelClass} htmlFor="edit-exp-order">
              Sort Order
            </label>
            <input
              id="edit-exp-order"
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="edit-exp-role">
              Role / Title *
            </label>
            <input
              id="edit-exp-role"
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edit-exp-company">
              Organization / Company *
            </label>
            <input
              id="edit-exp-company"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="edit-exp-type">
              Employment Type
            </label>
            <input
              id="edit-exp-type"
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edit-exp-mode">
              Mode
            </label>
            <input
              id="edit-exp-mode"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="edit-exp-period">
              Dates / Period
            </label>
            <input
              id="edit-exp-period"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="edit-exp-key-result">
            Key Result (shown up front to hiring managers)
          </label>
          <input
            id="edit-exp-key-result"
            value={keyResult}
            onChange={(e) => setKeyResult(e.target.value)}
            placeholder="e.g. Unified 6 channels & delivered 10-year anniversary rollout."
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="edit-exp-summary">
            Problem Solved / Scope Summary *
          </label>
          <textarea
            id="edit-exp-summary"
            required
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className={`${inputClass} resize-none`}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="edit-exp-highlights">
            Key Highlights (one per line)
          </label>
          <textarea
            id="edit-exp-highlights"
            rows={4}
            value={highlights}
            onChange={(e) => setHighlights(e.target.value)}
            className={`${inputClass} resize-none`}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="edit-exp-tags">
            Tags (comma-separated)
          </label>
          <input
            id="edit-exp-tags"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className={inputClass}
          />
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--ink)]">
          <input
            type="checkbox"
            checked={current}
            onChange={(e) => setCurrent(e.target.checked)}
            className="accent-[var(--accent)]"
          />
          Currently active role
        </label>

        <div className="flex items-center justify-end gap-2.5 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-[#fbf9f5] hover:bg-[var(--accent)] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>{saving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </form>
    </ModalShell>
  );
}
