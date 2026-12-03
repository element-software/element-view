import type { ReactNode } from "react";
import { StatusPill } from "@/components/status-pill";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero section-shell">
      <div className="page-hero-glow" aria-hidden="true" />
      <StatusPill>{eyebrow}</StatusPill>
      <h1 className="page-title">{title}</h1>
      <p className="page-intro">{description}</p>
      {children ? (
        <div className="mt-8 flex flex-wrap gap-3">{children}</div>
      ) : null}
    </section>
  );
}
