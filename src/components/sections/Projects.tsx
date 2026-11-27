
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { projects, type Project } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUpVariants, staggerContainerVariants } from "@/lib/animations";

// ============================================================
// Project Card
// ============================================================

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.article
      variants={fadeUpVariants}
      transition={{ delay: index * 0.1 }}
      whileHover={{
        y: -6,
        transition: { duration: 0.25 },
      }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-white/2 transition-all duration-300 hover:border-cyan-400/20 hover:bg-white/4"
      aria-label={`Project: ${project.name}`}
    >
      {/* Project Image */}
      <div className="relative aspect-1280/887 overflow-hidden bg-slate-900/80">
        {/* Image Overlay */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 bg-linear-to-br from-cyan-400/10 to-slate-950/20"
          whileHover={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          aria-hidden="true"
        />

        {/* Project Image */}
        {project.image && !imageError ? (
          <motion.div
            className="absolute inset-0"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          >
            <Image
              src={project.image}
              alt={`${project.name} preview`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center"
              onError={() => setImageError(true)}
            />
          </motion.div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/40" aria-hidden="true">
            <svg
              className="h-12 w-12 text-slate-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
              />
            </svg>
            <span className="font-mono text-xs text-slate-600">Preview not supplied</span>
          </div>
        )}

        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute left-3 top-3 z-20">
            <span className="rounded-full bg-cyan-400/20 px-2.5 py-1 text-xs font-semibold text-cyan-400 backdrop-blur-sm">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="mb-2 text-lg font-bold text-white transition-colors group-hover:text-cyan-100">
          {project.name}
        </h3>

        <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        {/* Features */}
        {project.features.length > 0 && (
          <ul className="mb-4 space-y-1">
            {project.features.slice(0, 3).map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-xs text-slate-500"
              >
                <span
                  className="h-1 w-1 rounded-full bg-cyan-400/60"
                  aria-hidden="true"
                />
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* Tech Stack */}
        <div className="mb-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <motion.span
              key={tech}
              whileHover={{ scale: 1.05 }}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-xs text-slate-400 transition-colors hover:border-cyan-400/30 hover:text-cyan-400"
            >
              {tech}
            </motion.span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group/btn flex flex-1 items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
              aria-label={`View live demo of ${project.name}`}
            >
              Live Demo

              <svg
                className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
            </motion.a>
          )}

          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition-all hover:border-white/20 hover:text-white"
              aria-label={`View GitHub repository of ${project.name}`}
            >
              <svg
                className="h-4 w-4"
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

              GitHub
            </motion.a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// ============================================================
// Empty Projects
// ============================================================

function EmptyProjects() {
  const placeholders = [1, 2, 3];

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      role="list"
      aria-label="Upcoming project placeholders"
    >
      {placeholders.map((number) => (
        <motion.article
          key={number}
          variants={fadeUpVariants}
          className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors hover:border-cyan-400/25"
          role="listitem"
        >
          <div
            className="relative flex aspect-[1280/887] flex-col items-center justify-center gap-5 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/40"
            aria-hidden="true"
          >
            <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: "radial-gradient(circle at 50% 30%, rgba(34,211,238,0.12), transparent 55%)" }} />
            <span className="relative rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
              Coming Soon
            </span>
            <svg
              className="relative h-12 w-12 text-slate-600 transition-colors group-hover:text-cyan-400/70"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.2}
            >
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 9h10M7 13h6" />
            </svg>
            <span className="relative font-mono text-xs tracking-[0.25em] text-slate-600">
              PROJECT {String(number).padStart(2, "0")}
            </span>
          </div>
          <div className="p-5 sm:p-6">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-500/70">
              Portfolio slot {String(number).padStart(2, "0")}
            </p>
            <h3 className="text-lg font-semibold text-white">
              Project details coming soon
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Project information will be added here once the work is selected for the portfolio.
            </p>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}

// ============================================================
// Projects Section with Pagination
// ============================================================

export function Projects() {
  const [currentPage, setCurrentPage] = useState(1);

  const PROJECTS_PER_PAGE = 3;

  const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);

  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;

  const visibleProjects = projects.slice(
    startIndex,
    startIndex + PROJECTS_PER_PAGE,
  );

  const goToPage = (page: number) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages));
  };

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="relative bg-slate-950 py-20 sm:py-24 lg:py-36"
      aria-labelledby="projects-heading"
    >
      {/* Border Glow */}
      <div
        className="pointer-events-none absolute left-0 right-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(34,211,238,0.3) 50%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="projects-heading"
          label="Projects"
          title="Selected Work"
          description="Project details are being prepared and will be added here soon."
        />

        {projects.length === 0 ? (
          <EmptyProjects />
        ) : (
          <>
            {/* Projects Grid */}
            <motion.div
              key={currentPage}
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                margin: "-60px",
              }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visibleProjects.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                />
              ))}
            </motion.div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                className="mt-12 flex flex-wrap items-center justify-center gap-2"
                aria-label="Projects pagination"
              >
                {/* Previous Button */}
                <button
                  type="button"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                  className="flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 transition-all hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-400 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ←
                </button>

                {/* Page Numbers */}
                {Array.from(
                  { length: totalPages },
                  (_, i) => i + 1,
                ).map((page) => (
                  <button
                    type="button"
                    key={page}
                    onClick={() => goToPage(page)}
                    aria-label={`Go to page ${page}`}
                    aria-current={
                      currentPage === page ? "page" : undefined
                    }
                    className={`min-h-11 min-w-11 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-all ${
                      currentPage === page
                        ? "border-cyan-400 bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20"
                        : "border-white/10 bg-white/5 text-slate-400 hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-400"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {/* Next Button */}
                <button
                  type="button"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                  className="flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 transition-all hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-400 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  →
                </button>
              </nav>
            )}

            {/* Page Indicator */}
            {totalPages > 1 && (
              <p className="mt-4 text-center text-xs text-slate-500" aria-live="polite">
                Page {currentPage} of {totalPages}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}