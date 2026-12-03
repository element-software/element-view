import type { LucideIcon } from "lucide-react";

export function FeatureCard({
  icon: Icon,
  title,
  children,
  status,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
  status?: string;
}) {
  return (
    <article className="feature-card">
      <div className="feature-icon">
        <Icon aria-hidden="true" className="h-5 w-5" />
      </div>
      {status ? <span className="card-status">{status}</span> : null}
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}
