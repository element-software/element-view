# Repository guide for coding agents

- Keep user-facing language in British English.
- Never describe planned or experimental hardware support as verified.
- Do not imply that the mobile application has launched.
- Keep brand name, external URLs and navigation in `apps/website/src/config/site.ts`.
- This is a public repository: never commit secrets, credentials, real LAN addresses or `.env` files.
- The viewer (`apps/viewer`) must stay LAN-only: no cloud services, no STUN/TURN, nothing stored or logged server-side.
- Preserve the no-tracking, no-unnecessary-cookie baseline.
- Keep the root layout a Server Component; use client components only for real interaction.
- Public API routes must fail closed when their provider is unconfigured, validate input and avoid logging personal or secret data.
- Use semantic HTML, visible focus styles and `prefers-reduced-motion`.
- Run formatting, linting, type checking and a production build before committing.
- Do not include real device credentials, private network details or identifiable footage in fixtures or documentation.
