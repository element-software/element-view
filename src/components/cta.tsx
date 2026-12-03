import { ButtonLink } from "@/components/button-link";

export function Cta() {
  return (
    <section className="section-shell py-16 sm:py-24">
      <div className="cta-panel">
        <div className="cta-glow" aria-hidden="true" />
        <p className="eyebrow">Help shape the alternative</p>
        <h2>Your hardware should outlive its app.</h2>
        <p>
          Tell us what equipment you use and which features matter most. We’ll
          use that evidence to prioritise the proof of concept and mobile MVP.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href="/beta">Register beta interest</ButtonLink>
          <ButtonLink href="/open-source" variant="secondary">
            Explore the project
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
