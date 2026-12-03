import type { Metadata } from "next";
import { Cta } from "@/components/cta";
import { PageHero } from "@/components/page-hero";
import { StatusPill } from "@/components/status-pill";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata(
  "Roadmap",
  "The phased Element View development roadmap, from local NVR proof of concept to broader compatibility.",
);

const phases = [
  [
    "01",
    "Direct local connectivity",
    "Build a protocol proof of concept for direct NVR discovery, authentication and live streaming on the local network. Establish repeatable device and firmware testing.",
    "Foundation",
  ],
  [
    "02",
    "Mobile MVP",
    "Deliver an iOS and Android application with live viewing, existing NVR recording search, an interactive playback timeline and footage export for a narrow verified hardware set.",
    "Planned",
  ],
  [
    "03",
    "Richer camera controls",
    "Add detection events and notifications, audio paths, PTZ controls and broader manufacturer compatibility without weakening the adapter boundaries.",
    "Planned",
  ],
  [
    "04",
    "Optional self-hosted gateway",
    "Create an optional gateway for encrypted remote access, deliberate QR pairing and notification delivery. Local-only operation must remain viable.",
    "Planned",
  ],
  [
    "05",
    "Universal compatibility",
    "Pursue wider standards-based and manufacturer-specific support. Explore, rather than promise, a potential independent NVR operating system.",
    "Long-term direction",
  ],
] as const;

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        eyebrow="Development roadmap"
        title={
          <>
            A sequence of proofs,{" "}
            <span className="gradient-text">not promised dates.</span>
          </>
        }
        description="The roadmap communicates order and intent. Scope will change as real hardware, protocol behaviour, contributor capacity and security review provide better evidence."
      />
      <section className="section-shell pb-20 sm:pb-28">
        <div className="phase-list">
          {phases.map(([number, title, description, status]) => (
            <article className="phase-card" key={number}>
              <span className="phase-number">{number}</span>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2>{title}</h2>
                  <StatusPill tone={number === "01" ? "purple" : "grey"}>
                    {status}
                  </StatusPill>
                </div>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="form-alert mt-7">
          No phase has a guaranteed release date. Public milestones and issue
          history will be the source of truth as implementation begins.
        </div>
      </section>
      <Cta />
    </>
  );
}
