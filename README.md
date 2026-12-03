# Element View

Your cameras. Your footage. Your privacy.

Element View is an early-stage, open-source proposal for a privacy-first CCTV and NVR viewing application. The first investigation targets are Hikvision, ANNKE and HiLook hardware. No mobile application has launched and no hardware is currently marked verified.

This repository contains the production-ready marketing website and the initial public technical documentation for the future mobile product.

## Website stack

- Next.js 16 App Router, React 19 and TypeScript
- Tailwind CSS 4 with a small project design system
- Lucide icons and a locally served Manrope variable font
- pnpm and Node.js 22
- ESLint, Prettier and Playwright
- Vercel-compatible output and GitHub Actions checks

## Local development

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open <http://localhost:3000>. The site does not require an authentication provider, database, analytics service or cookie banner.

## Quality checks

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm build
pnpm test:e2e
```

Playwright browsers may need to be installed once with `pnpm exec playwright install chromium`.

## Beta submissions

The beta interest form is disabled by default and clearly says that it is not collecting data. It becomes active only when `BETA_SUBMISSION_ENDPOINT` is configured at build and runtime with an HTTPS endpoint. `BETA_SUBMISSION_TOKEN` may contain a server-only bearer token.

The server sends a validated JSON object containing `email`, `manufacturer`, `model`, `platform`, `currentApp`, `reason`, `feedback`, `consent` and `submittedAt`. Before enabling collection, name the actual provider and data controller in the website privacy notice and establish a deletion/contact process.

## Configuration

Brand name, navigation and repository links are centralised in `src/config/site.ts`. The temporary name can be changed without searching every page for URLs.

Environment values still empty by design:

- `BETA_SUBMISSION_ENDPOINT`
- `BETA_SUBMISSION_TOKEN`
- a production `NEXT_PUBLIC_SITE_URL`

There is no authentication provider, GA4, PostHog or other analytics integration. No Turnstile widget is wired because no public form endpoint accepts data while submissions are disabled.

## Project status

See [ROADMAP.md](ROADMAP.md), [ARCHITECTURE.md](ARCHITECTURE.md), [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Product language deliberately distinguishes planned, experimental and verified capability.

## Licence

MIT is the initial proposed licence. See [LICENSE](LICENSE).
