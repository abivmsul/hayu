"use client";
import {Picker} from "./Picker";

import { useState, type FormEvent } from "react";

import {
  MapPin, User, Mail, BriefcaseBusiness, MessageSquare,
  Check,
  Copy,
  Loader2,

  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {SocialLinks} from "./SocialLinks";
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

  const whatsappMessageUrl = profile.whatsappUrl ? new URL(profile.whatsappUrl) : null;
  whatsappMessageUrl?.searchParams.set("text",
    `Hi ${profile.name.split(" ")[0]}, I'm ${name || "reaching out"} regarding ${projectType}.\n\n${message}`);

  return <section id="contact">
   <div className="spread hello">
    <div>
     <p className="status"><i/>{profile.availability}</p>
     <h2>Say <em>hello.</em></h2>
     <svg aria-hidden="true" viewBox="0 0 385 104" className="paperPlane">
      <path d="M2 50Q58 101 130 53C201 -7 89 9 143 58Q212 118 300 33" fill="none" stroke="#baa6f0" strokeWidth="2" strokeDasharray="6 6"/>
      <g transform="rotate(8 328 40)"><path fill="#c2a7fa" d="M276 36 375 2 346 85 322 58 305 74 301 46Z"/>
      <path fill="#8265bf" d="M301 46 375 2 316 52 305 74Z"/><path fill="#eae1ff" d="M316 52 375 2 346 85Z"/></g>
      <path fill="#ffc2dc" d="M258 4q0 14 14 14-14 0-14 14 0-14-14-14 14 0 14-14"/>
     </svg>
     <SocialLinks profile={profile}/>
     <div className="addresses">
      <div><Phone/><a href={"tel:"+profile.phone}>{profile.phoneDisplay}</a>
       <button aria-label={copied?"Copied":"Copy phone number"} onClick={handleCopyPhone}>{copied?<Check/>:<Copy/>}</button></div>
      {[profile.location,profile.secondAddress].map((place,i)=>place&&<div key={i}><MapPin/>{place}</div>)}
     </div>
    </div>
    <div>
     {submitted ? (
                  <div className="space-y-4 py-8 text-center">
                    <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                      <Check className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-semibold">
                      Inquiry received, {name.trim().split(" ")[0]}!
                    </h3>
                    <p className="mx-auto max-w-sm text-sm text-white/75">
                      Your message is in {profile.name.split(" ")[0]}&apos;s inbox.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      {whatsappMessageUrl && <a
                        href={whatsappMessageUrl.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#d0f777] px-5 py-2.5 text-sm font-semibold text-[#211e2b] transition-opacity hover:opacity-90"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Also send on WhatsApp</span>
                      </a>}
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
                    
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-white/70"
                        >
                          <User/> Your name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Sara Tadesse"
                          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#d0f777] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-white/70"
                        >
                          <Mail/> Email (optional)
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#d0f777] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-type"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-white/70"
                      >
                        <BriefcaseBusiness/> I’m interested in
                      </label>
                      <Picker
                        id="contact-type"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#1e1d1a] px-4 py-3 text-sm text-white focus:border-[#d0f777] focus:outline-none"
                      >
                        <option>Social Media Management</option>
                        <option>Real Estate Content &amp; Writing</option>
                        <option>Virtual Property &amp; Operations</option>
                        <option>Telehealth / Remote Clinical Coordination</option>
                        <option>Brand, Print &amp; Video Campaign</option>
                      </Picker>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-white/70"
                      >
                        <MessageSquare/> Your message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share a quick overview of your team, role, timeline, or campaign..."
                        className="w-full resize-none rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#d0f777] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p
                        className="text-xs font-medium text-white"
                        role="alert"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#693bf6] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#5929d4] disabled:opacity-60"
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
  </section>;
}
