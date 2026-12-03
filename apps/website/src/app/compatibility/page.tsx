import type { Metadata } from "next";
import { Binary, Cable, Radio, Server } from "lucide-react";
import { Cta } from "@/components/cta";
import { FeatureCard } from "@/components/feature-card";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { StatusPill } from "@/components/status-pill";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata(
  "Compatibility",
  "Planned CCTV and NVR compatibility, protocol explanations and transparent support statuses for Element View.",
);

const devices = [
  [
    "Hikvision",
    "Initial target",
    "Planned",
    "RTSP, ISAPI and ONVIF investigation",
    "No models verified",
  ],
  [
    "ANNKE",
    "Initial target",
    "Planned",
    "Hikvision-derived and ONVIF interfaces where available",
    "No models verified",
  ],
  [
    "HiLook",
    "Initial target",
    "Planned",
    "Hikvision ecosystem interfaces where available",
    "No models verified",
  ],
  [
    "Dahua",
    "Future target",
    "Planned",
    "RTSP, ONVIF and vendor API investigation",
    "Not yet tested",
  ],
  [
    "Reolink",
    "Future target",
    "Planned",
    "RTSP, ONVIF and vendor API investigation",
    "Not yet tested",
  ],
  [
    "Uniview",
    "Future target",
    "Planned",
    "RTSP, ONVIF and vendor API investigation",
    "Not yet tested",
  ],
  [
    "Amcrest",
    "Future target",
    "Planned",
    "RTSP, ONVIF and vendor API investigation",
    "Not yet tested",
  ],
  [
    "Generic ONVIF",
    "Future target",
    "Planned",
    "Profile-led interoperability",
    "Not yet tested",
  ],
] as const;

export default function CompatibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Compatibility"
        title={
          <>
            Published evidence,{" "}
            <span className="gradient-text">not a logo wall.</span>
          </>
        }
        description="Compatibility will be tracked by manufacturer, model, firmware, protocol and tested capability. No untested hardware is described as supported."
      />
      <section className="section-shell pb-20 sm:pb-28">
        <div className="mb-6 flex flex-wrap gap-3">
          <StatusPill>Planned — not tested</StatusPill>
          <StatusPill tone="amber">Experimental — limited testing</StatusPill>
          <StatusPill tone="green">Verified — evidence published</StatusPill>
        </div>
        <div className="table-wrap">
          <table className="comparison-table">
            <caption className="sr-only">
              Element View hardware compatibility plan
            </caption>
            <thead>
              <tr>
                <th>Manufacturer</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Technical path</th>
                <th>Evidence</th>
              </tr>
            </thead>
            <tbody>
              {devices.map(([brand, priority, status, path, evidence]) => (
                <tr key={brand}>
                  <td>{brand}</td>
                  <td>{priority}</td>
                  <td>
                    <StatusPill>{status}</StatusPill>
                  </td>
                  <td>{path}</td>
                  <td>{evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-sm leading-6 text-zinc-500">
          This matrix is deliberately conservative. “Planned” means the project
          intends to investigate compatibility; it is not a purchasing
          recommendation.
        </p>
      </section>
      <section className="border-y border-white/[.06] bg-[#0c0b10] py-20 sm:py-28">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Protocols, in plain English"
            title="One camera can expose several different interfaces."
            description="A complete viewing experience often combines standards and manufacturer-specific endpoints. The adapter layer will keep those details out of the rest of the application."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            <FeatureCard icon={Radio} title="RTSP">
              A widely used streaming protocol. It can deliver live or recorded
              media, but does not standardise every control, search or event
              function an NVR app needs.
            </FeatureCard>
            <FeatureCard icon={Cable} title="ONVIF Profile S">
              Primarily covers basic IP video streaming and configuration.
              Implementations vary, so claiming ONVIF alone does not prove full
              app compatibility.
            </FeatureCard>
            <FeatureCard icon={Server} title="ONVIF Profiles T and G">
              Profile T extends modern streaming and event capabilities; Profile
              G addresses recording, search and replay. Device support is not
              universal.
            </FeatureCard>
            <FeatureCard icon={Binary} title="Hikvision ISAPI">
              Hikvision’s HTTP-based application interface exposes device,
              event, search, playback and control functions. Availability and
              behaviour can vary by model and firmware.
            </FeatureCard>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
