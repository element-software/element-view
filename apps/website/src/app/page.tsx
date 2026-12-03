import {
  Ban,
  Camera,
  Check,
  CloudOff,
  Code2,
  EyeOff,
  Fingerprint,
  Gauge,
  HardDrive,
  LockKeyhole,
  Network,
  Play,
  Radio,
  ShieldCheck,
  Smartphone,
  WalletCards,
} from "lucide-react";
import { AppMockup } from "@/components/app-mockup";
import { ButtonLink } from "@/components/button-link";
import { Cta } from "@/components/cta";
import { FeatureCard } from "@/components/feature-card";
import { SectionHeading } from "@/components/section-heading";
import { StatusPill } from "@/components/status-pill";
import { siteConfig } from "@/config/site";

const principles = [
  [
    Ban,
    "No advertising",
    "The product model will not depend on selling attention or placing adverts beside your security feed.",
  ],
  [
    EyeOff,
    "No tracking",
    "No third-party analytics or advertising SDKs are planned for the mobile application.",
  ],
  [
    WalletCards,
    "No core subscription",
    "Live viewing, playback and export are intended to remain free core capabilities.",
  ],
  [
    Fingerprint,
    "No compulsory account",
    "Direct local access should work without creating an Element View account.",
  ],
  [
    CloudOff,
    "No mandatory cloud",
    "Your NVR should remain useful without a permanent manufacturer cloud connection.",
  ],
  [
    Code2,
    "Open by design",
    "Source code and security-relevant behaviour should be independently inspectable.",
  ],
] as const;

const plannedFeatures = [
  [
    Camera,
    "Live camera grids",
    "Responsive one, two and multi-camera layouts for the devices you already own.",
  ],
  [
    Play,
    "Playback timeline",
    "Find existing NVR recordings and move through them with an interactive timeline.",
  ],
  [
    HardDrive,
    "Footage export",
    "Save important clips locally without relying on a vendor’s cloud workflow.",
  ],
  [
    Radio,
    "Detection events",
    "Motion, person and vehicle events where the underlying hardware exposes them.",
  ],
  [
    Network,
    "Multiple locations",
    "One clear view across NVRs at home, work or other sites.",
  ],
  [
    LockKeyhole,
    "Secure remote access",
    "An optional self-hosted gateway is planned for encrypted access away from home.",
  ],
] as const;

const faqs = [
  [
    "Can I download Element View now?",
    "Not yet. Element View is an early-stage proposal and the mobile application has not launched. This website documents the intended direction and invites beta interest.",
  ],
  [
    "Will it replace my NVR?",
    "Initially, no. The first goal is to provide a better viewer for compatible existing NVRs. A separate open NVR operating system is only a potential later direction.",
  ],
  [
    "Will remote viewing require a subscription?",
    "The architecture is still being designed. Direct local access is intended to stay account-free, and the preferred remote option is an optional self-hosted gateway rather than compulsory manufacturer cloud access.",
  ],
  [
    "Does using a different app make my cameras private?",
    "Not by itself. Your NVR and camera firmware, network setup and any enabled manufacturer services still matter. Element View can reduce app-layer dependencies, not erase every device-level risk.",
  ],
  [
    "Which hardware will work?",
    "Hikvision, ANNKE and HiLook are the initial investigation targets. Nothing is labelled verified until it has been tested against specific models and firmware versions.",
  ],
  [
    "Is the project really open source?",
    "That is the commitment. The website is published under an MIT licence and the intended app architecture is documented openly. Future security-sensitive components should be reviewable too.",
  ],
] as const;

export default function HomePage() {
  return (
    <>
      <section className="section-shell grid min-h-[calc(100svh-4rem)] items-center gap-8 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
        <div>
          <StatusPill>Early-stage open-source project</StatusPill>
          <h1 className="mt-6 max-w-3xl text-[clamp(3.1rem,8vw,6.6rem)] leading-[.9] font-[680] tracking-[-.075em]">
            Your cameras. <span className="gradient-text">Your footage.</span>{" "}
            Your privacy.
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
            A proposed free, open-source CCTV application that puts you back in
            control — without compulsory accounts, advertising or mandatory
            manufacturer cloud connectivity.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/beta">Register beta interest</ButtonLink>
            <ButtonLink href={siteConfig.github} variant="secondary" external>
              View on GitHub
            </ButtonLink>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-zinc-500">
            <span className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-violet-400" />{" "}
              British-developed
            </span>
            <span className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-violet-400" /> No artificial
              camera limits
            </span>
            <span className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-violet-400" /> Mobile app
              planned
            </span>
          </div>
        </div>
        <AppMockup />
      </section>

      <section className="border-y border-white/[.06] bg-[#0c0b10] py-6">
        <div className="section-shell flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs font-semibold tracking-[.08em] text-zinc-500 uppercase">
          <span>Initial investigation targets</span>
          <span className="text-zinc-300">Hikvision</span>
          <span className="text-zinc-300">ANNKE</span>
          <span className="text-zinc-300">HiLook</span>
          <span>iOS + Android planned</span>
        </div>
      </section>

      <section className="section-shell py-20 sm:py-28">
        <SectionHeading
          eyebrow="Privacy is the starting point"
          title="Security software should not become another surveillance layer."
          description="Element View is being designed around a simple premise: the app that displays your cameras should collect as little about you as possible."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map(([icon, title, text]) => (
            <FeatureCard icon={icon} key={title} title={title}>
              {text}
            </FeatureCard>
          ))}
        </div>
      </section>

      <section className="border-y border-white/[.06] bg-[#0c0b10] py-20 sm:py-28">
        <div className="section-shell grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <SectionHeading
            eyebrow="Why another viewer?"
            title="Good hardware is too often tied to one software experience."
            description="Many CCTV owners have functioning cameras and recorders, but limited choice in how they access them. Element View aims to separate useful hardware from avoidable app and cloud dependency."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              [
                CloudOff,
                "Cloud dependency",
                "Remote viewing can be coupled to a manufacturer-operated relay or account system.",
              ],
              [
                Gauge,
                "Uneven experience",
                "Slow playback, awkward timelines and inconsistent notifications make routine use harder.",
              ],
              [
                WalletCards,
                "Feature restrictions",
                "Useful capabilities may sit behind subscriptions, product tiers or ecosystem boundaries.",
              ],
              [
                Smartphone,
                "Closed ecosystems",
                "Switching the viewing app can be difficult even where devices expose industry protocols.",
              ],
            ].map(([Icon, title, text]) => {
              const IconComponent = Icon as typeof CloudOff;
              return (
                <article className="content-card" key={title as string}>
                  <IconComponent className="h-5 w-5 text-violet-300" />
                  <h3 className="mt-5">{title as string}</h3>
                  <p className="text-sm">{text as string}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell py-20 sm:py-28">
        <SectionHeading
          eyebrow="Proposed application"
          title="The familiar essentials, rebuilt with clarity."
          description="These capabilities are planned, not shipped. The project will validate them in stages and publish model-level compatibility evidence as testing progresses."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {plannedFeatures.map(([icon, title, text]) => (
            <FeatureCard icon={icon} key={title} status="Planned" title={title}>
              {text}
            </FeatureCard>
          ))}
        </div>
        <div className="mt-7">
          <ButtonLink href="/features" variant="secondary">
            See all planned features
          </ButtonLink>
        </div>
      </section>

      <section className="border-y border-white/[.06] bg-[#0c0b10] py-20 sm:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="content-card bg-[radial-gradient(circle_at_top_right,rgba(109,40,217,.18),transparent_50%)]">
            <div className="flex items-center justify-between">
              <span className="feature-icon">
                <WifiIcon />
              </span>
              <StatusPill tone="green">First priority</StatusPill>
            </div>
            <h2 className="mt-7 text-2xl">Direct on your local network</h2>
            <p>
              Connect the app to a compatible NVR over your own Wi-Fi or LAN. No
              Element View account should be required for basic local access.
            </p>
            <ul className="bullet-list">
              <li>
                <Check className="h-4 w-4" />
                Credentials stored securely on your device
              </li>
              <li>
                <Check className="h-4 w-4" />
                No central credential database
              </li>
              <li>
                <Check className="h-4 w-4" />
                Existing recordings remain on your NVR
              </li>
            </ul>
          </div>
          <div>
            <SectionHeading
              eyebrow="Local first, remote by choice"
              title="Keep the short path simple."
              description="Local connectivity comes first. Later, an optional self-hosted gateway is proposed for encrypted remote access, QR pairing and notifications — without making it compulsory for people who only view cameras at home."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/privacy" variant="secondary">
                Read the privacy architecture
              </ButtonLink>
              <ButtonLink href="/roadmap" variant="quiet">
                View the roadmap
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Open source commitment"
              title="Trust should be inspectable."
              description="The client, protocol adapters and future gateway are intended to be developed in public. That makes privacy claims testable, encourages interoperability and gives contributors a meaningful way to improve the product."
            />
            <div className="mt-7">
              <ButtonLink href="/open-source">How to contribute</ButtonLink>
            </div>
          </div>
          <div className="content-card font-mono text-sm leading-7 text-zinc-400">
            <p className="mt-0 text-violet-300">$ element-view inspect</p>
            <p>
              <span className="text-emerald-300">✓</span> no advertising SDKs
            </p>
            <p>
              <span className="text-emerald-300">✓</span> local-first connection
              path
            </p>
            <p>
              <span className="text-emerald-300">✓</span> documented
              manufacturer adapters
            </p>
            <p>
              <span className="text-amber-300">○</span> implementation in
              progress
            </p>
            <p className="text-zinc-600"># independently auditable by design</p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[.06] bg-[#0c0b10] py-20 sm:py-28">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Development path"
            title="Evidence before promises."
            description="No guaranteed dates. Each phase is intended to prove the foundations needed for the next."
          />
          <div className="mt-10 grid gap-3 md:grid-cols-5">
            {[
              "Local proof of concept",
              "Mobile MVP",
              "Events, audio & PTZ",
              "Self-hosted gateway",
              "Broader compatibility",
            ].map((phase, index) => (
              <div className="content-card min-h-36" key={phase}>
                <span className="text-xs font-bold text-violet-400">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-sm">{phase}</h3>
              </div>
            ))}
          </div>
          <div className="mt-7">
            <ButtonLink href="/roadmap" variant="secondary">
              Explore every phase
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section-shell py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered plainly."
            description="The project is early. Where a technical or product decision is not settled, we say so."
          />
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}

function WifiIcon() {
  return <ShieldCheck aria-hidden="true" className="h-5 w-5" />;
}
