<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## This project

- **Static export** (`output: "export"`) on GitHub Pages: no API routes, server actions, middleware or image optimisation. `next start` doesn't work with it; check the built site by serving `out/`.
- **A push to `main` goes live.** There is no staging and no test suite, so run `npm run lint` and `npm run build` first.
- Copy goes in `content/profile.ts`, not in components. Home page sections are in `src/components/sections/`, ordered in `src/app/page.tsx`.
- This repo is public.
