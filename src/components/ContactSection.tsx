"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | "fallback" | null;
    message: string;
    fallbackMailto?: string;
  }>({ type: null, message: "" });

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please enter a brief subject.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please write a message of at least 10 characters.";
    }
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored silently if blocked
    }
  };

  const handleCopyDraft = async () => {
    try {
      const text = `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard fallback ignored silently if blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: null, message: "" });

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setStatus({
          type: "success",
          message:
            data.message ||
            "Thank you! Your message has been delivered to Md Ashad.",
        });
        setForm({ name: "", email: "", subject: "", message: "" });
        setErrors({});
      } else if (data.code === "EMAIL_NOT_CONFIGURED" && data.fallbackMailto) {
        setStatus({
          type: "fallback",
          message:
            data.message ||
            "Direct server email transport is not configured in this environment yet. You can send this validated message directly via your email client or copy it below.",
          fallbackMailto: data.fallbackMailto,
        });
      } else {
        setStatus({
          type: "error",
          message:
            data.message ||
            "Unable to send message right now. Please try emailing directly.",
        });
      }
    } catch {
      const mailto = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        form.subject
      )}&body=${encodeURIComponent(
        `From: ${form.name} (${form.email})\n\n${form.message}`
      )}`;
      setStatus({
        type: "fallback",
        message:
          "Network error reaching the contact endpoint. You can send your message directly using your email app below.",
        fallbackMailto: mailto,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact Me"
          title="Have a Project in Mind? Let's Build Something Together."
          description="Open to Full Stack Developer, Python Developer, and AI/ML internship or entry-level software engineering opportunities."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5 space-y-4">
            <Reveal>
              <div className="glass-surface rounded-2xl p-6 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="h-10 w-10 rounded-xl bg-blue-500/12 border border-blue-500/20 flex items-center justify-center text-blue-500 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-sm sm:text-base font-medium text-slate-900 dark:text-white hover:text-blue-500 transition-colors break-all"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-blue-500/40 inline-flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-slate-200/80 dark:border-white/10">
                  <div className="h-10 w-10 rounded-xl bg-violet-500/12 border border-violet-500/20 flex items-center justify-center text-violet-500 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Phone
                    </p>
                    <a
                      href={PERSONAL_INFO.phoneHref}
                      className="text-sm sm:text-base font-medium text-slate-900 dark:text-white hover:text-blue-500 transition-colors"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-slate-200/80 dark:border-white/10">
                  <div className="h-10 w-10 rounded-xl bg-cyan-500/12 border border-cyan-500/20 flex items-center justify-center text-cyan-500 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Location
                    </p>
                    <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid grid-cols-2 gap-3.5">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-surface rounded-2xl p-4 flex items-center gap-3 hover:border-blue-500/40 transition-colors"
                >
                  <GitHubIcon className="w-5 h-5 text-slate-800 dark:text-white shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      GitHub
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      @mdashad0
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-surface rounded-2xl p-4 flex items-center gap-3 hover:border-blue-500/40 transition-colors"
                >
                  <LinkedInIcon className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      LinkedIn
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Md Ashad
                    </p>
                  </div>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="glass-surface rounded-2xl p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white/90 dark:bg-white/[0.04] border border-slate-200 dark:border-white/12 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-4 py-3 rounded-xl text-sm bg-white/90 dark:bg-white/[0.04] border border-slate-200 dark:border-white/12 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => {
                      setForm({ ...form, subject: e.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: undefined });
                    }}
                    placeholder="Internship opportunity / Project collaboration"
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full px-4 py-3 rounded-xl text-sm bg-white/90 dark:bg-white/[0.04] border border-slate-200 dark:border-white/12 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Tell me about the role, project, or timeline..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-4 py-3 rounded-xl text-sm bg-white/90 dark:bg-white/[0.04] border border-slate-200 dark:border-white/12 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/60 resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.message}</p>
                  )}
                </div>

                {status.type === "success" && (
                  <div
                    role="status"
                    className="p-4 rounded-xl bg-emerald-500/12 border border-emerald-500/30 text-sm text-emerald-700 dark:text-emerald-300 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === "error" && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-rose-500/12 border border-rose-500/30 text-sm text-rose-700 dark:text-rose-300 flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === "fallback" && (
                  <div
                    role="status"
                    className="p-4 rounded-xl bg-amber-500/12 border border-amber-500/30 text-sm text-amber-800 dark:text-amber-200 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <span>{status.message}</span>
                    </div>
                    <div className="flex flex-wrap gap-2.5 pl-7">
                      {status.fallbackMailto && (
                        <a
                          href={status.fallbackMailto}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          Send via Email App
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-amber-500/35 hover:bg-amber-500/15 transition-colors cursor-pointer"
                      >
                        {copiedDraft ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Copied Message
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy Message
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 hover:brightness-110 disabled:opacity-60 shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
