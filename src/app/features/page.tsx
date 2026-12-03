import type { Metadata } from "next";
import {
  AudioLines,
  BellRing,
  Camera,
  Car,
  Download,
  Fingerprint,
  Gauge,
  Home,
  Joystick,
  LayoutGrid,
  Mic2,
  Network,
  Play,
  Radio,
  ScanFace,
} from "lucide-react";
import { Cta } from "@/components/cta";
import { FeatureCard } from "@/components/feature-card";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata(
  "Planned features",
  "Explore the planned live viewing, playback, export, notification, audio, PTZ and integration capabilities for Element View.",
);

const features = [
  [
    Camera,
    "Live viewing",
    "View compatible NVR and camera streams with fast reconnects and clear connection health.",
  ],
  [
    LayoutGrid,
    "Multi-camera layouts",
    "Move between focused, split and grid layouts without artificial camera-count limits.",
  ],
  [
    Play,
    "Existing NVR playback",
    "Browse recordings already stored on the NVR rather than moving footage to a new cloud.",
  ],
  [
    Gauge,
    "Interactive timeline",
    "Scrub by time, visualise recording segments and jump directly to available events.",
  ],
  [
    Download,
    "Footage export",
    "Choose a time range and save a playable clip to the device with clear progress and errors.",
  ],
  [
    ScanFace,
    "H.264 and H.265 decoding",
    "Use platform hardware decoding where supported for smooth playback and lower power use.",
  ],
  [
    BellRing,
    "Detection notifications",
    "Surface motion, person and vehicle events when compatible hardware exposes them.",
  ],
  [
    Joystick,
    "PTZ controls",
    "Pan, tilt, zoom and call presets on supported cameras with responsive controls.",
  ],
  [
    Mic2,
    "Two-way audio",
    "Listen and speak through compatible camera audio paths with explicit microphone controls.",
  ],
  [
    Network,
    "Multiple NVRs and locations",
    "Organise cameras across home, work and other sites in one coherent view.",
  ],
  [
    Fingerprint,
    "Biometric locking",
    "Protect application access with device biometrics and a secure fallback.",
  ],
  [
    Radio,
    "Secure remote viewing",
    "Use a planned optional self-hosted gateway for encrypted access away from the local network.",
  ],
  [
    Home,
    "Home Assistant integration",
    "Expose useful entities and events without making a home-automation platform mandatory.",
  ],
  [
    Car,
    "Event filtering",
    "Filter by camera, time and detection category where the source data supports it.",
  ],
  [
    AudioLines,
    "Clear diagnostics",
    "Show protocol, codec and connection information in a form that helps owners and contributors troubleshoot.",
  ],
] as const;

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Planned functionality"
        title={
          <>
            Everything you need to view.{" "}
            <span className="gradient-text">Nothing you do not.</span>
          </>
        }
        description="The feature set is a product direction, not a launch claim. Capabilities will move from planned to experimental and then verified only as working implementations and hardware tests exist."
      />
      <section className="section-shell pb-20 sm:pb-28">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([icon, title, text]) => (
            <FeatureCard icon={icon} key={title} status="Planned" title={title}>
              {text}
            </FeatureCard>
          ))}
        </div>
      </section>
      <section className="border-y border-white/[.06] bg-[#0c0b10] py-20 sm:py-28">
        <div className="section-shell">
          <SectionHeading
            eyebrow="How status works"
            title="A feature is not supported until it is proven."
            description="Documentation and the interface will use consistent status language so an aspiration cannot be mistaken for a tested capability."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            <article className="content-card">
              <span className="text-sm font-bold text-zinc-400">Planned</span>
              <p>
                Defined in the product direction, with technical investigation
                or implementation still to come.
              </p>
            </article>
            <article className="content-card">
              <span className="text-sm font-bold text-amber-300">
                Experimental
              </span>
              <p>
                Implemented for testing but incomplete, unstable or validated
                against too little hardware.
              </p>
            </article>
            <article className="content-card">
              <span className="text-sm font-bold text-emerald-300">
                Verified
              </span>
              <p>
                Tested against a named device, firmware version and scenario
                with reproducible evidence.
              </p>
            </article>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
