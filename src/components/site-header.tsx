import Link from "next/link";
import { Code2, Menu } from "lucide-react";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="section-shell flex h-16 items-center justify-between gap-5">
        <Link aria-label="Element View home" href="/">
          <Logo />
        </Link>
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.nav.map((item) => (
            <Link className="nav-link" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Link
            aria-label="View Element View on GitHub"
            className="icon-button"
            href={siteConfig.github}
            rel="noreferrer"
            target="_blank"
          >
            <Code2 className="h-4 w-4" />
          </Link>
          <Link className="button button-primary button-small" href="/beta">
            Join the beta
          </Link>
        </div>
        <details className="mobile-menu lg:hidden">
          <summary aria-label="Open navigation">
            <Menu className="h-5 w-5" />
          </summary>
          <div className="mobile-menu-panel">
            <nav aria-label="Mobile navigation">
              {siteConfig.nav.map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
              <Link href="/beta">Join the beta</Link>
              <Link href={siteConfig.github}>GitHub</Link>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
