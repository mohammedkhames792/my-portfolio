"use client";

import { motion } from "framer-motion";
import { sectionHeadingVariants, staggerContainerVariants, fadeUpVariants } from "@/lib/animations";

interface SectionHeadingProps {
  id: string;
  label: string;
  title: string;
  description?: string;
  centered?: boolean;
}

export function SectionHeading({
  id,
  label,
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      className={`mb-10 sm:mb-12 lg:mb-16 ${centered ? "text-center" : ""}`}
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      <motion.p
        variants={fadeUpVariants}
        className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400"
      >
        {label}
      </motion.p>
      <motion.h2
        id={id}
        variants={sectionHeadingVariants}
        className="text-2xl font-bold text-white min-[360px]:text-3xl sm:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUpVariants}
          className={`mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
