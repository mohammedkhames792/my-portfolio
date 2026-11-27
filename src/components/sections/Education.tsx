"use client";

import { motion } from "framer-motion";
import { education } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUpVariants, staggerContainerVariants } from "@/lib/animations";

export function Education() {
  return (
    <section
      id="education"
      tabIndex={-1}
      className="relative bg-slate-950 py-20 sm:py-24 lg:py-36"
      aria-labelledby="education-heading"
    >
      {/* Border glow */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(34,211,238,0.3) 50%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="education-heading"
          label="Education"
          title="Academic Background"
          description="Nursing studies and a current internship at the Technological Institute of Nursing in Beni-Suef."
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mx-auto max-w-3xl space-y-6"
        >
          {education.map((edu) => (
            <motion.div
              key={edu.id}
              variants={fadeUpVariants}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition-all hover:border-cyan-400/20 hover:bg-white/[0.04] sm:p-8"
            >
              {/* Background accent */}
              <div
                className="pointer-events-none absolute right-0 top-0 h-32 w-32 opacity-[0.03]"
                aria-hidden="true"
                style={{
                  background: "radial-gradient(circle, rgba(34,211,238,1) 0%, transparent 70%)",
                }}
              />

              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
                {/* Icon */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10" aria-hidden="true">
                  <svg
                    className="h-7 w-7 text-cyan-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                  </svg>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-400">
                      {edu.status}
                    </span>
                    <span className="font-mono text-xs text-slate-500">{edu.period}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-white group-hover:text-cyan-100 transition-colors">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{edu.location}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">
                    {edu.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
