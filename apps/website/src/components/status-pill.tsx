export function StatusPill({
  children,
  tone = "purple",
}: {
  children: React.ReactNode;
  tone?: "purple" | "green" | "amber" | "grey";
}) {
  return <span className={`status-pill status-${tone}`}>{children}</span>;
}
