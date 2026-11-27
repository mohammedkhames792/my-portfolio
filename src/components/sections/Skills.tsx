"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills, type Skill } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillIcon } from "@/components/ui/SkillIcons";
import {
  staggerContainerVariants,
  scaleInVariants,
} from "@/lib/animations";

type Category = "all" | Skill["category"];

const categoryLabels: Record<Category, string> = {
  all: "All",
  core: "Core Web",
  framework: "Frameworks & Libraries",
  tooling: "Tooling",
};

const categories: Category[] = ["all", "core", "framework", "tooling"];

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      variants={scaleInVariants}
      transition={{ delay: index * 0.05 }}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] } }}
      className="group relative cursor-default overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-5 transition-colors duration-300 sm:p-6 hover:border-cyan-400/25 hover:bg-white/[0.05]"
    >
      {/* Hover glow overlay */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-xl"
        animate={{
          background: hovered
            ? "radial-gradient(circle at 50% 0%, rgba(34,211,238,0.06) 0%, transparent 70%)"
            : "transparent",
        }}
        transition={{ duration: 0.3 }}
        aria-hidden="true"
      />

      {/* Icon */}
      <motion.div
        animate={{ scale: hovered ? 1.08 : 1 }}
        transition={{ duration: 0.2 }}
        className="mb-4"
        aria-hidden="true"
      >
        <SkillIcon icon={skill.icon} className="h-10 w-10" />
      </motion.div>

      {/* Name */}
      <h3 className="mb-2 font-semibold text-white group-hover:text-cyan-100 transition-colors">
        {skill.name}
      </h3>

      {/* Description */}
      <p className="text-xs leading-relaxed text-slate-500 group-hover:text-slate-400 transition-colors">
        {skill.description}
      </p>

      {/* Category badge */}
      <div className="mt-4">
        <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-xs text-slate-600 group-hover:text-slate-500 transition-colors capitalize">
          {skill.category === "framework" ? "framework" : skill.category}
        </span>
      </div>

      {/* Bottom accent line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        aria-hidden="true"
      />
    </motion.div>
  );
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered =
    activeCategory === "all"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="relative bg-slate-900/50 py-20 sm:py-24 lg:py-36"
      aria-labelledby="skills-heading"
    >
      {/* Top border glow */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(34,211,238,0.2) 50%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="skills-heading"
          label="Skills"
          title="What I Work With"
          description="A curated set of technologies I use to build fast, scalable, and maintainable web applications."
          centered
        />

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter skills by category"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              type="button"
              aria-pressed={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`relative min-h-11 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                activeCategory === cat
                  ? "text-slate-950"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {activeCategory === cat && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 rounded-full bg-cyan-400"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  aria-hidden="true"
                />
              )}
              <span className="relative">{categoryLabels[cat]}</span>
            </motion.button>
          ))}
        </motion.div>

        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Showing {filtered.length} {categoryLabels[activeCategory]} skills.
        </p>

        {/* Skills Grid */}
        <motion.div
          layout
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 text-center font-mono text-xs text-slate-600"
        >
          Always learning — constantly expanding this list.
        </motion.p>
      </div>
    </section>
  );
}
