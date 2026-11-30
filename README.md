# rourke smith: portfolio

Astro static site.

- `/`: patch-notes homepage (playful). Content: `src/data/patches.ts`.
- `/resume`: recruiter page (serious). Content: `src/data/resume.json`.
- `/rourke-smith-software-engineer.pdf`: one-page resume, generated from the same `resume.json`.

## Commands

| Command            | What it does                                           |
| ------------------ | ------------------------------------------------------ |
| `pnpm dev`         | Dev server at http://localhost:4321                    |
| `pnpm build`       | Static build to `dist/`                                |
| `pnpm preview`     | Serve `dist/` locally                                  |
| `pnpm resume`      | Rebuild the resume PDFs from `resume.json` (see below) |
| `pnpm astro check` | Type-check                                             |

Node is pinned in `.nvmrc` (Astro 7 needs Node ≥ 22.23).

## Editing content

- **Resume:** edit `src/data/resume.json`, then run `pnpm resume`. The script fails if the PDF
  spills past one page; trim words rather than shrinking type. `**bold**` is the only markup.
  PDF conversion uses LibreOffice (the Windows install via WSL interop, or `soffice` on PATH).
  It builds two versions:
  - `public/rourke-smith-software-engineer.pdf`: no phone number. The site's download; commit it.
  - `out/Rourke_Smith_Resume.pdf` + `.docx`: with the phone number, for applications. Gitignored.
    The number comes from `RESUME_PHONE` in `.env` (copy `.env.example`); it is never stored in the repo.
- **Patches:** edit `src/data/patches.ts`. Facts must match the resume; jokes are fine, invented facts are not.
- **Photos:** put them in `src/assets/photos/` as `YYYY-topic.jpg`, stripped of EXIF and resized to
  1600px or smaller, then reference the filename from a patch's `pics`. Astro generates WebP sizes at build.
  Missing files fail the build.

Public wording rule: IPA metrics stay softened ("dozens of enterprise clients, including Fortune 500 companies",
"hundreds of billions of dollars"). Exact numbers never go on the site.

## Deploy (Railway)

Railway (Railpack) detects the static Astro build and serves `dist/`; every push to `main` deploys.

- Variables: `NODE_VERSION=22`, and optionally `GITHUB_TOKEN` (fine-grained, public read-only) for the
  Year stats graph. Without the token the graph is left out and the build still succeeds.
- Analytics: set `PUBLIC_POSTHOG_KEY` (and `PUBLIC_POSTHOG_HOST` for the EU cloud) to turn on cookieless
  PostHog. Unset means no tracking. Visit `?notrack` once per browser to exclude yourself; tag application
  links with `?utm_source=<company>`.
- Leave Root Directory empty.
- The public URL is set as `site` in `astro.config.mjs` (canonical and `og:url` tags).

## License

The code is MIT licensed (see `LICENSE`). The cat art is © [@mallipuv](https://www.instagram.com/mallipuv/)
and the photos are mine; neither is covered by the license, so please don't reuse them.
