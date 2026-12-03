import Link from "next/link";
import { Code2 } from "lucide-react";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-grid">
        <div>
          <Link aria-label="Element View home" href="/">
            <Logo />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-400">
            A proposed free, open-source and privacy-first way to view the
            security cameras you already own.
          </p>
          <p className="mt-5 text-xs text-zinc-500">
            Early-stage project. No mobile application has launched yet.
          </p>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <ul className="footer-links">
            {siteConfig.nav.slice(0, 4).map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-label">Project</p>
          <ul className="footer-links">
            <li>
              <Link href="/roadmap">Roadmap</Link>
            </li>
            <li>
              <Link href="/open-source">Open source</Link>
            </li>
            <li>
              <Link href="/beta">Beta interest</Link>
            </li>
            <li>
              <Link href="/privacy#website-notice">Website privacy</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-label">Code</p>
          <ul className="footer-links">
            <li>
              <Link href={siteConfig.github} rel="noreferrer" target="_blank">
                <Code2 className="mr-2 inline h-4 w-4" /> GitHub
              </Link>
            </li>
            <li>
              <Link
                href={siteConfig.githubIssues}
                rel="noreferrer"
                target="_blank"
              >
                Issues
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="section-shell footer-bottom">
        <p>© {siteConfig.copyrightYear} Element View contributors.</p>
        <p>British-developed · Proposed MIT licence</p>
      </div>
    </footer>
  );
}
