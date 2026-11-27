"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { personalInfo } from "@/data/portfolio";

function RoleTitle() {
  return <span className="text-cyan-400">{personalInfo.role}</span>;
}

function FloatingDots() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  const dots = Array.from({ length: 20 }, (_, index) => ({
    id: index,
    x: (index * 37 + 13) % 100,
    y: (index * 53 + 7) % 100,
    size: 1 + (index % 3) * 0.5,
    duration: 6 + (index % 5),
    delay: (index % 4) * 0.6,
  }));

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {dots.map((dot) => (
        <motion.div
          key={dot.id}
          className="absolute rounded-full bg-cyan-400/20"
          style={{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            width: dot.size,
            height: dot.size,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            delay: dot.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function GridBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.03]"
      aria-hidden="true"
      style={{
        backgroundImage:
          "linear-gradient(rgba(34,211,238,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.8) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}
    />
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacityParallax = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const section = sectionRef.current;
    const glow = glowRef.current;
    if (!section || !glow || prefersReducedMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const updateGlow = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const rect = section.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
      const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
      glow.style.setProperty("--glow-x", `${x}%`);
      glow.style.setProperty("--glow-y", `${y}%`);
    };

    section.addEventListener("pointermove", updateGlow, { passive: true });
    return () => section.removeEventListener("pointermove", updateGlow);
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      tabIndex={-1}
      className="hero-viewport relative flex items-center overflow-hidden bg-slate-950"
      aria-labelledby="hero-heading"
    >
      <GridBackground />
      <FloatingDots />

      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(600px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(34,211,238,0.05) 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(34,211,238,0.08) 0%, transparent 70%)",
        }}
      />

      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: yParallax, opacity: opacityParallax }
        }
        className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40"
      >
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2"
          >
            <motion.span
              className="h-2 w-2 rounded-full bg-cyan-400"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }
              }
              transition={{ duration: 2, repeat: Infinity }}
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-medium text-cyan-400">
              {personalInfo.availability}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mb-3 font-mono text-sm text-slate-400"
          >
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="mb-4 text-4xl font-bold text-white min-[360px]:text-5xl sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            {personalInfo.firstName}{" "}
            <span className="text-white/90">{personalInfo.lastName}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mb-6 text-2xl font-semibold sm:text-3xl lg:text-4xl"
          >
            <RoleTitle />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="mb-10 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {personalInfo.tagline} Based in{" "}
            <span className="text-slate-300">{personalInfo.location}</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4"
          >
            <motion.a
              href="#projects"
              variants={{
                rest: { scale: 1 },
                hover: { scale: 1.02 },
                tap: { scale: 0.97 },
              }}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 px-5 py-4 text-base font-semibold text-slate-950 shadow-lg shadow-cyan-400/20 transition-colors hover:bg-cyan-300 active:bg-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:w-auto sm:px-8"
            >
              View My Work
              <motion.svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                animate={
                  prefersReducedMotion ? undefined : { x: [0, 3, 0] }
                }
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </motion.svg>
            </motion.a>

            <motion.a
              href={`mailto:${personalInfo.email}`}
              variants={{
                rest: { scale: 1 },
                hover: { scale: 1.02 },
                tap: { scale: 0.97 },
              }}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-transparent px-5 py-4 text-base font-semibold text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:w-auto sm:px-8"
            >
              Get In Touch
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-14 flex flex-wrap items-center gap-3"
            role="group"
            aria-label="Primary technology stack"
          >
            <span className="font-mono text-xs text-slate-600">Stack:</span>
            {["React", "Next.js", "TypeScript", "Tailwind"].map(
              (technology, index) => (
                <motion.span
                  key={technology}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + index * 0.08, duration: 0.4 }}
                  className="rounded-md border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-400"
                >
                  {technology}
                </motion.span>
              ),
            )}
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 flex min-h-11 min-w-11 -translate-x-1/2 flex-col items-center justify-center gap-1 rounded px-3 py-2 text-slate-600 transition-colors hover:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:bottom-8"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-xs">scroll</span>
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.a>
    </section>
  );
}
