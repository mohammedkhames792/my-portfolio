"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEventHandler } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

function NavLink({
  href,
  label,
  active,
  onClick,
}: {
  href: string;
  label: string;
  active: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <motion.a
      href={href}
      onClick={onClick}
      aria-current={active ? "location" : undefined}
      className={`relative text-sm font-medium transition-colors duration-200 ${
        active ? "text-cyan-400" : "text-slate-400 hover:text-white"
      }`}
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      {label}
      <motion.span
        className="absolute -bottom-0.5 left-0 right-0 h-px bg-cyan-400"
        variants={{
          rest: { scaleX: active ? 1 : 0, originX: 0 },
          hover: { scaleX: 1, originX: 0 },
        }}
        transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
        aria-hidden="true"
      />
    </motion.a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frameId: number | null = null;

    const updateFromScroll = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        setScrolled(window.scrollY > 20);

        let current = "";
        for (const { href } of navLinks) {
          const section = document.getElementById(href.slice(1));
          if (section && section.getBoundingClientRect().top <= 120) {
            current = href.slice(1);
          }
        }
        setActiveSection((previous) =>
          previous === current ? previous : current,
        );
      });
    };

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll, { passive: true });
    updateFromScroll();

    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileNavRef.current
      ?.querySelector<HTMLElement>("a[href]")
      ?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = Array.from(
        mobileNavRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ) ?? [],
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const closeMobileMenu = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/5 bg-slate-950/90 shadow-lg shadow-black/20 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
          aria-label="Main navigation"
        >
          <motion.a
            href="#hero"
            onClick={closeMobileMenu}
            className="group flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label={`${personalInfo.name} — home`}
          >
            <span className="flex h-8 w-8 select-none items-center justify-center rounded-lg bg-cyan-400 font-mono text-sm font-bold text-slate-950">
              MK
            </span>
            <span className="hidden text-sm font-semibold text-white sm:block">
              {personalInfo.firstName}{" "}
              <span className="text-slate-400">{personalInfo.lastName}</span>
            </span>
          </motion.a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                {...link}
                active={activeSection === link.href.slice(1)}
              />
            ))}
          </div>

          <div className="hidden items-center gap-4 md:flex">
            {personalInfo.cvUrl && (
              <motion.a
                href={personalInfo.cvUrl}
                download
                className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-400 transition-all hover:border-cyan-400/60 hover:bg-cyan-400/20"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Download CV
              </motion.a>
            )}
          </div>

          <motion.button
            ref={menuButtonRef}
            type="button"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            whileTap={{ scale: 0.95 }}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "mobile-navigation" : undefined}
          >
            <motion.span
              className="block h-px w-6 origin-center bg-white"
              animate={mobileOpen ? { rotate: 45, y: 3 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              aria-hidden="true"
            />
            <motion.span
              className="block h-px w-6 bg-white"
              animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              aria-hidden="true"
            />
            <motion.span
              className="block h-px w-6 origin-center bg-white"
              animate={mobileOpen ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              aria-hidden="true"
            />
          </motion.button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-slate-950/95 backdrop-blur-xl md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            onClick={() => {
              setMobileOpen(false);
              menuButtonRef.current?.focus({ preventScroll: true });
            }}
          >
            <motion.nav
              id="mobile-navigation"
              ref={mobileNavRef}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex min-h-full flex-col items-center justify-center gap-3 py-20 sm:gap-6 sm:py-24"
              onClick={(event) => event.stopPropagation()}
              aria-label="Mobile navigation"
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className={`flex min-h-11 items-center px-4 py-2 text-2xl font-semibold transition-colors ${
                    activeSection === link.href.slice(1)
                      ? "text-cyan-400"
                      : "text-white hover:text-cyan-400"
                  }`}
                  aria-current={
                    activeSection === link.href.slice(1) ? "location" : undefined
                  }
                >
                  {link.label}
                </motion.a>
              ))}

              {personalInfo.cvUrl && (
                <motion.a
                  href={personalInfo.cvUrl}
                  download
                  onClick={closeMobileMenu}
                  className="mt-4 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-6 py-3 text-base font-semibold text-cyan-400"
                >
                  Download CV
                </motion.a>
              )}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
