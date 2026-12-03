import type { Metadata } from "next";
import {
  Check,
  Cloud,
  Coins,
  Eye,
  Layers3,
  Smartphone,
  Unplug,
} from "lucide-react";
import { Cta } from "@/components/cta";
import { FeatureCard } from "@/components/feature-card";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata(
  "Why Element View",
  "Why a free, privacy-first and open-source alternative to proprietary CCTV viewing applications is worth building.",
);

const motivations = [
  [
    Cloud,
    "Manufacturer cloud dependency",
    "Account and relay services can be convenient, but they also make continued access dependent on a service the hardware owner does not control.",
  ],
  [
    Eye,
    "Privacy and data ownership",
    "Camera metadata, notification events and account activity deserve the same care as the footage itself. Collection should be minimised and clearly explained.",
  ],
  [
    Layers3,
    "Proprietary ecosystems",
    "Hardware that supports documented or discoverable protocols can still be difficult to use outside the manufacturer’s preferred application.",
  ],
  [
    Coins,
    "Paid feature restrictions",
    "Subscriptions can make sense for genuinely hosted services, but basic access to locally owned hardware should not require an indefinite fee.",
  ],
  [
    Smartphone,
    "Poor everyday experiences",
    "Unclear timelines, inconsistent playback and noisy interfaces can turn a routine security task into a frustrating one.",
  ],
  [
    Unplug,
    "A missing open alternative",
    "There are useful protocol tools and specialist viewers, but no comprehensive free mobile replacement yet covers the full NVR experience across manufacturers.",
  ],
] as const;

export default function WhyPage() {
  return (
    <>
      <PageHero
        eyebrow="Why Element View"
        title={
          <>
            Own the hardware.{" "}
            <span className="gradient-text">Choose the software.</span>
          </>
        }
        description="Element View starts with a practical frustration: capable CCTV equipment should not become less useful because its preferred application changes, degrades or no longer fits its owner’s expectations."
      />
      <section className="section-shell pb-20 sm:pb-28">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {motivations.map(([icon, title, text]) => (
            <FeatureCard icon={icon} key={title} title={title}>
              {text}
            </FeatureCard>
          ))}
        </div>
      </section>
      <section className="border-y border-white/[.06] bg-[#0c0b10] py-20 sm:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="A balanced position"
            title="Convenience is real. So is dependency."
            description="Manufacturer applications can make setup, notifications and remote access straightforward. The issue is not that every cloud feature is inherently harmful; it is that owners often have little practical choice about the connection path or software."
          />
          <div className="content-card">
            <h2>What we will not claim</h2>
            <p>
              Element View will not claim that a manufacturer accesses private
              footage without credible evidence. Security and privacy concerns
              should be specific, sourced and proportionate.
            </p>
            <ul className="bullet-list">
              <li>
                <Check className="h-4 w-4" />
                Distinguish app behaviour from NVR firmware behaviour
              </li>
              <li>
                <Check className="h-4 w-4" />
                Separate observed facts from technical assumptions
              </li>
              <li>
                <Check className="h-4 w-4" />
                Publish tested models and firmware versions
              </li>
              <li>
                <Check className="h-4 w-4" />
                Correct mistakes in public
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section-shell py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHeading
            eyebrow="The intended outcome"
            title="More choice, not another lock-in."
            description="Element View should be a dependable option among many. Open protocols, exportable configuration and public source code are part of ensuring the project does not recreate the dependency it is trying to reduce."
          />
          <div className="prose-grid">
            <article className="content-card">
              <h3>For camera owners</h3>
              <p>
                Keep useful hardware, view recordings clearly and decide whether
                remote access belongs on your network.
              </p>
            </article>
            <article className="content-card">
              <h3>For the community</h3>
              <p>
                Build and verify adapters together, share compatibility evidence
                and audit security-relevant code.
              </p>
            </article>
            <article className="content-card">
              <h3>For the ecosystem</h3>
              <p>
                Encourage documented interfaces and demonstrate that
                interoperability can improve product longevity.
              </p>
            </article>
            <article className="content-card">
              <h3>For the long term</h3>
              <p>
                Create a foundation that can outlive any one contributor,
                company or hosted service.
              </p>
            </article>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
