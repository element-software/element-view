import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
  return (
    <section className="section-shell flex min-h-[70svh] flex-col items-start justify-center">
      <p className="eyebrow">404 · Camera offline</p>
      <h1 className="mt-5 max-w-3xl text-5xl leading-none font-semibold tracking-[-.055em] sm:text-7xl">
        This view is not available.
      </h1>
      <p className="mt-5 max-w-lg leading-7 text-zinc-400">
        The page may have moved, or the address may be incorrect. The cameras
        are probably fine.
      </p>
      <div className="mt-8">
        <ButtonLink href="/">Return home</ButtonLink>
      </div>
    </section>
  );
}
