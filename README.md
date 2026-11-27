# Mohamed Khames — Frontend Developer Portfolio

A responsive personal portfolio built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion. It brings together profile information, skills, experience, education, project placeholders, and contact links in a single-page site.

> Project showcase cards intentionally display “Coming Soon” until real projects are selected. No demo projects or results are invented.

## Contents
- [Live Demo](#live-demo)
- [Features](#features)
- [Technology](#technology)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Personalize the content](#personalize-the-content)
- [Project structure](#project-structure)
- [Responsive design and accessibility](#responsive-design-and-accessibility)
- [Deployment](#deployment)
- [License](#license)

## 🌐 Live Demo
🚀 **[View Live Portfolio](https://my-portfolio-three-lemon-10.vercel.app/)**

## Features
- Single-page portfolio with Hero, About, Skills, Projects, Experience, Education, and Contact sections.
- A dedicated Learning Journey card in About, showing the 2025 start and the stated progression from HTML, CSS, and JavaScript to React, Tailwind CSS, TypeScript, and Next.js.
- Responsive layouts for narrow phones, mobile, tablet, and desktop screens.
- Mobile navigation with keyboard support, focus handling, Escape-to-close, and scrolling on short screens.
- Filterable skills grid.
- Three neutral project placeholders; project links, technologies, descriptions, and imagery are not fabricated.
- Contact links for email, GitHub, and LinkedIn, with an email copy control.
- Animated transitions, scroll progress indicator, and a custom pointer effect on supported desktop devices.
- Reduced-motion support and visible keyboard-focus styles.
- Local Open Graph image at `public/images/og-image.png`.
- No application database or API backend is required.

## Technology

| Technology | Purpose |
| --- | --- |
| Next.js 16 | App Router and production build |
| React 19 | UI components |
| TypeScript | Static typing |
| Tailwind CSS 4 | Responsive styling |
| Framer Motion 13 | UI animation |
| `next/font` | Font loading and optimization |

## Getting started

### Requirements

- Node.js **20.9 or newer**
- npm

### Install and run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

The production server starts at [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm run lint` | Run ESLint |
| `npm run build` | Create an optimized Next.js production build |
| `npm start` | Serve the production build |

## Personalize the content

Most portfolio content is centralized in `src/data/portfolio.ts`:

- Name, role, location, email, and social profile URLs
- Skills and their descriptions
- Experience and education entries
- Project entries

The Projects section currently uses an empty project array so it renders three placeholders. Add only projects you want to publish, with accurate descriptions and links.

Update page titles, metadata, Open Graph information, and the site URL logic in `src/app/layout.tsx`. Set `NEXT_PUBLIC_SITE_URL` to the final canonical URL in the production build environment. The local fallback is `http://localhost:3000`; when deployed on Vercel, the code can also use Vercel's deployment URL variables.

### Project images

For project previews, prefer local image files in `public/` and reference them with a root-relative path such as `/images/project-name.png`. If you use a remote image URL with `next/image`, add that image host to `images.remotePatterns` in `next.config.ts` first.

## Project structure

```text
public/
└── images/
    └── og-image.png
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── sections/   # Hero, About, Skills, Projects, Experience, Education, Contact, Footer, Navbar
│   └── ui/         # Shared headings, icons, motion, and scroll UI
├── data/
│   └── portfolio.ts
└── lib/
    └── animations.ts
```

## Responsive design and accessibility

The layout uses mobile-first spacing and responsive breakpoints, with compact spacing and larger touch targets on small screens. The hero adapts to the mobile viewport height, long email addresses can wrap, and the mobile navigation remains scrollable on short landscape screens.

Accessibility support includes a skip link, semantic page landmarks, labelled sections, keyboard-operable navigation, visible focus indicators, and reduced-motion accommodations. A manual visual check at your target device sizes is still recommended before publishing.

## Deployment

This repository is a Next.js application. **Pushing it to GitHub stores the source code but does not, by itself, publish the website.** Deploy it on a host that supports Next.js, or configure a static export and the required base path/assets before using GitHub Pages. The current project is not configured for GitHub Pages static export.

Before a production build, set `NEXT_PUBLIC_SITE_URL` to the public site URL so social-preview metadata uses the correct origin.

## License

No license file is included. Add a `LICENSE` file with the license you choose before allowing others to reuse or redistribute this code.
