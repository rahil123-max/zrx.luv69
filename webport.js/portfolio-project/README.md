# Arielle Renaud — Portfolio

A high-end dark portfolio website with a minimalist luxury aesthetic.

## Tech Stack
- **React 18** + **Vite**
- **Tailwind CSS**
- **Three.js** (chrome knot sculpture)

## Project Structure

```
portfolio-project/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx           # Main layout & sections
    ├── index.css         # Global styles + Tailwind
    └── components/
        ├── MagneticCursor.jsx   # Custom cursor with magnetic pull
        ├── KnotScene.jsx        # Three.js chrome knot
        ├── Reveal.jsx           # Scroll-triggered fade-in
        └── GhostBtn.jsx         # Ghost button with glow
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

Open http://localhost:5173 to view it.

## Features
- Chrome 3D torus knot (Three.js) with parallax + mouse drift
- Magnetic cursor with custom ring follower
- Scroll-triggered reveal animations
- Ghost buttons with glow on hover
- Grain texture overlay for atmosphere
- Oversized background typography
- Cormorant Garamond italic serif headings
- Full responsive layout
