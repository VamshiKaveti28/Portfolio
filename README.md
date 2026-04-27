# Vamshi Kaveti — Portfolio

A handcrafted developer portfolio for **Vamshi Kaveti**, Senior Backend Engineer. Built with React + Vite + Tailwind, designed to reflect what a real backend engineer's portfolio should feel like — terminal-inspired, monospace-heavy, and free of the generic gradient-everywhere AI aesthetic.

![tech](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white&labelColor=20232a) ![tech](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white&labelColor=20232a) ![tech](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss&logoColor=white&labelColor=20232a)

---

## Stack

- **React 18** — functional components, hooks, no extra UI libs (icons are inline SVG)
- **Vite 5** — dev server, build tooling
- **Tailwind CSS 3** — custom theme: warm charcoal palette + amber accent
- **Bricolage Grotesque** + **Geist** + **JetBrains Mono** — via Google Fonts

No state-management library, no routing — single-page portfolio, all components are local.

---

## Quick start

You'll need **Node.js 18+** and **npm** (or pnpm / yarn).

```bash
# 1. install deps
npm install

# 2. run dev server (auto-opens http://localhost:5173)
npm run dev

# 3. build for production
npm run build

# 4. preview the production build locally (http://localhost:4173)
npm run preview
```

The production build outputs to `dist/`. It's a static bundle — host it anywhere.

---

## Project structure

```
.
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Nav.jsx          # fixed top nav with status pill
│   │   ├── Hero.jsx         # hero + terminal-style "system status" panel
│   │   ├── About.jsx        # bio + config-style facts sidebar
│   │   ├── Experience.jsx   # timeline of jobs (git-log inspired)
│   │   ├── Projects.jsx     # project cards with metric tiles
│   │   ├── Skills.jsx       # tech stack grouped by category
│   │   ├── Contact.jsx      # email, phone, socials with copy buttons
│   │   ├── Footer.jsx
│   │   └── SectionHeader.jsx
│   ├── data/
│   │   └── resumeData.js    # ALL content lives here — edit this to update
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css            # Tailwind layers + custom utilities
├── index.html               # font preconnect, meta tags, OG image
├── tailwind.config.js       # custom theme: ink/amber/sage colors, fonts, animations
├── postcss.config.js
├── vite.config.js
└── package.json
```

---

## Editing the content

**Almost everything you'd want to edit lives in one file: [`src/data/resumeData.js`](src/data/resumeData.js).**

That file exports:

- `profile` — name, role, tagline, email, phone, social links, summary
- `stats` — the four big numbers under the hero
- `skills` — grouped skill categories
- `experience` — array of jobs (each with bullets, stack, current flag)
- `projects` — your projects with metrics

To change your email, phone, or any other content, edit that file. The components automatically pick up the changes.

### Common edits

**Add a new job:** prepend an object to `experience` in `resumeData.js`. Set `current: true` if it's your current role (this gives it the pulsing amber dot in the timeline).

**Change the accent color:** edit the `amber` palette in `tailwind.config.js`.

**Change the hero stats:** edit the `stats` array in `resumeData.js`.

**Add a project:** push an object to `projects` with `name`, `blurb`, `description`, `stack`, `metrics` (3 max), and `link`.

---

## Deployment

This is a **static site** — `npm run build` produces a `dist/` folder you can drop on any static host. Recommended options:

### Vercel (easiest)

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel auto-detects Vite. Hit **Deploy**. Done in ~30 seconds.

You can also use the CLI:
```bash
npm install -g vercel
vercel
```

### Netlify

1. Push to GitHub.
2. [app.netlify.com](https://app.netlify.com) → "Add new site" → "Import from Git".
3. Build command: `npm run build`. Publish directory: `dist`.

Or via CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### GitHub Pages

```bash
npm run build
# Then publish dist/ to a gh-pages branch (e.g. with the `gh-pages` package)
```

If deploying to a non-root path (e.g. `username.github.io/portfolio/`), add a `base` to `vite.config.js`:
```js
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
})
```

### Cloudflare Pages, Render, S3 + CloudFront, etc.

Same pattern — point the host at the `dist/` folder after `npm run build`.

---

## Customization checklist before going live

- [ ] Update social links in `resumeData.js` → `profile.links` (real GitHub, LinkedIn URLs)
- [ ] Add a real resume PDF: drop it in `public/resume.pdf` and set `profile.links.resume = '/resume.pdf'`
- [ ] Optional: update the OG meta tags in `index.html` and create an `og-image.png` for link previews
- [ ] Optional: register a domain and point it at your deployment

---

## Design notes

A few intentional choices worth mentioning:

- **Single accent color (warm amber `#e8b86b`)** — used sparingly. Most of the page is monochrome; the amber draws the eye to important things.
- **Bricolage Grotesque for display, JetBrains Mono for technical detail.** The mono font does a lot of work — it signals "developer" without resorting to terminal/Matrix clichés.
- **Numbered sections (01, 02, ...)** — borrowed from API documentation; gives the portfolio structure and feels deliberate.
- **The "system status" panel in the hero** — a custom widget meant to look like a CLI tool's output. Replaces the standard "hero photo" (and is far more on-brand for a backend engineer).
- **Pulse indicator on current job** — subtle but a nice touch. The amber dot pulses to mark "currently here".
- **Copy-to-clipboard on email/phone** — small UX win that real users appreciate.

---

## Built by

[Vamshi Kaveti](mailto:Vamshikaveti1999@gmail.com) · +1 (216) 527-3054
