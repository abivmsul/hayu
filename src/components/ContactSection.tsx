"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import type { PortfolioProfile } from "@/lib/portfolio-db";

export function ContactSection({ profile }: { profile: PortfolioProfile }) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("Social Media Management");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(profile.phone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Please enter your name and a quick note about the role or project.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType,
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        throw new Error(payload.error || "Could not send message right now.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not send message right now."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappMessageUrl = `${profile.whatsappUrl}?text=${encodeURIComponent(
    `Hi ${profile.name.split(" ")[0]}, I'm ${name || "reaching out"}${email ? ` (${email})` : ""} regarding ${projectType}.\n\n${message}`
  )}`;

  return (
    <section id="contact" className="px-4 pb-16 pt-8 sm:px-6 sm:pb-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2.5rem] bg-[var(--ink)] px-6 py-12 text-[#fbf9f5] shadow-[0_32px_70px_-28px_rgba(20,19,17,0.45)] sm:px-12 sm:py-16"
        >
          {/* Ambient warm glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[var(--accent)]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#e8c5a0]/10 blur-3xl"
          />

          <div className="relative grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left copy & direct links */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff8f78]">
                (06) Let&apos;s Collaborate
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl">
                Ready for your next{" "}
                <span className="font-serif font-normal italic text-[#ff8f78]">
                  remote
                </span>{" "}
                role or campaign?
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
                Available for full-time, part-time, or contract remote
                opportunities in social media management, real estate content &amp;
                operations, and telehealth / clinical coordination.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#fbf9f5] px-6 py-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[#ff8f78] hover:text-[var(--ink)]"
                >
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-5 py-3 text-sm font-medium text-emerald-200 transition-colors hover:border-emerald-300 hover:bg-emerald-500/25"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-[#fbf9f5] transition-colors hover:border-white/50 hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>Copied number!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-white/70" />
                      <span>{profile.phoneDisplay}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-white/65">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#ff8f78]" />
                  {profile.location}
                </span>
                <a
                  href={`tel:${profile.phone}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-[#ff8f78]" />
                  {profile.phone} (Mobile)
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  {profile.linkedinLabel}
                </a>
              </div>
            </div>

            {/* Right interactive inquiry card */}
            <div className="lg:col-span-6">
              <div className="rounded-[1.75rem] border border-white/12 bg-white/[0.06] p-6 backdrop-blur-md sm:p-7">
                {submitted ? (
                  <div className="space-y-4 py-8 text-center">
                    <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                      <Check className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-semibold">
                      Inquiry received, {name.trim().split(" ")[0]}!
                    </h3>
                    <p className="mx-auto max-w-sm text-sm text-white/75">
                      Your message has been saved directly to {profile.name.split(" ")[0]}&apos;s Studio inbox. You can also message immediately on WhatsApp or call.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <a
                        href={whatsappMessageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#ff8f78] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition-opacity hover:opacity-90"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Also send on WhatsApp</span>
                      </a>
                      <a
                        href={`tel:${profile.phone}`}
                        className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
                      >
                        <Phone className="h-4 w-4" />
                        <span>Call Mobile</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName("");
                          setEmail("");
                          setMessage("");
                        }}
                        className="rounded-full px-4 py-2.5 text-sm font-medium text-white/70 hover:text-white"
                      >
                        Send another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    noValidate
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-white/70"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Sara Tadesse"
                          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#ff8f78] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-white/70"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#ff8f78] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-type"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-white/70"
                      >
                        Inquiry Focus
                      </label>
                      <select
                        id="contact-type"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#1e1d1a] px-4 py-3 text-sm text-white focus:border-[#ff8f78] focus:outline-none"
                      >
                        <option>Social Media Management</option>
                        <option>Real Estate Content &amp; Writing</option>
                        <option>Virtual Property &amp; Operations</option>
                        <option>Telehealth / Remote Clinical Coordination</option>
                        <option>Brand, Print &amp; Video Campaign</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-white/70"
                      >
                        Project or Role Note
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share a quick overview of your team, role, timeline, or campaign..."
                        className="w-full resize-none rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#ff8f78] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p
                        className="text-xs font-medium text-[#ff9f8c]"
                        role="alert"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#f25f41] disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Saving inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send inquiry</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
