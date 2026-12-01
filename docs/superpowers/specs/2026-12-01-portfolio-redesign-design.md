# Portfolio redesign — design

## Intent
Update utsabgautam.com.np so it matches the current CV (Full Stack Developer,
MERN / Next.js) and reads as a computer engineer's portfolio. Visitors can view
and download the CV.

## Goals
- Content from the CV: summary, skills, freelance experience (Trikaya
  e-commerce, POS, ERP), Evolve Pvt. Ltd. work experience, projects, education,
  certifications.
- New **Experience** section (in nav).
- **CV feature**: "View CV" opens the PDF in an in-page modal (embedded viewer,
  with "open in new tab" fallback for mobile browsers that can't embed PDFs);
  "Download CV" saves the PDF. Buttons in hero, navbar and contact.
- Keep the `utsab` branch look: dark slate, emerald/cyan, monospace, terminal /
  code-editor framing, matrix rain.

## Non-goals
- No new sections beyond Experience and the CV viewer; no blog, no CMS.
- Nest Nepal role is not added (not on the CV) unless the owner asks.

## Constraints
- Hosted on GitHub Pages with custom domain (CNAME) — must stay a static site.
- `src/index.css` is a pre-compiled Tailwind export; new classes would not
  exist. Tailwind must run at build time.

## Approaches
- **A. Build on `utsab` branch React/Vite code — chosen.** Reuses its
  components and style; needs a build step and a deploy workflow.
- B. Port the look into `main`'s plain HTML — no build step, but rewrites
  everything the branch already has by hand. Rejected.

## How (decided)
- Work on a branch off `origin/utsab`.
- Add `@tailwindcss/vite`; use `src/styles/globals.css` (`@import "tailwindcss"`)
  as the stylesheet, drop the pre-compiled `src/index.css`.
- CV at `public/Utsab-Gautam-CV.pdf`.
- Projects: CV projects first (Blog, Chat, Farmers Work, Nepali Hand Sign), then
  the rest of the existing list.
- Deploy: GitHub Actions workflow builds `dist/` and publishes to GitHub Pages;
  `CNAME` copied into the build. Stop committing `dist/`. Owner sets
  Settings → Pages → Source = "GitHub Actions".

## Left to the builder
Exact copy, animation details, icon choices, layout of the Experience section.
