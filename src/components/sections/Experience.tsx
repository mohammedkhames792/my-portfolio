"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUpVariants, staggerContainerVariants, timelineLineVariants } from "@/lib/animations";

const typeLabels = {
  freelance: "Freelance",
  employment: "Full-Time",
  contract: "Contract",
};

const typeColors = {
  freelance: "bg-violet-400/10 text-violet-400 border-violet-400/20",
  employment: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
  contract: "bg-amber-400/10 text-amber-400 border-amber-400/20",
};

export function Experience() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="relative bg-slate-900/50 py-20 sm:py-24 lg:py-36"
      aria-labelledby="experience-heading"
    >
      {/* Border glow */}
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
          id="experience-heading"
          label="Experience"
          title="My Journey"
          description="Freelance experience in e-commerce website development, WooCommerce, and graphic design."
        />

        {/* Timeline */}
        <div className="relative">
          {/* Timeline vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px hidden sm:block" aria-hidden="true">
            <motion.div
              variants={timelineLineVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="h-full w-full bg-gradient-to-b from-cyan-400/40 via-cyan-400/20 to-transparent"
            />
          </div>

          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-12"
          >
            {experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={fadeUpVariants}
                transition={{ delay: index * 0.15 }}
                className="relative sm:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-6 hidden sm:flex h-12 w-12 items-center justify-center" aria-hidden="true">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.15, type: "spring", stiffness: 400, damping: 20 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-cyan-400/30 bg-slate-950"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-400/20">
                      <svg className="h-3 w-3 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                    </span>
                  </motion.div>
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className="group rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition-all hover:border-cyan-400/20 hover:bg-white/[0.04] sm:p-8"
                >
                  {/* Header */}
                  <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-3">
                        <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${typeColors[exp.type]}`}>
                          {typeLabels[exp.type]}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-100 transition-colors">
                        {exp.title}
                      </h3>
                    </div>
                    <div className="shrink-0 text-sm text-slate-500 sm:text-right">
                      <p className="font-mono">{exp.period}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mb-6 text-sm leading-relaxed text-slate-400 sm:text-base">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, hi) => (
                      <motion.li
                        key={highlight}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + hi * 0.08 }}
                        className="flex items-start gap-3"
                      >
                        <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/60" aria-hidden="true" />
                        <span className="text-sm leading-relaxed text-slate-400">{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        whileHover={{ scale: 1.05 }}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-xs text-slate-500 transition-colors hover:border-cyan-400/20 hover:text-slate-400"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
