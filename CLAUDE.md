# Kebaberie — Mideast Kitchen Website

## Project Overview
Frontend-only website for **Kebaberie**, an authentic Middle Eastern Kitchen in Yorkville Village, Toronto.
Content is managed via **Sanity CMS** — no backend server required.

Location: Yorkville Village Food Court, 55 Avenue Road, Toronto, Ontario M5R 3L2
Phone: 647-786-7739
Catering contact: Mustafa — gmkibria76@gmail.com

---

## Tech Stack
- **React (JSX) + Vite 8** — component-based frontend
- **Tailwind CSS v3** — utility-first styling (PostCSS config)
- **Framer Motion** — scroll animations, entrance effects, hover interactions
- **React Three Fiber + @react-three/drei** — 3D floating ember/spice particles in Hero
- **GSAP + ScrollTrigger** — scroll-triggered section animations
- **@sanity/client** — headless CMS data fetching

---

## Color Theme
| Role | Hex |
|---|---|
| Background | `#0A0A0A` (near black) |
| Primary red | `#C8102E` |
| Glow red | `#FF2244` |
| Surface (cards) | `#1A1A1A` |
| Text primary | `#FFFFFF` |
| Text muted | `#A0A0A0` |

Tailwind custom tokens: `brand-red`, `brand-glow`, `brand-black`, `brand-surface`, `brand-muted`

---

## Style Direction
**Bold & Street** — high contrast red/black/white, oversized typography (Impact/Arial Black for headings), energetic modern street food vibe. Inspired by premium Middle Eastern street food brands.

---

## Sanity CMS
- Project ID: set in `.env` as `VITE_SANITY_PROJECT_ID`
- Dataset: `production`
- Studio URL: `kebaberie.sanity.studio`
- Client: `src/lib/sanityClient.js`

Schemas: `menuItem`, `familyPack`, `siteSettings`, `catering`

---

## Environment Variables
```
VITE_SANITY_PROJECT_ID=
VITE_SANITY_DATASET=production
```

---

## Running Locally
```bash
npm install
npm run dev
```

---

## Folder Structure
```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx            ← React Three Fiber 3D particles
│   ├── About.jsx
│   ├── Menu.jsx            ← Tabbed: Takeout / Family Packs / Catering
│   ├── MenuCard.jsx
│   ├── FamilyPacks.jsx
│   ├── Catering.jsx
│   ├── OrderBanner.jsx
│   └── Contact.jsx
├── data/
│   └── menuData.js         ← Static fallback / source of truth for menu items
├── lib/
│   └── sanityClient.js
├── App.jsx
└── index.css
```

---

## Menu Data
All menu content lives in `src/data/menuData.js`. Never hardcode prices or items inline in components — always import from there (or fetch from Sanity once configured).

### Categories
- Kebab Sandwiches — $10.99
- Kebab Plates — $14.49
- Shawarma Sandwiches — $10.99
- Shawarma Plates — $14.49
- Falafel Sandwich — $9.49
- Falafel Plate — $14.49
- Salads — $10.99
- Family Packs — $49 +tax

---

## Important Rules
- All animations must be **scroll-triggered** (not auto-play on load, except Hero particles)
- 3D canvas in Hero must have a **WebGL fallback div** for unsupported browsers
- Use **Tailwind classes only** — no inline styles
- **Mobile-first** responsive design
- Keep components focused — one concern per component
- `menuData.js` is the source of truth until Sanity is configured
