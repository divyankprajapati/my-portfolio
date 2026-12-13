# Divyank Prajapati — Portfolio

A modern, dark-themed personal portfolio website built with **React + TypeScript + Vite**.

---

## Tech Stack

- React 19
- TypeScript
- Vite 8
- CSS (component-scoped)

---

## Project Structure

```
my-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── profile.jpg          # Hero profile photo
│   ├── components/
│   │   ├── Hero.tsx             # Hero section component
│   │   └── Hero.css             # Hero section styles
│   ├── App.tsx                  # Root app component
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global reset styles
├── tsconfig.json                # TypeScript config
├── vite.config.ts               # Vite config
└── index.html
```

---

## Getting Started

```bash
npm install
npm run dev
```

---

## Updates

### v1.1.0
- Migrated project from JavaScript (`.jsx`) to **TypeScript** (`.tsx`)
- Added `tsconfig.json` and updated `vite.config.ts`
- Created `src/components/` folder structure
- Added **Hero section** (`Hero.tsx` + `Hero.css`) with:
  - Fixed navbar with logo, nav links, and Resume download button
  - Full-screen dark background with radial glow effect
  - Centered profile photo with gradient fade
  - Overlaid large italic name typography (Playfair Display)
  - Frontend Developer role label (top left)
  - "Let's build something great together." tagline (top right)
  - Contact info block with gold star accent (bottom left)
  - Subtitle description and CTA buttons (Explore My Work + Contact Me)
  - Animated scroll indicator
  - Skills bar and copyright footer
- Updated `index.html` title and entry point reference
- Updated global `index.css` with CSS reset

### v1.0.0
- Initial Vite + React project setup
