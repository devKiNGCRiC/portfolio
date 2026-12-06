# Raj Roy (KiNG) · Portfolio

Building apps between trips: a road trip through India with a 3D clay guide. React + Vite + three.js (React Three Fiber), no UI kit.

**Live: [rajroy.pages.dev](https://rajroy.pages.dev)**

![The hero: a 3D clay map of India with KiNG and his auto-rickshaw](docs/screenshots/hero-sunrise.jpg)

## Screenshots

The theme follows the visitor's time of day (sunrise, sunset, night), and every section is a travel object.

| | |
| --- | --- |
| ![Night theme](docs/screenshots/hero-night.jpg) | ![About: a boarding pass](docs/screenshots/about.jpg) |
| **Night theme** | **About**: a boarding pass, and the guide in the corner |
| ![Projects](docs/screenshots/projects.jpg) | ![Skills: suitcases](docs/screenshots/skills.jpg) |
| **Projects**: honest status, a story for each | **Skills**: checked in, carry-on, wishlist |
| ![Journey: passport stamps](docs/screenshots/journey.jpg) | ![GitHub departures board](docs/screenshots/github.jpg) |
| **Journey**: passport stamps | **GitHub**: a live departures board |
| ![Trips](docs/screenshots/trips.jpg) | ![Contact: a postcard](docs/screenshots/contact.jpg) |
| **Trips**: prayer flags and the Valley of Flowers trail | **Contact**: a postcard |

<p>
  <img src="docs/screenshots/terminal.jpg" alt="The secret terminal" width="58%" />
  <img src="docs/screenshots/mobile-hero.jpg" alt="Mobile, sunrise theme" width="19%" />
  <img src="docs/screenshots/mobile-night.jpg" alt="Mobile, night theme" width="19%" />
</p>

Press <kbd>/</kbd> anywhere for the secret terminal. On phones, the map moves above the intro and the road dock becomes a thumb bar.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run lint
```

## Editing content

All the text, projects, skills, timeline, trips, photos, the guide's speech bubbles, map pins and links live in `src/content/*.json`. `src/data/*.js` reads them and fills in defaults, so changing what the site says rarely means touching a component.

| Content | File |
| --- | --- |
| Profile, links, resume, hero, ticker, about, headings, contact, open-source checklist | `src/content/site.json` |
| Projects (main projects + workbench) | `src/content/projects.json` |
| Skills (suitcases) | `src/content/skills.json` |
| Journey (passport stamps + education) | `src/content/journey.json` |
| Trips & photos (postcard trail, trip → product, photo wall) | `src/content/travel.json` |
| Guide & map (KiNG's stops, poses, speech; India map pins) | `src/content/guide.json`, `src/content/map.json` |

Photos live in `public/photos/` and the resume in `public/files/`. In text fields, `**bold**` makes bold text and `==text==` adds the yellow highlight. Empty link rows show "coming soon". Export new photos at about 1200px wide, WebP or JPG, under about 200 KB each.

## Deployment

Hosted on **Cloudflare Pages** (build command `npm run build`, output folder `dist`). Every push to `main` deploys in about a minute.

## Security

It's a static site: no server, database, logins or payments, so most web attacks have nothing to hit.

- **Security headers** (`public/_headers`, applied by Cloudflare): a strict Content-Security-Policy (scripts only from this site and Cloudflare Web Analytics, no inline scripts, GitHub API as the only outside connection), HSTS, `X-Frame-Options: DENY`, `nosniff`, a Referrer-Policy, a Permissions-Policy and a Cross-Origin-Opener-Policy.
- **Content links** (`src/data/safeUrl.js`): every link and image path from `src/content/*.json` may only be `https:`, `http:`, `mailto:`, `tel:` or a relative path. A `javascript:` or `data:` link is dropped.
- **No inline scripts:** the theme picker that runs before first paint lives in `public/theme-init.js`.
- **No secrets** in the code or its git history. The GitHub section uses the public API without a key.

When you add an outside script, font or API, add its origin to the CSP in `public/_headers`, or the browser will block it. The console names the blocked URL. Run `npm audit` now and then.

The screenshots in `docs/screenshots/` were taken from the live site.

## How the pieces work

- **3D cast** (`src/three/`, built from three.js primitives, no model files):
  - `HeroScene.jsx`: clay map of India (simplified outline, not to scale) with pins that jump to sections, the Arunachal → Chennai flight arc, the Valley of Flowers trek, and clay-KiNG waving beside the auto-rickshaw.
  - `Avatar.jsx`: clay-KiNG. Poses: idle, wave, type, camera, suitcase, passport, cheer, drive.
  - `Rickshaw.jsx`: the auto-rickshaw. `CompanionScene.jsx`: the corner guide's little road.
  - three.js is a lazy chunk shared by both scenes, so the page is usable before it arrives. Scenes pause when off-screen; if WebGL isn't available the map pins show as plain buttons.
- **The guide** (`src/components/Companion.jsx`): appears after the hero, changes pose and speech per section, and "Next stop" drives you to the next one. Click KiNG or the rickshaw for a honk. Edit the lines and poses in `src/content/guide.json`.
- **Road dock** (`src/components/Nav.jsx`): the bottom nav is a road; a rickshaw drives to the current stop.
- **Map pins**: `src/data/map.js`. Labels are real DOM buttons positioned by the 3D scene, so they stay keyboard-accessible.
- Each section is a travel object: boarding pass (About), bento cards with a passport-stamp award (Projects), suitcases (Skills), passport stamps + visas (Journey), an airport departures board (GitHub, live), a scroll-pinned postcard trail + draggable polaroid wall (Trips), and a postcard (Contact).
- `src/hooks/useGithub.js`: public GitHub API (profile + recent non-fork repos), cached in `sessionStorage` for 30 minutes.
- `src/components/Terminal.jsx`: press <kbd>/</kbd> anywhere, or use the terminal button in the top bar.
- **Colours** (`src/styles/tokens.css`): India (saffron, white, green), travel (sky, coral, yellow), tech (navy + neon cyan); chunky outlines + hard shadows.
