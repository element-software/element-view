import type { Metadata } from "next";
import {
  Check,
  CloudOff,
  Code2,
  Database,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Router,
} from "lucide-react";
import { Cta } from "@/components/cta";
import { FeatureCard } from "@/components/feature-card";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata(
  "Privacy",
  "The intended local-first privacy architecture for Element View and the privacy notice for this website.",
);

const architecture = [
  [
    Router,
    "Local-first connectivity",
    "The first connection path should stay between your phone and NVR on the network you control.",
  ],
  [
    KeyRound,
    "Secure credential storage",
    "NVR credentials should use the operating system’s protected credential store, not plain local files.",
  ],
  [
    LockKeyhole,
    "Encrypted remote connections",
    "The proposed gateway will use authenticated encryption and deliberate device pairing.",
  ],
  [
    EyeOff,
    "No tracking SDKs",
    "The mobile application is not intended to contain advertising or cross-app tracking libraries.",
  ],
  [
    Database,
    "No central credential store",
    "Element View should not operate a central database of users’ CCTV usernames or passwords.",
  ],
  [
    CloudOff,
    "No mandatory footage cloud",
    "Recordings should remain on the NVR unless the owner explicitly exports or moves them.",
  ],
  [
    Code2,
    "Open security transparency",
    "Security-sensitive code and design decisions should be open to independent review.",
  ],
] as const;

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy architecture"
        title={
          <>
            Keep the connection{" "}
            <span className="gradient-text">close to home.</span>
          </>
        }
        description="Element View is intended to minimise the systems between you and your cameras. Local access comes first; remote access should be optional, explicit and technically inspectable."
      />
      <section className="section-shell pb-20 sm:pb-28">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {architecture.map(([icon, title, text]) => (
            <FeatureCard
              icon={icon}
              key={title}
              status="Intended"
              title={title}
            >
              {text}
            </FeatureCard>
          ))}
        </div>
      </section>
      <section className="border-y border-white/[.06] bg-[#0c0b10] py-20 sm:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Important limitation"
            title="A different app cannot rewrite your NVR firmware."
            description="Replacing a manufacturer viewing application may reduce app-layer data sharing and cloud dependency. It does not automatically remove risks in proprietary cameras, NVR firmware, network configuration or manufacturer services that remain enabled."
          />
          <div className="content-card">
            <h2>Privacy remains a system property</h2>
            <ul className="bullet-list">
              <li>
                <Check className="h-4 w-4" />
                Keep NVR and camera firmware maintained
              </li>
              <li>
                <Check className="h-4 w-4" />
                Use unique credentials and a segmented network where practical
              </li>
              <li>
                <Check className="h-4 w-4" />
                Disable services and outbound access you do not need
              </li>
              <li>
                <Check className="h-4 w-4" />
                Understand the security implications of remote access
              </li>
            </ul>
            <p>
              Element View will document what it can control and avoid implying
              protection beyond that boundary.
            </p>
          </div>
        </div>
      </section>
      <section className="section-shell py-20 sm:py-28" id="website-notice">
        <SectionHeading
          eyebrow="Website privacy notice"
          title="What this website actually does."
          description="This notice covers the marketing website you are reading, not the proposed mobile application."
        />
        <div className="mt-10 grid gap-3 lg:grid-cols-2">
          <article className="content-card">
            <h2>Current operation</h2>
            <p>
              This website includes no analytics, advertising pixels, external
              tracking scripts or application-set cookies. Fonts and artwork are
              served with the site. Standard infrastructure logs may still be
              processed by the hosting provider for security, reliability and
              abuse prevention; their retention depends on the selected host.
            </p>
            <p>
              No beta details are collected while the form is shown as
              unavailable.
            </p>
          </article>
          <article className="content-card">
            <h2>If beta submissions are enabled</h2>
            <p>
              The form will send the email address, NVR manufacturer and model,
              mobile platform, current CCTV application, reason for interest and
              optional feedback that you choose to provide. It also records your
              explicit consent to beta communications.
            </p>
            <p>
              The configured form provider will process that submission. This
              notice and the form status must be updated before collection
              begins.
            </p>
          </article>
          <article className="content-card">
            <h3>Your choices</h3>
            <p>
              Do not submit optional information you do not want processed. Once
              a contact channel is published, you will be able to request
              access, correction or deletion of beta-interest data.
            </p>
          </article>
          <article className="content-card">
            <h3>Changes</h3>
            <p>
              This notice will be revised when hosting, submission or
              measurement practices change. Material changes should be reflected
              in the repository history and on this page.
            </p>
          </article>
        </div>
        <p className="mt-6 text-xs text-zinc-600">
          Notice version: 3 December 2026. No organisation, postal address or
          data-protection contact has been invented while project governance is
          still being established.
        </p>
      </section>
      <Cta />
    </>
  );
}
