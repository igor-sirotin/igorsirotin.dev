// Site-wide copy and links. Edit here, not in page templates.

export const SITE = {
  name: "Igor Sirotin",
  url: "https://igorsirotin.dev",
  // Main-page tagline (from the Claude Design "Home" board).
  tagline:
    "C++/Go developer turned product lead, now shipping decentralised messaging at Logos.",
  description:
    "Igor Sirotin: C++/Go developer turned product lead, now shipping decentralised messaging at Logos.",
  footerNote: "No newsletter, no cookie banner.",
} as const;

export type ExternalLink = { label: string; href: string | null };

// "Elsewhere" links on the main page. Entries with href: null are not rendered.
export const LINKS: ExternalLink[] = [
  { label: "GitHub", href: "https://github.com/igor-sirotin" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sirotin/" },
  { label: "X", href: null }, // TODO: profile URL
  { label: "Email", href: "mailto:me@igorsirotin.dev" },
];

export const NAV = [
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
] as const;
