# Abhishek Jha — Portfolio

Personal portfolio site. Vite + React + Tailwind, with a WebGL particle hero
(three.js / react-three-fiber) and scroll animations via Framer Motion.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Dev server runs at http://localhost:5173.

```bash
npm run build
```

Output goes to `dist/` — a plain static folder. `npm run preview` serves the
built output locally.

## Deploying

Any static host works. No backend, no environment variables.

- **Vercel / Netlify** — import the repo; build command `npm run build`,
  publish directory `dist`.
- **GitHub Pages** — deploy `dist/`. If the site lives at
  `username.github.io/repo-name` rather than a root domain, set
  `base: '/repo-name/'` in `vite.config.js` first.

## Editing the content

Everything on the page — the bio, experience, projects, skills, links, stats —
comes from a single file:

```
src/data/content.js
```

Change the text there and the site updates. You should not need to touch the
components for ordinary content edits.

The résumé PDF served by the download buttons is `public/Abhishek_Jha_AI_Engineer_Resume.pdf`.
Replace that file to publish a new version (keep the filename, or update
`profile.resume` in `content.js` to match).

The hackathon certificate is `public/talent-hack-certificate.jpeg`, described by
the `credential` object in `content.js`. Setting `award` on a project in that
same file adds the magenta hackathon pill to its card.

### A note on animations

Overlays that cover the screen — the mobile nav sheet and the certificate
viewer — are intentionally **not** wrapped in Framer Motion's
`AnimatePresence`. Its exit animation did not reliably run to completion here,
which left the overlay mounted at `opacity: 0` with `pointer-events: auto`,
silently swallowing every click on the page after it was "closed". They now
animate on open and unmount immediately on close. Re-introducing an exit
animation on these means re-introducing that bug, so please don't.

## Structure

```
src/
  App.jsx                  section order
  index.css                design tokens, glass/chip/button styles
  data/content.js          all site copy and links
  hooks/useDeviceTier.js   decides how much 3D/motion the device gets
  components/
    Navbar.jsx             sticky nav, scroll progress, mobile sheet
    Hero.jsx               headline, stats, 3D backdrop
    ParticleField.jsx      the WebGL point cloud
    Marquee.jsx            scrolling tech strip
    About.jsx              bio + focus areas
    Experience.jsx         timeline with a scroll-linked rail
    Projects.jsx           RuleFlow-AI, TelcoPilot
    Skills.jsx             skill grid + education + interests
    Contact.jsx            mailto, copy-to-clipboard, socials
    Footer.jsx
    ui.jsx                 Reveal / TiltCard / Magnetic / SectionHeading
```

## Performance and accessibility notes

The 3D hero adapts rather than shipping one heavy version to everyone
(`src/hooks/useDeviceTier.js`):

| Condition | Behaviour |
| --- | --- |
| `prefers-reduced-motion`, or no WebGL | Canvas never loads; a static CSS glow renders instead |
| Small screen or ≤4 CPU cores | 1,200 particles, capped DPR, no pointer tracking |
| Everything else | 3,200 particles, pointer parallax |

three.js is behind a lazy `import()` and a separate rollup chunk, so it is not
part of the initial bundle and never downloads at all on the reduced-motion
path. All animations respect `prefers-reduced-motion` via a global CSS
override.

Colours are theme-fixed (dark) by design. Nav links drive an
`IntersectionObserver` for the active state, the mobile sheet locks body scroll
and exposes `aria-expanded`, and decorative layers are marked `aria-hidden`.
