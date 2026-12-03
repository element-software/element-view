# Element View

Your cameras. Your footage. Your privacy.

Element View is an early-stage, open-source proposal for a privacy-first CCTV and NVR viewing application. The first investigation targets are Hikvision, ANNKE and HiLook hardware. No mobile application has launched and no hardware is currently marked verified.

This repository is a pnpm + Turborepo monorepo:

| Path           | What it is                                                        |
| -------------- | ----------------------------------------------------------------- |
| `apps/website` | Marketing website (port 3000)                                     |
| `apps/viewer`  | Experimental web viewer for Frigate and go2rtc on your LAN (3001) |
| `packages/ui`  | Shared components (logo) and theme styles                         |

## Web viewer (experimental)

The viewer shows live video from [Frigate](https://frigate.video) or [go2rtc](https://github.com/AlexxIT/go2rtc) on your local network. Run it on a machine on the same network as your server:

```bash
pnpm install
pnpm --filter viewer dev
```

Open <http://localhost:3001>, choose Frigate or go2rtc and enter its local address, e.g. `http://192.168.1.10:5000` (Frigate) or `http://192.168.1.10:1984` (go2rtc).

How it works:

- Your connection details are kept only in your browser: session storage by default, or local storage if you tick "remember". Nothing is stored on a server.
- The viewer's local Next.js server forwards API calls and the WebRTC offer/answer, because Frigate and go2rtc don't allow direct browser requests from another origin. It stores and logs nothing, and only accepts local network addresses.
- Video goes directly from go2rtc to your browser over WebRTC. No STUN/TURN servers are used, so nothing leaves your network.

Requirements and known limits:

- go2rtc's WebRTC port (8555 by default, TCP and UDP) must be reachable from your browser.
- Frigate on port 8971 needs a username and password, plus either a trusted certificate or TLS turned off. Port 5000 works without logging in if it's exposed.
- Browsers can't reliably play H.265 over WebRTC. Use an H.264 substream, or have go2rtc transcode with ffmpeg.
- Live view only for now. No recordings, events, PTZ or audio controls yet.
- The viewer needs to run on your network. A copy hosted on the internet can't reach your cameras.

No camera, NVR or firmware is marked verified.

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
cp apps/website/.env.example apps/website/.env.local
pnpm dev
```

Open <http://localhost:3000> for the website and <http://localhost:3001> for the viewer. The website does not require an authentication provider, database, analytics service or cookie banner.

## Quality checks

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm build
pnpm test
pnpm --filter website test:e2e
```

Playwright browsers may need to be installed once with `pnpm exec playwright install chromium`.

## Beta submissions

The beta interest form is disabled by default and clearly says that it is not collecting data. It becomes active only when `BETA_SUBMISSION_ENDPOINT` is configured at build and runtime with an HTTPS endpoint. `BETA_SUBMISSION_TOKEN` may contain a server-only bearer token.

The server sends a validated JSON object containing `email`, `manufacturer`, `model`, `platform`, `currentApp`, `reason`, `feedback`, `consent` and `submittedAt`. Before enabling collection, name the actual provider and data controller in the website privacy notice and establish a deletion/contact process.

## Configuration

Brand name, navigation and repository links are centralised in `apps/website/src/config/site.ts`. The temporary name can be changed without searching every page for URLs.

Environment values still empty by design:

- `BETA_SUBMISSION_ENDPOINT`
- `BETA_SUBMISSION_TOKEN`
- a production `NEXT_PUBLIC_SITE_URL`

There is no authentication provider, GA4, PostHog or other analytics integration. No Turnstile widget is wired because no public form endpoint accepts data while submissions are disabled.

## Project status

See [ROADMAP.md](ROADMAP.md), [ARCHITECTURE.md](ARCHITECTURE.md), [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Product language deliberately distinguishes planned, experimental and verified capability.

## Licence

MIT is the initial proposed licence. See [LICENSE](LICENSE).
