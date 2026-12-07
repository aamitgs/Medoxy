import type { ReactNode } from "react";
import { socialLinks } from "@/data/site";

// Lucide v1 dropped brand icons, so these are inline outline SVGs (24x24 grid).
const icons: Record<string, ReactNode> = {
  Facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  Instagram: (
    <>
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </>
  ),
  LinkedIn: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  YouTube: (
    <>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </>
  ),
};

function SocialIcon({ label }: { label: string }) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[label]}
    </svg>
  );
}

export function SocialLinks({ tone = "light" }: { tone?: "light" | "dark" }) {
  const baseClass =
    tone === "dark"
      ? "border-medoxy-border bg-white text-medoxy-text hover:border-medoxy-primary hover:text-medoxy-primary"
      : "border-white/15 bg-white/10 text-white hover:border-medoxy-primary hover:bg-medoxy-primary";

  return (
    <div className="flex flex-wrap gap-2" aria-label="Social media links">
      {socialLinks.map((item) => {
        return (
          <a
            key={item.label}
            className={`grid h-10 w-10 place-items-center rounded-lg border transition ${baseClass}`}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
            title={item.label}
          >
            <SocialIcon label={item.label} />
          </a>
        );
      })}
    </div>
  );
}
