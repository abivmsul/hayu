"use client";
import {LanguageEditor} from "./LanguageEditor";
import {Picker} from "./Picker";
import {channels} from "./SocialLinks";
import { Player } from "./Player";

import { useRef, useState, type DragEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  FileText,
  Film,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  UploadCloud,
  User,
  Briefcase,
} from "lucide-react";
import {
  EXPERIENCE_DOMAINS,
  ExperienceEditModal,
  MEDIA_CATEGORIES,
  MediaEditModal,
  PROJECT_CATEGORIES,
  ProjectEditModal,
} from "./AdminEditModals";
import type {
  PortfolioData,
  PortfolioExperience,
  PortfolioMediaAsset,
  PortfolioProject,
  PortfolioSkill,
} from "@/lib/portfolio-db";

export interface AdminInquiry {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  status: string;
  createdAt: string;
}

interface AdminStudioProps {
  initialAuthenticated: boolean;
  passwordConfigured: boolean;
  initialData: PortfolioData | null;
  initialInquiries: AdminInquiry[];
}

type TabKey = "media" | "projects" | "experience" | "profile" | "inquiries";

const SKILL_CATEGORIES = [
  "Social & Design",
  "Real Estate",
  "Healthcare",
  "Remote Ops",
];

function formatBytes(bytes: number): string {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AdminStudio({
  initialAuthenticated,
  passwordConfigured,
  initialData,
  initialInquiries,
}: AdminStudioProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<TabKey>("media");
  const [toast, setToast] = useState<string>("");

  const [data, setData] = useState<PortfolioData | null>(initialData);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>(initialInquiries);

  // Edit modals state
  const [editingMedia, setEditingMedia] = useState<PortfolioMediaAsset | null>(
    null
  );
  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(
    null
  );
  const [editingExperience, setEditingExperience] =
    useState<PortfolioExperience | null>(null);

  const [link,setLink]=useState("");
  const [savingLink,setSavingLink]=useState(false);
  async function saveLink(){
    setSavingLink(true);
    try{
      const res=await fetch("/api/media",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({title:uploadTitle.trim()||"Video",caption:uploadCaption.trim(),url:link.trim(),
          fileType:"VIDEO",category:"Video",featured:uploadFeatured,projectId:uploadProjectId||null,mimeType:"text/uri-list"})});
      if(!res.ok)throw new Error();
      const asset=await res.json();
      setData(prev=>prev && ({...prev,media:[asset,...prev.media],projects:prev.projects.map(p=>p.id===asset.projectId?{...p,media:[...p.media,asset]}:p)}));
      setLink("");
      setToast("Video added");
    }catch{setToast("Could not save video. Check the HTTPS link and try again.")}
    finally{setSavingLink(false)}
  }
  // Upload state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadCaption, setUploadCaption] = useState("");
  const [uploadCategory, setUploadCategory] = useState("Graphics");
  const [uploadProjectId, setUploadProjectId] = useState("");
  const [uploadFeatured, setUploadFeatured] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // New project form
  const [projTitle, setProjTitle] = useState("");
  const [projClient, setProjClient] = useState("");
  const [projYear, setProjYear] = useState("2026");
  const [projCategory, setProjCategory] = useState("Social Media");
  const [projSummary, setProjSummary] = useState("");
  const [projMetric, setProjMetric] = useState("");
  const [projMetricLabel, setProjMetricLabel] = useState("");
  const [projRole, setProjRole] = useState("");
  const [projImage, setProjImage] = useState("");
  const [projCoverAssetId, setProjCoverAssetId] = useState<string | null>(null);
  const [projCoverUploading, setProjCoverUploading] = useState(false);
  const projCoverInputRef = useRef<HTMLInputElement | null>(null);
  const [projPlatforms, setProjPlatforms] = useState("Instagram, TikTok, LinkedIn");
  const [projDeliverables, setProjDeliverables] = useState(
    "Social Campaign, Brand Graphics"
  );
  const [projTools, setProjTools] = useState("Adobe Photoshop, Canva");
  const [projFeatured, setProjFeatured] = useState(false);
  const [savingProject, setSavingProject] = useState(false);

  // New experience form
  const [expDomain, setExpDomain] = useState("Social & Creative");
  const [expRole, setExpRole] = useState("");
  const [expCompany, setExpCompany] = useState("");
  const [expType, setExpType] = useState("Full Time");
  const [expMode, setExpMode] = useState("Remote");
  const [expPeriod, setExpPeriod] = useState("2026 — Present");
  const [expCurrent, setExpCurrent] = useState(false);
  const [expKeyResult, setExpKeyResult] = useState("");
  const [expSummary, setExpSummary] = useState("");
  const [expHighlights, setExpHighlights] = useState("");
  const [expTags, setExpTags] = useState("");
  const [savingExp, setSavingExp] = useState(false);

  // New skill form
  const [skillName, setSkillName] = useState("");
  const [skillCategory, setSkillCategory] = useState("Social & Design");

  // Profile form
  const [profileSaving, setProfileSaving] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const refreshAll = async () => {
    const [pRes, iRes] = await Promise.all([
      fetch("/api/portfolio", { cache: "no-store" }),
      fetch("/api/inquiries", { cache: "no-store" }),
    ]);
    if (pRes.ok) setData(await pRes.json());
    if (iRes.ok) setInquiries(await iRes.json());
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthError(json.error || "Sign-in failed.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      await refreshAll();
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
  };

  const uploadSingleFile = async (file: File) => {
    const largeVideoThreshold = 45 * 1024 * 1024;
    if (file.size > largeVideoThreshold) {
      // Direct presigned S3 PUT for large videos
      const presignRes = await fetch("/api/upload/presign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filename: file.name,
          contentType: file.type || "application/octet-stream",
        }),
      });
      if (!presignRes.ok) {
        throw new Error("Failed to prepare direct upload URL.");
      }
      const { uploadUrl, publicUrl, key, fileType } = await presignRes.json();
      const putRes = await fetch(uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type || "application/octet-stream" },
        body: file,
      });
      if (!putRes.ok) {
        throw new Error("Direct upload to Neon Object Storage failed.");
      }
      const saveRes = await fetch("/api/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title:
            uploadTitle.trim() ||
            file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
          caption: uploadCaption.trim(),
          fileType,
          category: uploadCategory,
          bucketKey: key,
          url: publicUrl,
          mimeType: file.type || "application/octet-stream",
          sizeBytes: file.size,
          featured: uploadFeatured,
          projectId: uploadProjectId || null,
        }),
      });
      if (!saveRes.ok) throw new Error("Failed to save uploaded media metadata.");
      return (await saveRes.json()) as PortfolioMediaAsset;
    }

    const formData = new FormData();
    formData.append("file", file);
    if (uploadTitle.trim()) formData.append("title", uploadTitle.trim());
    if (uploadCaption.trim()) formData.append("caption", uploadCaption.trim());
    formData.append("category", uploadCategory);
    if (uploadProjectId) formData.append("projectId", uploadProjectId);
    formData.append("featured", String(uploadFeatured));

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Upload failed for ${file.name}`);
    }
    return (await res.json()) as PortfolioMediaAsset;
  };

  const handleFilesSelected = async (files: FileList | File[]) => {
    const list = Array.from(files);
    if (list.length === 0) return;
    setUploading(true);
    try {
      const created: PortfolioMediaAsset[] = [];
      for (let i = 0; i < list.length; i++) {
        setUploadProgress(`Uploading ${i + 1} of ${list.length}: ${list[i].name}...`);
        const asset = await uploadSingleFile(list[i]);
        created.push(asset);
      }
      setData((prev) =>
        prev ? { ...prev, media: [...created.reverse(), ...prev.media] } : prev
      );
      setUploadTitle("");
      setUploadCaption("");
      showToast(
        created.length === 1
          ? `Uploaded "${created[0].title}" to Neon Object Storage.`
          : `Uploaded ${created.length} files to Neon Object Storage.`
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      setUploadProgress("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files?.length) {
      void handleFilesSelected(e.dataTransfer.files);
    }
  };

  const handleDeleteMedia = async (asset: PortfolioMediaAsset) => {
    const res = await fetch(`/api/media/${asset.id}`, { method: "DELETE" });
    if (res.ok) {
      setData((prev) =>
        prev
          ? { ...prev, media: prev.media.filter((m) => m.id !== asset.id) }
          : prev
      );
      showToast("Deleted asset.");
    }
  };

  const handleToggleFeaturedMedia = async (asset: PortfolioMediaAsset) => {
    const res = await fetch(`/api/media/${asset.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ featured: !asset.featured }),
    });
    if (res.ok) {
      const updated = await res.json();
      const normalized: PortfolioMediaAsset = {
        ...updated,
        projectTitle: updated.project?.title ?? asset.projectTitle ?? null,
        createdAt:
          typeof updated.createdAt === "string"
            ? updated.createdAt
            : asset.createdAt,
      };
      setData((prev) =>
        prev
          ? {
              ...prev,
              media: prev.media
                .map((m) => (m.id === asset.id ? normalized : m))
                .sort((a, b) => {
                  if (a.featured !== b.featured) return a.featured ? -1 : 1;
                  return a.sortOrder - b.sortOrder;
                }),
            }
          : prev
      );
      showToast(
        normalized.featured
          ? `Featured "${normalized.title}".`
          : `Unfeatured "${normalized.title}".`
      );
    }
  };

  const handleNewProjectCoverUpload = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      showToast("Please choose an image file (PNG, JPG, WebP, etc.) for the cover.");
      return;
    }
    setProjCoverUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append(
        "title",
        projTitle.trim()
          ? `${projTitle.trim()} — Cover`
          : file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ")
      );
      formData.append(
        "category",
        projCategory === "Real Estate & Ops"
          ? "Real Estate"
          : projCategory === "Brand & Print"
            ? "Branding"
            : projCategory === "Care & Comms"
              ? "Care & Comms"
              : "Graphics"
      );

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Cover upload failed.");
        return;
      }
      const created = await res.json();
      const normalized: PortfolioMediaAsset = {
        ...created,
        projectTitle: created.project?.title ?? null,
        createdAt:
          typeof created.createdAt === "string"
            ? created.createdAt
            : new Date(created.createdAt).toISOString(),
      };
      setData((prev) =>
        prev ? { ...prev, media: [normalized, ...prev.media] } : prev
      );
      setProjImage(normalized.url);
      setProjCoverAssetId(normalized.id);
      showToast("Cover image uploaded to Neon Object Storage.");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Cover upload failed.");
    } finally {
      setProjCoverUploading(false);
      if (projCoverInputRef.current) projCoverInputRef.current.value = "";
    }
  };

  const handleCreateProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim() || !projSummary.trim()) return;
    setSavingProject(true);
    try {
      const imageChoice =
        projImage.trim() ||
        data?.media.find((m) => m.fileType === "IMAGE")?.url ||
        "/images/campaign-realestate.jpg";

      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: projTitle.trim(),
          client: projClient.trim() || "Portfolio Project",
          year: projYear.trim() || "2026",
          category: projCategory,
          summary: projSummary.trim(),
          metric: projMetric.trim(),
          metricLabel: projMetricLabel.trim(),
          role: projRole.trim(),
          image: imageChoice,
          featured: projFeatured,
          platforms: projPlatforms
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          deliverables: projDeliverables
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          tools: projTools
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        showToast(err.error || "Could not create project.");
        return;
      }
      const created: PortfolioProject = await res.json();
      let attachedMedia: PortfolioMediaAsset[] = [];

      if (projCoverAssetId) {
        const linkRes = await fetch(`/api/media/${projCoverAssetId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ projectId: created.id }),
        });
        if (linkRes.ok) {
          const linked = await linkRes.json();
          const normalizedLinked: PortfolioMediaAsset = {
            ...linked,
            projectTitle: created.title,
            createdAt:
              typeof linked.createdAt === "string"
                ? linked.createdAt
                : new Date(linked.createdAt).toISOString(),
          };
          attachedMedia = [normalizedLinked];
          setData((prev) =>
            prev
              ? {
                  ...prev,
                  media: prev.media.map((m) =>
                    m.id === normalizedLinked.id ? normalizedLinked : m
                  ),
                }
              : prev
          );
        }
      }

      setData((prev) =>
        prev
          ? {
              ...prev,
              projects: [...prev.projects, { ...created, media: attachedMedia }],
            }
          : prev
      );
      setProjTitle("");
      setProjClient("");
      setProjSummary("");
      setProjMetric("");
      setProjMetricLabel("");
      setProjRole("");
      setProjImage("");
      setProjCoverAssetId(null);
      setProjFeatured(false);
      showToast(`Added project "${created.title}".`);
    } finally {
      setSavingProject(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      setData((prev) =>
        prev
          ? { ...prev, projects: prev.projects.filter((p) => p.id !== id) }
          : prev
      );
      showToast("Deleted project.");
    }
  };

  const handleCreateExperience = async (e: FormEvent) => {
    e.preventDefault();
    if (!expRole.trim() || !expCompany.trim() || !expSummary.trim()) return;
    setSavingExp(true);
    try {
      const res = await fetch("/api/experience", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          domain: expDomain,
          role: expRole.trim(),
          company: expCompany.trim(),
          employmentType: expType.trim() || "Full Time",
          mode: expMode.trim() || "Remote",
          period: expPeriod.trim() || "2026",
          current: expCurrent,
          keyResult: expKeyResult.trim(),
          summary: expSummary.trim(),
          highlights: expHighlights
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
          tags: expTags
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });
      if (res.ok) {
        const created: PortfolioExperience = await res.json();
        setData((prev) =>
          prev ? { ...prev, experience: [...prev.experience, created] } : prev
        );
        setExpRole("");
        setExpCompany("");
        setExpKeyResult("");
        setExpSummary("");
        setExpHighlights("");
        setExpTags("");
        showToast("Added experience role.");
      }
    } finally {
      setSavingExp(false);
    }
  };

  const handleDeleteExperience = async (id: string) => {
    const res = await fetch(`/api/experience/${id}`, { method: "DELETE" });
    if (res.ok) {
      setData((prev) =>
        prev
          ? { ...prev, experience: prev.experience.filter((e) => e.id !== id) }
          : prev
      );
      showToast("Removed experience role.");
    }
  };

  const handleAddSkill = async (e: FormEvent) => {
    e.preventDefault();
    if (!skillName.trim()) return;
    const res = await fetch("/api/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: skillName.trim(), category: skillCategory }),
    });
    if (res.ok) {
      const created: PortfolioSkill = await res.json();
      setData((prev) =>
        prev ? { ...prev, skills: [...prev.skills, created] } : prev
      );
      setSkillName("");
      showToast(`Added skill "${created.name}".`);
    } else {
      showToast("Skill already exists.");
    }
  };

  const handleDeleteSkill = async (id: string) => {
    const res = await fetch(`/api/skills/${id}`, { method: "DELETE" });
    if (res.ok) {
      setData((prev) =>
        prev ? { ...prev, skills: prev.skills.filter((s) => s.id !== id) } : prev
      );
    }
  };

  const handleSaveProfile = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!data) return;
    setProfileSaving(true);
    try {
      const fd = new FormData(e.currentTarget);
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(fd.get("name") || "").trim(),
          role: String(fd.get("role") || "").trim(),
          location: String(fd.get("location") || "").trim(),
          phone: String(fd.get("phone") || "").trim(),
          phoneDisplay: String(fd.get("phoneDisplay") || "").trim(),
          secondAddress: String(fd.get("secondAddress") || "").trim(),
          ...Object.fromEntries(channels.map(([key])=>[key,String(fd.get(key)||"").trim()])),
          availability: String(fd.get("availability") || "").trim(),
          heroLead: String(fd.get("heroLead") || "").trim(),
          about: String(fd.get("about") || "").trim(),
        }),
      });
      if (res.ok) {
        await refreshAll();
        showToast("Profile updated live!");
      } else {
        showToast("Check your profile details and HTTPS links, then try again.");
      }
    } finally {
      setProfileSaving(false);
    }
  };

  const handleInquiryStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
      );
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setInquiries((prev) => prev.filter((inq) => inq.id !== id));
      showToast("Deleted inquiry.");
    }
  };

  // Sign-in gate
  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-[0_24px_60px_-28px_rgba(20,19,17,0.22)]">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to portfolio</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                Hayat&apos;s <span className="font-serif italic">Studio</span>
              </h1>
              <p className="text-xs text-[var(--ink-muted)]">
                Neon Postgres + Object Storage CMS
              </p>
            </div>
          </div>

          {!passwordConfigured ? (
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
              <p className="font-semibold">One quick step to unlock Studio:</p>
              <p className="mt-1">
                Add <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono">ADMIN_PASSWORD=your-strong-password</code> to{" "}
                <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono">.env.local</code>{" "}
                and restart the server.
              </p>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="studio-password"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
                >
                  Studio Password
                </label>
                <input
                  id="studio-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your studio password"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              {authError && (
                <p className="text-xs font-medium text-[var(--accent)]">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[#fbf9f5] transition-colors hover:bg-[var(--accent)] disabled:opacity-60"
              >
                {authLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <span>Unlock Studio</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  const newInquiryCount = inquiries.filter((i) => i.status === "NEW").length;

  return (
    <div className="min-h-screen pb-20">
      {/* Top Studio Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[#fbf9f5]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]"
              aria-label="Back to live site"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <p className="text-sm font-semibold leading-none text-[var(--ink)]">
                HM. <span className="font-serif italic text-[var(--accent)]">Studio</span>
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                Live Neon Postgres &amp; Object Storage
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:border-[var(--ink)]"
            >
              View Live Portfolio ↗
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-medium text-[#fbf9f5] hover:bg-[var(--accent)]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-full bg-[var(--ink)] px-5 py-3 text-xs font-medium text-white shadow-xl">
          {toast}
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        {/* Tab switcher */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { key: "media", label: `Media Library (${data?.media.length ?? 0})`, icon: UploadCloud },
              { key: "projects", label: `Projects (${data?.projects.length ?? 0})`, icon: FolderKanban },
              { key: "experience", label: `Experience (${data?.experience.length ?? 0})`, icon: Briefcase },
              { key: "profile", label: "Profile, Skills & Languages", icon: User },
              {
                key: "inquiries",
                label: `Inquiries${newInquiryCount > 0 ? ` (${newInquiryCount} new)` : ` (${inquiries.length})`}`,
                icon: Inbox,
              },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--ink)] text-[#fbf9f5]"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* MEDIA LIBRARY TAB */}
        {tab === "media" && data && (
          <div className="mt-8 space-y-8">
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
              <h2 className="text-xl font-semibold tracking-tight">
                Upload graphics, edited videos &amp; files
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Files are stored directly in your Neon Object Storage bucket (
                <code className="font-mono text-xs">portfolio-media</code>) and
                indexed in Neon Postgres via Prisma. Large videos (&gt;45 MB)
                upload directly via presigned S3 URLs.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <input
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="Optional title (auto-fills from filename)"
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--accent)] focus:outline-none"
                />
                <input
                  value={uploadCaption}
                  onChange={(e) => setUploadCaption(e.target.value)}
                  placeholder="Optional caption or description"
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--accent)] focus:outline-none"
                />
                <Picker aria-label="Media category"
                  value={uploadCategory}
                  onChange={(e) => setUploadCategory(e.target.value)}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--accent)] focus:outline-none"
                >
                  {MEDIA_CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </Picker>
                <Picker aria-label="Attach to project"
                  value={uploadProjectId}
                  onChange={(e) => setUploadProjectId(e.target.value)}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm focus:border-[var(--accent)] focus:outline-none"
                >
                  <option value="">Standalone (no project)</option>
                  {data.projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      Attach to: {p.title}
                    </option>
                  ))}
                </Picker>
              </div>

              <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--ink-muted)]">
                <input
                  type="checkbox"
                  checked={uploadFeatured}
                  onChange={(e) => setUploadFeatured(e.target.checked)}
                  className="accent-[var(--accent)]"
                />
                Feature at top of Visual Archive gallery
              </label>

              <form className="mt-5 flex flex-wrap gap-3" onSubmit={e=>{e.preventDefault();void saveLink()}}>
                <input className="min-w-0 grow rounded-xl border border-[var(--border)] p-3 text-sm" aria-label="Video URL" type="url" pattern="https://.+" required placeholder="https://… YouTube, Shorts, Vimeo, Instagram, TikTok or MP4" value={link} onChange={e=>setLink(e.target.value)}/>
                <button className="pill" disabled={savingLink}>{savingLink?"Saving…":"Add video link"}</button>
                <small className="w-full">Uses the title, caption, project and featured setting above. Links appear under Video.</small>
              </form>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`mt-5 flex cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border-2 border-dashed px-6 py-12 text-center transition-colors ${
                  dragging
                    ? "border-[var(--accent)] bg-[var(--accent-soft)]/50"
                    : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--ink)]/40"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,video/*,.pdf,.doc,.docx,.ppt,.pptx"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files) void handleFilesSelected(e.target.files);
                  }}
                />
                {uploading ? (
                  <>
                    <Loader2 className="h-8 w-8 animate-spin text-[var(--accent)]" />
                    <p className="mt-3 text-sm font-medium">{uploadProgress}</p>
                  </>
                ) : (
                  <>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <UploadCloud className="h-6 w-6" />
                    </span>
                    <p className="mt-3 text-sm font-semibold text-[var(--ink)]">
                      Drag &amp; drop graphics, videos, or PDFs here
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      PNG, JPG, WebP, SVG, GIF, MP4, WebM, MOV, PDF · Select
                      multiple files at once
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Uploaded Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {data.media.map((asset) => (
                <div
                  key={asset.id}
                  className="flex flex-col overflow-hidden rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface)] p-2.5"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[var(--surface-soft)]">
                    {asset.fileType === "IMAGE" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={asset.url}
                        alt={asset.title}
                        className="h-full w-full object-contain"
                      />
                    ) : asset.fileType === "VIDEO" ? (
                      <Player key={asset.url} asset={asset} preview />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-2">
                        <FileText className="h-8 w-8 text-[var(--accent)]" />
                        <span className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                          Document
                        </span>
                      </div>
                    )}
                    <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#fbf9f5]/92 px-2.5 py-1 font-mono text-[10px] uppercase text-[var(--ink)]">
                      {asset.fileType === "VIDEO" ? (
                        <Film className="h-3 w-3 text-[var(--accent)]" />
                      ) : asset.fileType === "IMAGE" ? (
                        <ImageIcon className="h-3 w-3 text-[var(--accent)]" />
                      ) : (
                        <FileText className="h-3 w-3 text-[var(--accent)]" />
                      )}
                      {asset.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-2.5">
                    <div>
                      <p className="line-clamp-1 text-sm font-semibold">
                        {asset.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                        {asset.projectTitle || "Standalone"}{" "}
                        {asset.sizeBytes > 0 ? `· ${formatBytes(asset.sizeBytes)}` : ""}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleToggleFeaturedMedia(asset)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                            asset.featured
                              ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                              : "bg-[var(--surface-soft)] text-[var(--ink-muted)]"
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          {asset.featured ? "Featured" : "Feature"}
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await navigator.clipboard.writeText(asset.url);
                            setCopiedId(asset.id);
                            setTimeout(() => setCopiedId(null), 1500);
                          }}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                          aria-label="Copy asset URL"
                        >
                          {copiedId === asset.id ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setEditingMedia(asset)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                          aria-label={`Edit ${asset.title}`}
                          title="Edit asset"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteMedia(asset)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-red-600 hover:bg-red-50"
                          aria-label="Delete asset"
                          title="Delete asset"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {tab === "projects" && data && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleCreateProject}
              className="space-y-3 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-5"
            >
              <h2 className="text-lg font-semibold">Add Case Study Project</h2>
              <input
                required
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder="Project title *"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  value={projClient}
                  onChange={(e) => setProjClient(e.target.value)}
                  placeholder="Client / Org"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
                />
                <input
                  value={projYear}
                  onChange={(e) => setProjYear(e.target.value)}
                  placeholder="Year"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <Picker aria-label="Project category"
                value={projCategory}
                onChange={(e) => setProjCategory(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              >
                {PROJECT_CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </Picker>
              <textarea
                required
                rows={3}
                value={projSummary}
                onChange={(e) => setProjSummary(e.target.value)}
                placeholder="Problem solved / result summary *"
                className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  value={projMetric}
                  onChange={(e) => setProjMetric(e.target.value)}
                  placeholder="Headline metric (e.g. 6 Channels)"
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
                />
                <input
                  value={projMetricLabel}
                  onChange={(e) => setProjMetricLabel(e.target.value)}
                  placeholder="Outcome label"
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
                />
              </div>
              <input
                value={projRole}
                onChange={(e) => setProjRole(e.target.value)}
                placeholder="Your role on this case"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs"
              />
              <div className="space-y-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Cover Image
                  </span>
                  <button
                    type="button"
                    disabled={projCoverUploading}
                    onClick={() => projCoverInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[11px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-60"
                  >
                    {projCoverUploading ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <UploadCloud className="h-3 w-3" />
                    )}
                    <span>{projCoverUploading ? "Uploading..." : "Upload Cover"}</span>
                  </button>
                  <input
                    ref={projCoverInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void handleNewProjectCoverUpload(file);
                    }}
                  />
                </div>

                {projImage && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={projImage}
                    alt="Selected cover preview"
                    className="aspect-[16/9] w-full rounded-xl object-contain"
                  />
                )}

                <Picker aria-label="Cover image"
                  value={
                    data.media.some(
                      (m) => m.fileType === "IMAGE" && m.url === projImage
                    )
                      ? projImage
                      : ""
                  }
                  onChange={(e) => {
                    setProjImage(e.target.value);
                    const match = data.media.find((m) => m.url === e.target.value);
                    setProjCoverAssetId(match?.id ?? null);
                  }}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs"
                >
                  <option value="">Or pick from Media Library...</option>
                  {data.media
                    .filter((m) => m.fileType === "IMAGE")
                    .map((m) => (
                      <option key={m.id} value={m.url}>
                        {m.title}
                      </option>
                    ))}
                </Picker>

                <input
                  value={projImage}
                  onChange={(e) => {
                    setProjImage(e.target.value);
                    setProjCoverAssetId(null);
                  }}
                  placeholder="Or paste cover image URL"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs"
                />
              </div>
              <input
                value={projPlatforms}
                onChange={(e) => setProjPlatforms(e.target.value)}
                placeholder="Platforms (comma-separated)"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <input
                value={projDeliverables}
                onChange={(e) => setProjDeliverables(e.target.value)}
                placeholder="Deliverables (comma-separated)"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <input
                value={projTools}
                onChange={(e) => setProjTools(e.target.value)}
                placeholder="Tools (comma-separated)"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <label className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                <input
                  type="checkbox"
                  checked={projFeatured}
                  onChange={(e) => setProjFeatured(e.target.checked)}
                  className="accent-[var(--accent)]"
                />
                Feature in Hero card deck
              </label>
              <button
                type="submit"
                disabled={savingProject}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent)]"
              >
                <Plus className="h-4 w-4" />
                <span>{savingProject ? "Saving..." : "Create Project"}</span>
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {data.projects.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-16 w-24 shrink-0 rounded-xl object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="font-mono text-[10px] uppercase text-[var(--accent)]">
                        {p.index} · {p.category} · {p.year}
                      </p>
                      {p.featured && (
                        <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[9px] uppercase text-[var(--accent)]">
                          Featured
                        </span>
                      )}
                      {!p.published && (
                        <span className="rounded-full bg-[var(--surface-soft)] px-2 py-0.5 font-mono text-[9px] uppercase text-[var(--ink-muted)]">
                          Draft
                        </span>
                      )}
                    </div>
                    <p className="truncate text-sm font-semibold">{p.title}</p>
                    <p className="truncate text-xs text-[var(--ink-muted)]">
                      {p.client} · {p.media?.length ?? 0} attached files
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setEditingProject(p)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                      aria-label={`Edit ${p.title}`}
                      title="Edit project"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(p.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-red-600 hover:bg-red-50"
                      aria-label="Delete project"
                      title="Delete project"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EXPERIENCE TAB */}
        {tab === "experience" && data && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleCreateExperience}
              className="space-y-3 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-5"
            >
              <h2 className="text-lg font-semibold">Add Experience Role</h2>
              <Picker aria-label="Experience domain"
                value={expDomain}
                onChange={(e) => setExpDomain(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              >
                {EXPERIENCE_DOMAINS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </Picker>
              <input
                required
                value={expRole}
                onChange={(e) => setExpRole(e.target.value)}
                placeholder="Role / Title *"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <input
                required
                value={expCompany}
                onChange={(e) => setExpCompany(e.target.value)}
                placeholder="Organization / Client *"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <div className="grid grid-cols-3 gap-2">
                <input
                  value={expType}
                  onChange={(e) => setExpType(e.target.value)}
                  placeholder="Type"
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
                />
                <input
                  value={expMode}
                  onChange={(e) => setExpMode(e.target.value)}
                  placeholder="Mode"
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
                />
                <input
                  value={expPeriod}
                  onChange={(e) => setExpPeriod(e.target.value)}
                  placeholder="Dates"
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
                />
              </div>
              <input
                value={expKeyResult}
                onChange={(e) => setExpKeyResult(e.target.value)}
                placeholder="Key result (shown first to managers)"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <textarea
                required
                rows={2}
                value={expSummary}
                onChange={(e) => setExpSummary(e.target.value)}
                placeholder="Problem solved / scope *"
                className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                value={expHighlights}
                onChange={(e) => setExpHighlights(e.target.value)}
                placeholder="Key highlights (one per line)"
                className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <input
                value={expTags}
                onChange={(e) => setExpTags(e.target.value)}
                placeholder="Tags (comma-separated)"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <label className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                <input
                  type="checkbox"
                  checked={expCurrent}
                  onChange={(e) => setExpCurrent(e.target.checked)}
                  className="accent-[var(--accent)]"
                />
                Currently active role
              </label>
              <button
                type="submit"
                disabled={savingExp}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent)]"
              >
                <Plus className="h-4 w-4" />
                <span>{savingExp ? "Saving..." : "Add Experience"}</span>
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {data.experience.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="font-mono text-[10px] uppercase text-[var(--accent)]">
                        {item.domain} · {item.period}
                      </p>
                      {item.current && (
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[9px] uppercase text-emerald-700 ring-1 ring-emerald-200">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm font-semibold">{item.role}</p>
                    <p className="text-xs text-[var(--ink-muted)]">
                      {item.company} · {item.employmentType} · {item.mode}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setEditingExperience(item)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                      aria-label={`Edit ${item.role}`}
                      title="Edit experience"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteExperience(item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-red-600 hover:bg-red-50"
                      aria-label="Delete experience"
                      title="Delete experience"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROFILE & SKILLS TAB */}
        {tab === "profile" && data && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveProfile}
              className="space-y-4 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-7"
            >
              <h2 className="text-lg font-semibold">Edit Public Profile</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  name="name"
                  defaultValue={data.profile.name}
                  placeholder="Full Name"
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
                />
                <input
                  name="location"
                  defaultValue={data.profile.location}
                  placeholder="Location"
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
                />
                <input
                  name="phone"
                  defaultValue={data.profile.phone}
                  placeholder="Phone (+966...)"
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
                />
                <input
                  name="phoneDisplay"
                  defaultValue={data.profile.phoneDisplay}
                  placeholder="Phone Display"
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
                />
              </div>
              <input
                name="role"
                defaultValue={data.profile.role}
                placeholder="Primary Role"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <input
                name="availability"
                defaultValue={data.profile.availability}
                placeholder="Availability badge text"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <label className="block text-sm font-semibold">Second public address
                <input name="secondAddress" maxLength={160} defaultValue={data.profile.secondAddress}
                  placeholder="City, region or country (optional)" className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 font-normal"/>
              </label>
              <fieldset>
                <legend className="font-semibold">Public social links &amp; email</legend>
                <p className="my-2 text-xs text-[var(--ink-muted)]">Use a full HTTPS link. Clear a field to hide its icon.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                 {channels.map(([key,label,Icon])=><label key={key} className="min-w-0 text-sm">
                  <span className="flex items-center gap-2 [&_svg]:size-4"><Icon/>{label}</span>
                  <input type={key==="contactEmail"?"email":"url"} pattern={key==="contactEmail"?undefined:"https://.+"}
                   name={key} defaultValue={data.profile[key]||""} placeholder={key==="contactEmail"?"hello@example.com":"https://"}
                   className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3"/>
                 </label>)}
                </div>
              </fieldset>
              <textarea
                name="heroLead"
                rows={2}
                defaultValue={data.profile.heroLead}
                placeholder="Hero lead sentence"
                className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <textarea
                name="about"
                rows={4}
                defaultValue={data.profile.about}
                placeholder="About bio"
                className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                disabled={profileSaving}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--accent)]"
              >
                {profileSaving ? "Saving..." : "Save Profile Changes"}
              </button>
            </form>

            <div className="space-y-4 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-5">
              <h2 className="text-lg font-semibold">Manage Skills</h2>
              <form onSubmit={handleAddSkill} className="space-y-2.5">
                <input
                  value={skillName}
                  onChange={(e) => setSkillName(e.target.value)}
                  placeholder="New skill name"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm"
                />
                <div className="flex gap-2">
                  <Picker aria-label="Skill category"
                    value={skillCategory}
                    onChange={(e) => setSkillCategory(e.target.value)}
                    className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
                  >
                    {SKILL_CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </Picker>
                  <button
                    type="submit"
                    className="rounded-xl bg-[var(--ink)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent)]"
                  >
                    Add
                  </button>
                </div>
              </form>

              <div className="flex max-h-[380px] flex-wrap gap-1.5 overflow-y-auto pt-2">
                {data.skills.map((s) => (
                  <span
                    key={s.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs"
                  >
                    <span>{s.name}</span>
                    <button
                      type="button"
                      onClick={() => handleDeleteSkill(s.id)}
                      className="text-[var(--ink-muted)] hover:text-red-600"
                      aria-label={`Remove ${s.name}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
            <LanguageEditor items={data.languages} onUpdate={languages=>setData(prev=>prev&&({...prev,languages}))}/>
          </div>
        )}

        {/* INQUIRIES TAB */}
        {tab === "inquiries" && (
          <div className="mt-8 space-y-3">
            {inquiries.length === 0 ? (
              <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-12 text-center text-sm text-[var(--ink-muted)]">
                No inquiries yet. Messages sent through the portfolio contact
                form appear here automatically.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-[1.6rem] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-semibold">
                          {inq.name}
                        </span>
                        <span className="rounded-full bg-[var(--surface-soft)] px-2.5 py-0.5 text-[11px] font-medium">
                          {inq.projectType}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                            inq.status === "NEW"
                              ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                              : "bg-[var(--surface-soft)] text-[var(--ink-muted)]"
                          }`}
                        >
                          {inq.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">
                        {inq.email || "No email provided"} ·{" "}
                        {new Date(inq.createdAt).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {inq.status === "NEW" && (
                        <button
                          type="button"
                          onClick={() => handleInquiryStatus(inq.id, "READ")}
                          className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium hover:border-[var(--ink)]"
                        >
                          Mark read
                        </button>
                      )}
                      {data?.profile.whatsappUrl && (
                        <a
                          href={`${data.profile.whatsappUrl}?text=${encodeURIComponent(
                            `Hi ${inq.name}, thanks for reaching out about ${inq.projectType}!`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-xs font-medium text-white hover:bg-emerald-700"
                        >
                          <MessageCircle className="h-3 w-3" />
                          Reply
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteInquiry(inq.id)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-red-600 hover:bg-red-50"
                        aria-label="Delete inquiry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[var(--ink)]">
                    {inq.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </main>

      {/* Edit Modals */}
      {editingMedia && data && (
        <MediaEditModal
          asset={editingMedia}
          projects={data.projects}
          onClose={() => setEditingMedia(null)}
          onError={(msg) => showToast(msg)}
          onSaved={(updated, setAsCoverForProjectId) => {
            setData((prev) => {
              if (!prev) return prev;
              const nextMedia = prev.media
                .map((m) => (m.id === updated.id ? updated : m))
                .sort((a, b) => {
                  if (a.featured !== b.featured) return a.featured ? -1 : 1;
                  return a.sortOrder - b.sortOrder;
                });
              const nextProjects = prev.projects.map((p) => {
                const without = (p.media ?? []).filter(
                  (m) => m.id !== updated.id
                );
                const withAsset =
                  updated.projectId === p.id ? [...without, updated] : without;
                if (setAsCoverForProjectId === p.id) {
                  return {
                    ...p,
                    image: updated.url,
                    imageAlt: updated.title,
                    media: withAsset,
                  };
                }
                return { ...p, media: withAsset };
              });
              return { ...prev, media: nextMedia, projects: nextProjects };
            });
            setEditingMedia(null);
            showToast(
              setAsCoverForProjectId
                ? `Updated "${updated.title}" & set as project cover.`
                : `Updated "${updated.title}".`
            );
          }}
        />
      )}

      {editingProject && data && (
        <ProjectEditModal
          project={editingProject}
          imageAssets={data.media.filter((m) => m.fileType === "IMAGE")}
          onClose={() => setEditingProject(null)}
          onError={(msg) => showToast(msg)}
          onUploadedAsset={(asset) => {
            setData((prev) => {
              if (!prev) return prev;
              return {
                ...prev,
                media: [asset, ...prev.media],
                projects: prev.projects.map((p) =>
                  p.id === asset.projectId
                    ? { ...p, media: [...(p.media ?? []), asset] }
                    : p
                ),
              };
            });
            showToast("Uploaded new cover image to Neon Object Storage.");
          }}
          onSaved={(updated) => {
            setData((prev) => {
              if (!prev) return prev;
              const nextProjects = prev.projects
                .map((p) => (p.id === updated.id ? updated : p))
                .sort((a, b) => a.sortOrder - b.sortOrder);
              const nextMedia = prev.media.map((m) =>
                m.projectId === updated.id
                  ? { ...m, projectTitle: updated.title }
                  : m
              );
              return { ...prev, projects: nextProjects, media: nextMedia };
            });
            setEditingProject(null);
            showToast(`Updated project "${updated.title}".`);
          }}
        />
      )}

      {editingExperience && (
        <ExperienceEditModal
          item={editingExperience}
          onClose={() => setEditingExperience(null)}
          onError={(msg) => showToast(msg)}
          onSaved={(updated) => {
            setData((prev) => {
              if (!prev) return prev;
              const nextExp = prev.experience
                .map((e) => (e.id === updated.id ? updated : e))
                .sort((a, b) => a.sortOrder - b.sortOrder);
              return { ...prev, experience: nextExp };
            });
            setEditingExperience(null);
            showToast(`Updated "${updated.role}".`);
          }}
        />
      )}
    </div>
  );
}
