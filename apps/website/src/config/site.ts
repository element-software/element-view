export const siteConfig = {
  name: "Element View",
  shortName: "Element View",
  description:
    "A proposed free, open-source and privacy-first CCTV application for viewing the cameras you already own.",
  tagline: "Your cameras. Your footage. Your privacy.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  github: "https://github.com/element-software/element-view",
  githubIssues: "https://github.com/element-software/element-view/issues",
  locale: "en_GB",
  creator: "Element View contributors",
  copyrightYear: 2026,
  nav: [
    { label: "Why", href: "/why" },
    { label: "Features", href: "/features" },
    { label: "Privacy", href: "/privacy" },
    { label: "Compatibility", href: "/compatibility" },
    { label: "Roadmap", href: "/roadmap" },
    { label: "Open source", href: "/open-source" },
  ],
} as const;

export type NavItem = (typeof siteConfig.nav)[number];
