# António Mendes — personal site

CV site at [antoniomendes.dev](https://antoniomendes.dev): Next.js (App Router), TypeScript and Tailwind CSS, exported as static HTML.

## Run locally

Needs Node 20.9+ (CI uses 22).

```bash
npm install
npm run dev     # http://127.0.0.1:43122
npm run lint
npm run build   # static export to out/
```

## Edit content

All copy (intro, experience, projects, publications, talks, education, skills, links) lives in [`content/profile.ts`](content/profile.ts). `/blog` is an empty scaffold and isn't linked from the nav.

## Deploy

Every push to `main` builds and publishes to GitHub Pages through [`pages.yml`](.github/workflows/pages.yml). The custom domain is set in [`public/CNAME`](public/CNAME) and in the repo's **Settings → Pages**, where the source must be **GitHub Actions**.
