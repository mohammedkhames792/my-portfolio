
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  fadeUpVariants,
  staggerContainerVariants,
  scaleInVariants,
} from "@/lib/animations";

// ============================================================
// COPY BUTTON
// ============================================================

function CopyButton({
  text,
  label,
}: {
  text: string;
  label: string;
}) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "success" | "error">("idle");
  const resetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimeoutRef.current !== null) {
        clearTimeout(resetTimeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (resetTimeoutRef.current !== null) {
      clearTimeout(resetTimeoutRef.current);
    }

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API is unavailable");
      }
      await navigator.clipboard.writeText(text);
      setCopyStatus("success");
    } catch {
      setCopyStatus("error");
    }

    resetTimeoutRef.current = setTimeout(() => setCopyStatus("idle"), 2200);
  };

  const copied = copyStatus === "success";

  return (
    <>
      <motion.button
        type="button"
        onClick={handleCopy}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-500 transition-all hover:border-cyan-400/30 hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        aria-label={
          copyStatus === "success"
            ? `${label} copied`
            : copyStatus === "error"
              ? `Could not copy ${label}`
              : `Copy ${label}`
        }
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              aria-hidden="true"
            >
              <svg
                className="h-3.5 w-3.5 text-emerald-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              aria-hidden="true"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <rect x="8" y="8" width="12" height="12" rx="2" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2" />
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {copyStatus === "success"
          ? `${label} copied to clipboard.`
          : copyStatus === "error"
            ? `Could not copy ${label}. Please copy it manually.`
            : ""}
      </span>
    </>
  );
}

// ============================================================
// CONTACT CARD
// ============================================================

function ContactCard({
  icon,
  label,
  value,
  href,
  copyText,
  isExternal = false,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  copyText?: string;
  isExternal?: boolean;
}) {
  const isValidLink = Boolean(href && href !== "#");

  const linkProps = isExternal
    ? {
        target: "_blank" as const,
        rel: "noopener noreferrer",
      }
    : {};

  return (
    <motion.div
      variants={scaleInVariants}
      whileHover={{
        y: -4,
        transition: { duration: 0.2 },
      }}
      className="group relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-5 transition-all sm:p-6 hover:border-cyan-400/20 hover:bg-white/[0.04]"
    >
      {/* Accent Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(34,211,238,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="flex items-center gap-4">
        {/* Clickable Icon */}
        {isValidLink ? (
          <motion.a
            href={href}
            {...linkProps}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400 transition-all hover:border-cyan-400/40 hover:bg-cyan-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            aria-label={`Visit ${label}`}
          >
            {icon}
          </motion.a>
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
            {icon}
          </div>
        )}

        {/* Clickable Name + Value */}
        <div className="min-w-0 flex-1">
          {isValidLink ? (
            <a
              href={href}
              {...linkProps}
              className="block min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              aria-label={`Open ${label}`}
            >
              <p className="mb-0.5 text-xs font-semibold uppercase tracking-wider text-slate-600 transition-colors group-hover:text-cyan-400">
                {label}
              </p>

              <p className="break-all text-sm font-medium leading-relaxed text-slate-200 transition-colors hover:text-cyan-400">
                {value}
              </p>
            </a>
          ) : (
            <>
              <p className="mb-0.5 text-xs font-semibold uppercase tracking-wider text-slate-600">
                {label}
              </p>

              <p className="break-all text-sm font-medium leading-relaxed text-slate-200">
                {value}
              </p>
            </>
          )}
        </div>

        {/* Copy Button */}
        {copyText && (
          <CopyButton
            text={copyText}
            label={label}
          />
        )}
      </div>

      {/* Bottom Line Accent */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3 }}
        aria-hidden="true"
      />
    </motion.div>
  );
}

// ============================================================
// CONTACT SECTION
// ============================================================

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const emailHref = `mailto:${personalInfo.email}`;

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="relative bg-slate-900/50 py-20 sm:py-24 lg:py-36"
      aria-labelledby="contact-heading"
    >
      {/* Border Glow */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(34,211,238,0.2) 50%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <SectionHeading
          id="contact-heading"
          label="Contact"
          title="Let's Connect"
          description="I'm actively looking for Frontend Developer opportunities. If you have a role or project you'd like to discuss, I'd love to hear from you."
          centered
        />

        {/* CTA Section - Open Gmail */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-10 text-center sm:mb-12 lg:mb-16"
        >
          <motion.a
            href={emailHref}
            className="group flex w-full max-w-lg items-center justify-center gap-3 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-4 text-left transition-all hover:border-cyan-400/40 hover:bg-cyan-400/10 sm:mx-auto sm:w-auto sm:px-8 sm:py-5"
            whileHover={{
              scale: 1.02,
              y: -2,
            }}
            whileTap={{ scale: 0.98 }}
            aria-label={`Send email to ${personalInfo.email}`}
          >
            {/* Email Icon */}
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-400 transition-all group-hover:bg-cyan-400/30">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
            </span>

            <div className="min-w-0 flex-1 text-left">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Email me at
              </p>

              <p className="break-all text-sm font-semibold leading-relaxed text-white transition-colors group-hover:text-cyan-300 sm:break-normal sm:text-base">
                {personalInfo.email}
              </p>
            </div>

            {/* Arrow */}
            <motion.svg
              className="ml-2 h-5 w-5 shrink-0 text-cyan-400 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              animate={prefersReducedMotion ? undefined : { x: [0, 4, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </motion.svg>
          </motion.a>
        </motion.div>

        {/* Contact Cards Grid */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: "-60px",
          }}
          className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2"
        >
          {/* Email */}
          <ContactCard
            icon={
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
            }
            label="Email"
            value={personalInfo.email}
            href={emailHref}
            copyText={personalInfo.email}
          />

          {/* GitHub */}
          <ContactCard
            icon={
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            }
            label="GitHub"
            value="Visit GitHub"
            href={personalInfo.githubUrl || "#"}
            isExternal
          />

          {/* LinkedIn */}
          <ContactCard
            icon={
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            }
            label="LinkedIn"
            value="Visit LinkedIn"
            href={personalInfo.linkedinUrl || "#"}
            isExternal
          />
        </motion.div>

        {/* Location Note */}
        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 text-center font-mono text-xs text-slate-600"
        >
          📍 {personalInfo.location} &mdash; Open to remote opportunities worldwide
        </motion.p>
      </div>
    </section>
  );
}