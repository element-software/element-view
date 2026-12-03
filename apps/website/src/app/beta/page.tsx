import type { Metadata } from "next";
import { BetaForm } from "@/components/beta-form";
import { PageHero } from "@/components/page-hero";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata(
  "Beta interest",
  "Register interest in testing the planned Element View mobile application with your CCTV hardware.",
);

export default function BetaPage() {
  const submissionsEnabled = Boolean(process.env.BETA_SUBMISSION_ENDPOINT);
  return (
    <>
      <PageHero
        eyebrow="Beta interest"
        title={
          <>
            Help test against{" "}
            <span className="gradient-text">real hardware.</span>
          </>
        }
        description="The application has not launched. Beta interest will help prioritise manufacturers, models and everyday workflows when secure collection is configured."
      />
      <section className="section-shell grid gap-8 pb-20 sm:pb-28 lg:grid-cols-[.68fr_1.32fr]">
        <aside className="content-card h-fit">
          <h2>What to expect</h2>
          <p>
            Registration is an expression of interest, not a guarantee of access
            or a release date. Test invitations will depend on implementation
            progress, platform availability and relevant hardware.
          </p>
          <h3 className="mt-7">Data minimisation</h3>
          <p>
            Never send NVR passwords, addresses, serial numbers, public IP
            addresses or footage through this form.
          </p>
          <h3 className="mt-7">Current status</h3>
          <p>
            {submissionsEnabled
              ? "A server-side submission provider is configured. Review the website privacy notice before sending."
              : "Collection is deliberately disabled until a secure provider and governance process are ready."}
          </p>
        </aside>
        <BetaForm enabled={submissionsEnabled} />
      </section>
    </>
  );
}
