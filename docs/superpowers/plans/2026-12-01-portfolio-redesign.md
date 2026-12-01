# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** CV-accurate, terminal-styled React portfolio with a View/Download CV feature, deployed from `main` to GitHub Pages.

**Architecture:** Vite + React SPA from the `utsab` branch. Content lives in one data file consumed by section components. Tailwind v4 runs at build time via `@tailwindcss/vite`. A GitHub Actions workflow builds and deploys `dist/`.

**Tech Stack:** Vite 6, React 18, TypeScript, Tailwind v4, motion, lucide-react, sonner, @emailjs/browser.

**Spec:** `docs/superpowers/specs/2026-12-01-portfolio-redesign-design.md`

## Global Constraints
- Verification is `npm run build` (+ `npx tsc --noEmit` if a tsconfig exists) and a manual look in `npm run dev`. Owner preference: no test files.
- Style: slate-950 background, emerald-400/cyan-400 accents, `font-mono` labels, terminal/editor framing.
- Contact details exactly as CV: +977 9864410250, utsabgautam47@gmail.com, linkedin.com/in/utsab-gautam, github.com/Abi2947, utsabgautam.com.np, Kathmandu, Nepal.
- Custom domain `www.utsabgautam.com.np` must survive deploy (CNAME in build output).

## Review Focus
- Phone/iOS browsers that can't render an embedded PDF → modal still offers "Open in new tab" and "Download".
- CV modal closes on Esc, backdrop click and the close button; page doesn't scroll behind it.
- Mobile nav (hamburger) includes Experience and CV links and closes after a tap.
- Deep reload on `www.utsabgautam.com.np` serves the site (CNAME + assets with relative/absolute base `/`).
- Broken image paths after moving to Vite (`images/*` must be in `public/`).

---

### Task 1: Build pipeline (Tailwind at build time, assets in public/)

**Files:**
- Modify: `package.json` (add devDeps `@tailwindcss/vite`, `typescript`), `vite.config.ts` (add `tailwindcss()` plugin), `src/main.tsx` (import `./styles/globals.css`), `index.html` (drop `index_style.css` link; icon `/logo.ico`; meta description)
- Delete: `src/index.css` (pre-compiled), `index_style.css`, `script/`, `dist/`
- Move: `images/` → `public/images/`, `CNAME` → `public/CNAME`, `images/logo.ico` → `public/logo.ico`
- Create: `public/Utsab-Gautam-CV.pdf` (copy of `C:\Users\Utsab\Documents\me\Utsav-Gautam-cv_developer.pdf`)
- Modify: `.gitignore` (add `dist`)

- [ ] `npm install` then `npm run build` → succeeds; `dist/CNAME`, `dist/Utsab-Gautam-CV.pdf`, `dist/images/*` exist.
- [ ] `npm run dev` → current site renders styled (proves Tailwind generates classes).
- [ ] Commit `build: run tailwind at build time, move static assets to public`.

### Task 2: Content data + CV feature

**Files:**
- Create: `src/data/profile.ts` — exports `profile` (name, role "Full Stack Developer", summary, contacts), `skills: { group: string; items: string[] }[]`, `experience: { role: string; org: string; period: string; points: string[]; stack?: string[] }[]`, `projects` (existing shape + CV ones first), `education`, `certifications`. Values verbatim from CV.
- Create: `src/components/CvModal.tsx` — `CvModal({ open, onClose }: { open: boolean; onClose: () => void })`: `<iframe src="/Utsab-Gautam-CV.pdf">` in a terminal-framed dialog, buttons "Open in new tab" (`target=_blank`) and "Download" (`<a download="Utsab-Gautam-CV.pdf">`), Esc/backdrop close, body scroll lock.
- Create: `src/components/CvButtons.tsx` — `CvButtons({ onView }: { onView: () => void })`: "View CV" + "Download CV".

- [ ] Build passes. Commit `feat: profile data from CV and CV view/download modal`.

### Task 3: Sections wired to data

**Files:**
- Modify: `src/App.tsx` (CV modal state, `experience` in scroll-spy list, render `<Experience />` after About), `Navbar.tsx` (Experience link + "CV" button desktop & mobile), `Hero.tsx` (role/summary/skills in editor from `profile`; CvButtons), `About.tsx` (summary + skills groups), `Education.tsx` (education + certifications), `Projects.tsx` (from `projects`), `Contact.tsx` (contacts from `profile`, CvButtons), `Footer.tsx` (role text)
- Create: `src/components/Experience.tsx` — timeline of `experience` in the terminal style (`git log`-like header).

- [ ] Build passes; `npm run dev` check: every nav link scrolls, View CV opens modal, Download saves the PDF, mobile width 375px has no horizontal scroll.
- [ ] Commit `feat: redesign sections with CV content and experience timeline`.

### Task 4: Deploy

**Files:**
- Create: `.github/workflows/deploy.yml` — on push to `main` + manual: checkout, setup-node 20, `npm ci` (commit `package-lock.json`; remove it from `.gitignore`), `npm run build`, `actions/upload-pages-artifact` (`dist`), `actions/deploy-pages`. Permissions `pages: write`, `id-token: write`.

- [ ] Commit `ci: build and deploy to GitHub Pages`.
- [ ] Merge branch into `main`, push `origin main`.
- [ ] Tell owner: Settings → Pages → Source = GitHub Actions.
