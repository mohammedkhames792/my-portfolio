import type { SkillIconName } from "@/data/portfolio";

// SVG icon components for each skill
// Using simple, recognizable SVG shapes for clarity

interface IconProps {
  className?: string;
}

export function HtmlIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 4l2.4 27 9.6 2.7 9.6-2.7L28 4H4z" fill="#E44D26" />
      <path d="M16 30.7V6h10l-2 22.7L16 30.7z" fill="#F16529" />
      <path
        d="M16 13.5H10.4l-.4-4H16V5.7H6.4l1.2 13.8H16v-6zM16 22.7l-4.3-1.2-.3-3H7.5l.6 6.5 8 2.2v-4.5z"
        fill="#EBEBEB"
      />
      <path
        d="M16 13.5v6h5.2l-.5 5-4.7 1.2v4.5l7.9-2.2.1-.9 1.1-12.6H16zM16 5.7v3.8h9.4l.3-3.8H16z"
        fill="white"
      />
    </svg>
  );
}

export function CssIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 4l2.4 27 9.6 2.7 9.6-2.7L28 4H4z" fill="#1572B6" />
      <path d="M16 30.7V6h10l-2 22.7L16 30.7z" fill="#33A9DC" />
      <path
        d="M16 14.3H10.7l-.2-2.4H16V9.5H8l.6 6.5H16v-1.7zM16 22.9l-4.2-1.1-.3-3H9l.5 5.6L16 26v-3.1z"
        fill="#EBEBEB"
      />
      <path
        d="M16 14.3v1.7h5l-.4 4.8-4.6 1.2v3.1l7.8-2.2 1.2-8.6H16zM16 9.5v2.4h9.2l.2-2.4H16z"
        fill="white"
      />
    </svg>
  );
}

export function JavaScriptIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="4" fill="#F7DF1E" />
      <path
        d="M9.1 25.7l2.2-1.3c.4.7.8 1.3 1.7 1.3.9 0 1.4-.3 1.4-1.6v-8.6h2.7v8.7c0 2.6-1.5 3.8-3.8 3.8-2 0-3.2-1-3.8-2.3zM18.6 25.4l2.2-1.3c.6.9 1.3 1.6 2.6 1.6 1.1 0 1.8-.5 1.8-1.3 0-.9-.7-1.2-1.9-1.7l-.7-.3c-1.9-.8-3.1-1.8-3.1-3.9 0-1.9 1.5-3.4 3.8-3.4 1.6 0 2.8.6 3.6 2l-2 1.4c-.4-.8-1-1.1-1.7-1.1-.8 0-1.3.5-1.3 1.1 0 .8.5 1.1 1.6 1.6l.7.3c2.2.9 3.4 1.9 3.4 4.1 0 2.3-1.8 3.6-4.3 3.6-2.4 0-3.9-1.1-4.7-2.7z"
        fill="#000"
      />
    </svg>
  );
}

export function TypeScriptIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="4" fill="#3178C6" />
      <path
        d="M17.9 22.3v2.4c.4.2.9.4 1.4.5.6.1 1.1.2 1.7.2.6 0 1.1-.1 1.6-.2.5-.1.9-.3 1.3-.6.4-.3.6-.6.8-1 .2-.4.3-.9.3-1.5 0-.4-.1-.8-.2-1.1-.1-.3-.3-.6-.6-.9-.2-.3-.5-.5-.9-.7-.3-.2-.7-.4-1.2-.6-.3-.1-.6-.2-.9-.4-.2-.1-.4-.2-.6-.3-.2-.1-.3-.2-.4-.4-.1-.1-.1-.3-.1-.5 0-.2 0-.3.1-.4.1-.1.2-.2.3-.3.1-.1.3-.2.5-.2.2-.1.4-.1.7-.1.2 0 .4 0 .6.1.2.1.4.1.6.2.2.1.4.2.5.3.2.1.3.3.4.4v-2.2c-.4-.1-.7-.2-1.1-.3-.4-.1-.8-.1-1.3-.1-.6 0-1.1.1-1.6.2-.5.1-.9.3-1.3.6-.4.3-.7.6-.9 1-.2.4-.3.9-.3 1.5 0 .7.2 1.3.6 1.8.4.5 1 .9 1.9 1.2.3.1.7.2 1 .4.3.1.5.2.7.4.2.1.3.3.4.4.1.2.1.3.1.5 0 .2 0 .3-.1.5-.1.1-.2.3-.3.3-.1.1-.3.2-.5.2-.2.1-.5.1-.8.1-.5 0-1-.1-1.5-.3-.5-.2-.9-.5-1.2-.8zm-4.3-6.8H17v-2H9.5v2h3.4v9.3h2.7v-9.3z"
        fill="white"
      />
    </svg>
  );
}

export function ReactIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="3" fill="#61DAFB" />
      <ellipse cx="16" cy="16" rx="14" ry="5.5" stroke="#61DAFB" strokeWidth="1.5" fill="none" />
      <ellipse
        cx="16"
        cy="16"
        rx="14"
        ry="5.5"
        stroke="#61DAFB"
        strokeWidth="1.5"
        fill="none"
        transform="rotate(60 16 16)"
      />
      <ellipse
        cx="16"
        cy="16"
        rx="14"
        ry="5.5"
        stroke="#61DAFB"
        strokeWidth="1.5"
        fill="none"
        transform="rotate(120 16 16)"
      />
    </svg>
  );
}

export function NextJsIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="black" />
      <path d="M11.5 10.5v11l9-11v11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 15l-7.5 9" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function TailwindIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16 6.4c-4.3 0-7 2.1-8 6.4 1.6-2.1 3.5-3 5.6-2.6 1.2.3 2.1 1.2 3.1 2.1 1.6 1.6 3.4 3.4 7.3 3.4 4.3 0 7-2.1 8-6.4-1.6 2.1-3.5 3-5.6 2.6-1.2-.3-2.1-1.2-3.1-2.1C21.7 8.2 19.9 6.4 16 6.4zM8 16c-4.3 0-7 2.1-8 6.4 1.6-2.1 3.5-3 5.6-2.6 1.2.3 2.1 1.2 3.1 2.1 1.6 1.6 3.4 3.4 7.3 3.4 4.3 0 7-2.1 8-6.4-1.6 2.1-3.5 3-5.6 2.6-1.2-.3-2.1-1.2-3.1-2.1C13.7 17.8 11.9 16 8 16z"
        fill="#38BDF8"
      />
    </svg>
  );
}

export function TanStackIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="6" fill="#EF4444" opacity="0.15" />
      <path d="M7 16l4-8 4 16 4-12 4 4" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GitIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M29.5 14.9L17.1 2.5a1.7 1.7 0 00-2.4 0l-2.4 2.4 3 3A2 2 0 0118.5 11v.5a2 2 0 11-1 0V11a1 1 0 00-1.4-.9l-2.9-2.9v7.5a2 2 0 11-2 0V7a2 2 0 01-.5-3.9L8.3 5.7 2.5 11.5a1.7 1.7 0 000 2.4l12.4 12.4a1.7 1.7 0 002.4 0L29.5 14.9a1.7 1.7 0 000-2.4z"
        fill="#F05032"
      />
    </svg>
  );
}

export function GitHubIcon({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 2C8.27 2 2 8.27 2 16c0 6.19 4.01 11.44 9.57 13.3.7.13.96-.3.96-.68v-2.37c-3.9.85-4.72-1.88-4.72-1.88-.63-1.62-1.55-2.05-1.55-2.05-1.27-.87.1-.85.1-.85 1.4.1 2.14 1.44 2.14 1.44 1.25 2.14 3.27 1.52 4.07 1.16.13-.9.49-1.52.89-1.87-3.1-.35-6.37-1.56-6.37-6.93 0-1.53.55-2.78 1.44-3.76-.14-.35-.62-1.78.14-3.7 0 0 1.17-.38 3.85 1.44a13.3 13.3 0 017 0c2.67-1.82 3.84-1.44 3.84-1.44.76 1.92.28 3.35.14 3.7.9.98 1.44 2.23 1.44 3.76 0 5.38-3.28 6.57-6.4 6.92.5.43.95 1.3.95 2.62v3.88c0 .38.25.82.96.68C25.99 27.44 30 22.19 30 16 30 8.27 23.73 2 16 2z"
        fill="white"
      />
    </svg>
  );
}

export function SkillIcon({
  icon,
  className,
}: {
  icon: SkillIconName;
  className?: string;
}) {
  const props = { className };
  switch (icon) {
    case "html":
      return <HtmlIcon {...props} />;
    case "css":
      return <CssIcon {...props} />;
    case "javascript":
      return <JavaScriptIcon {...props} />;
    case "typescript":
      return <TypeScriptIcon {...props} />;
    case "react":
      return <ReactIcon {...props} />;
    case "nextjs":
      return <NextJsIcon {...props} />;
    case "tailwind":
      return <TailwindIcon {...props} />;
    case "tanstack":
      return <TanStackIcon {...props} />;
    case "git":
      return <GitIcon {...props} />;
    case "github":
      return <GitHubIcon {...props} />;
    default: {
      const exhaustiveCheck: never = icon;
      return exhaustiveCheck;
    }
  }
}
