import type { Metadata } from "next";
import {
  Bug,
  Code2,
  FileSearch,
  GitPullRequest,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { Cta } from "@/components/cta";
import { FeatureCard } from "@/components/feature-card";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata(
  "Open source",
  "The Element View open-source philosophy, contribution paths and security transparency commitment.",
);

export default function OpenSourcePage() {
  return (
    <>
      <PageHero
        eyebrow="Open source"
        title={
          <>
            Privacy claims should be{" "}
            <span className="gradient-text">possible to verify.</span>
          </>
        }
        description="Element View is intended to be built in public: the mobile clients, manufacturer adapters, protocol behaviour and optional gateway should be understandable beyond the core team."
      >
        <ButtonLink href={siteConfig.github} external>
          Browse the repository
        </ButtonLink>
        <ButtonLink href={siteConfig.githubIssues} variant="secondary" external>
          View open issues
        </ButtonLink>
      </PageHero>
      <section className="section-shell pb-20 sm:pb-28">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard icon={FileSearch} title="Auditable by default">
            Document security boundaries and keep security-relevant behaviour
            visible to reviewers.
          </FeatureCard>
          <FeatureCard icon={Code2} title="Modular adapters">
            Separate manufacturer quirks from shared product code so
            contributors can extend support safely.
          </FeatureCard>
          <FeatureCard icon={ShieldCheck} title="Responsible disclosure">
            Give researchers a clear private route for reporting security issues
            before public discussion.
          </FeatureCard>
          <FeatureCard icon={Bug} title="Reproducible reports">
            Capture models, firmware, protocol traces with secrets removed, and
            exact failure conditions.
          </FeatureCard>
          <FeatureCard icon={GitPullRequest} title="Reviewable changes">
            Use focused pull requests, automated checks and documented
            compatibility evidence.
          </FeatureCard>
          <FeatureCard icon={HeartHandshake} title="Community direction">
            Let owners, developers and security researchers improve priorities
            with real-world evidence.
          </FeatureCard>
        </div>
      </section>
      <section className="border-y border-white/[.06] bg-[#0c0b10] py-20 sm:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Ways to participate"
            title="Useful contributions start before the app exists."
            description="Protocol research, hardware evidence, accessibility review, interface critique and documentation all help reduce risk before implementation expands."
          />
          <div className="prose-grid">
            <article className="content-card">
              <h3>Developers</h3>
              <p>
                Review the architecture, improve the website, help design
                testable adapter contracts and take on scoped issues.
              </p>
            </article>
            <article className="content-card">
              <h3>Hardware owners</h3>
              <p>
                Register models and firmware versions, describe workflows and
                later help validate experimental support.
              </p>
            </article>
            <article className="content-card">
              <h3>Security researchers</h3>
              <p>
                Challenge threat models and use the process in SECURITY.md for
                vulnerabilities.
              </p>
            </article>
            <article className="content-card">
              <h3>Designers and writers</h3>
              <p>
                Improve accessibility, error language and the clarity of complex
                camera and playback interactions.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section-shell py-20 sm:py-28">
        <div className="content-card">
          <h2>Licence and governance</h2>
          <p>
            The repository begins under the MIT licence as an initial proposal.
            Dependencies and protocol research must respect their own licences
            and applicable law. Governance, maintainer responsibilities and any
            future trademark policy should be documented before the project
            represents a mature community product.
          </p>
        </div>
      </section>
      <Cta />
    </>
  );
}
