# Contributing

Element View welcomes focused, evidence-led contributions. The application is still a proposal, so documentation, protocol research, accessibility feedback and hardware information can be as valuable as code.

## Before opening a change

1. Search existing issues and discussions.
2. Open an issue for a large product, architecture or protocol change.
3. Never publish camera passwords, tokens, serial numbers, public IP addresses or identifiable footage.
4. For security vulnerabilities, follow `SECURITY.md` instead of creating a public issue.

## Development

Use Node.js 22 and the pnpm version declared in `package.json`.

```bash
pnpm install
pnpm dev
pnpm format:check
pnpm lint
pnpm typecheck
pnpm build
```

Keep pull requests narrow. Add accessible names to controls, preserve reduced-motion behaviour and check desktop and mobile layouts. Hardware support claims must name the model, firmware and evidence behind the status.

By contributing, you agree that your contribution can be distributed under the repository licence.
