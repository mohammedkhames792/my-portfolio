// ============================================================
// GLOBAL ANIMATION SYSTEM
// Centralized motion variants, easings, and durations.
// ============================================================

// ── Easing Curves ──────────────────────────────────────────
const easings = {
  smooth: [0.25, 0.46, 0.45, 0.94] as const,
};

// ── Durations ─────────────────────────────────────────────
const durations = {
  medium: 0.6,
} as const;

// ── Fade Up Variants ──────────────────────────────────────
export const fadeUpVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.medium,
      ease: easings.smooth,
    },
  },
};

// ── Slide In From Left ────────────────────────────────────
export const slideInLeftVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: durations.medium,
      ease: easings.smooth,
    },
  },
};

// ── Slide In From Right ───────────────────────────────────
export const slideInRightVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: durations.medium,
      ease: easings.smooth,
    },
  },
};

// ── Scale In Variants ─────────────────────────────────────
export const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: durations.medium,
      ease: easings.smooth,
    },
  },
};

// ── Stagger Container ─────────────────────────────────────
export const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

// ── Section Heading ───────────────────────────────────────
export const sectionHeadingVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.medium,
      ease: easings.smooth,
    },
  },
};

// ── Timeline Line ─────────────────────────────────────────
export const timelineLineVariants = {
  hidden: { scaleY: 0, originY: 0 },
  visible: {
    scaleY: 1,
    originY: 0,
    transition: {
      duration: 1.2,
      ease: easings.smooth,
    },
  },
};
