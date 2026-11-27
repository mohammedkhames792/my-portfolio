// ============================================================
// PORTFOLIO DATA CONFIGURATION
// Edit this file to update your personal information, skills,
// projects, experience, and social links.
// ============================================================

export const personalInfo = {
  name: "Mohamed Khames",
  firstName: "Mohamed",
  lastName: "Khames",
  role: "Frontend Developer",
  tagline: "Crafting fast, beautiful, and accessible web experiences.",
  shortBio: "I'm a Frontend Developer based in Cairo, Egypt.",
  longBio:
    "My freelance experience from 2024 to 2025 covered e-commerce website development, WooCommerce, and graphic design.",
  location: "Cairo, Egypt",
  email: "mohammedkhames792@gmail.com",
  // ── Update these when you have your real URLs ─────────────
  githubUrl: "https://github.com/mohammedkhames792",
  linkedinUrl: "https://www.linkedin.com/in/mohamed-khamis-b50485270/",
  cvUrl: "", // Add a real public PDF path when your CV is ready.
  // ─────────────────────────────────────────────────────────
  availability: "Open to opportunities",
};

export type EducationEntry = {
  id: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  description: string;
};

export const education: EducationEntry[] = [
  {
    id: "nursing-study",
    institution: "Technological Institute of Nursing",
    location: "Beni-Suef, Egypt",
    period: "2024 — 2026",
    status: "Study Period",
    description: "Nursing studies.",
  },
  {
    id: "nursing-internship",
    institution: "Technological Institute of Nursing",
    location: "Beni-Suef, Egypt",
    period: "October 2026 — Present",
    status: "In Progress",
    description: "Nursing internship.",
  },
];

// ── Skills ─────────────────────────────────────────────────
// Each skill has a name, category, and optional icon name.
// Add or remove skills here.
export type SkillIconName =
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "tanstack"
  | "git"
  | "github";

export type Skill = {
  name: string;
  category: "core" | "framework" | "tooling";
  description: string;
  icon: SkillIconName;
};

export const skills: Skill[] = [
  {
    name: "HTML",
    category: "core",
    description:
      "Semantic, accessible markup with a strong foundation in web standards.",
    icon: "html",
  },
  {
    name: "CSS",
    category: "core",
    description:
      "Modern CSS including layouts, animations, and design systems.",
    icon: "css",
  },
  {
    name: "JavaScript",
    category: "core",
    description: "Deep understanding of the language powering the modern web.",
    icon: "javascript",
  },
  {
    name: "TypeScript",
    category: "core",
    description:
      "Type-safe, maintainable codebases with strong typing patterns.",
    icon: "typescript",
  },
  {
    name: "React",
    category: "framework",
    description:
      "Component-driven UIs with hooks, context, and modern patterns.",
    icon: "react",
  },
  {
    name: "Next.js",
    category: "framework",
    description: "Full-stack React applications with App Router, RSC, and SSR.",
    icon: "nextjs",
  },
  {
    name: "Tailwind CSS",
    category: "framework",
    description: "Utility-first styling for rapid, consistent UI development.",
    icon: "tailwind",
  },
  {
    name: "TanStack Query",
    category: "framework",
    description:
      "Powerful async state management for data-intensive applications.",
    icon: "tanstack",
  },
  {
    name: "Git",
    category: "tooling",
    description: "Version control and collaborative workflow management.",
    icon: "git",
  },
  {
    name: "GitHub",
    category: "tooling",
    description: "Code hosting, pull requests, and open-source collaboration.",
    icon: "github",
  },
];

// ── Projects ───────────────────────────────────────────────
// Add your real projects here.
// Each project accepts: name, description, technologies, githubUrl, liveUrl, image, features.
export type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  image: string;
  featured: boolean;
  features: string[];
};

// The portfolio currently shows three neutral placeholders until real projects are selected.
export const projects: Project[] = [];

// ── Experience ─────────────────────────────────────────────
export type Experience = {
  id: string;
  title: string;
  type: "freelance" | "employment" | "contract";
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    id: "freelance-developer-2024-2025",
    title: "Freelance Developer",
    type: "freelance",
    period: "2024 — 2025",
    description:
      "Freelance experience covering e-commerce website development, WooCommerce, and graphic design.",
    highlights: [
      "E-commerce website development",
      "WooCommerce",
      "Graphic design",
    ],
    tags: ["E-commerce", "WooCommerce", "Graphic Design"],
  },
];

// ── What I Bring ───────────────────────────────────────────
export const strengths = [
  {
    icon: "code",
    title: "Clean Code",
    description:
      "I write maintainable, well-structured code that teams can confidently build on.",
  },
  {
    icon: "layout",
    title: "UI/UX Thinking",
    description:
      "Design sensibility backed by freelance experience — I care about how interfaces feel, not just how they look.",
  },
  {
    icon: "zap",
    title: "Performance First",
    description:
      "Optimizing for Core Web Vitals, efficient rendering, and fast load times is a core part of my workflow.",
  },
  {
    icon: "smartphone",
    title: "Responsive Design",
    description:
      "Every interface I build works flawlessly across all screen sizes and device types.",
  },
];
