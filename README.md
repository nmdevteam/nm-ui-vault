# NM UI Vault

**Free, open-source (MIT) React UI component, animation, page template, and AI prompt library** — with live interactive previews, exact single-file copy-paste source code, and tailored AI build prompts.

- **Live Preview (GitHub Pages):** https://nmdevteam.github.io/nm-ui-vault/
- **Repository:** https://github.com/nmdevteam/nm-ui-vault
- **License:** Pure [MIT License](./LICENSE) — free to use, copy, modify, share, and redistribute

## Features

- **180 Pure MIT-Licensed React Components & Blocks** — 22 live-animated original components + 61 official `shadcn/ui` TSX primitives + 97 official `shadcn/ui` blocks (dashboards, sidebars, auth pages, charts)
- **Live Interactive Preview** for every item in a responsive showcase
- **Exact Source Code Copy** — powered directly by Vite `?raw` imports so copied code always matches the live preview
- **One-Click AI Build Prompts** — paste into your AI coding assistant to regenerate or customize any component
- **Workbench Inspector** — toggle Preview / Code / AI Prompt / Usage tabs, Dark / Light canvas background, Desktop / Mobile viewport frame, replay animations, or download any `.jsx` file
- **Keyboard Friendly & Accessible** — `Ctrl+K` / `Cmd+K` search, Escape to close modal, skip link, semantic HTML, `prefers-reduced-motion` support
- **SEO / AEO / GEO Ready** — meta tags, Open Graph, Twitter Card, JSON-LD `CollectionPage` + `SoftwareSourceCode`, `robots.txt`, `sitemap.xml`, and `llms.txt`

## Folder Structure

```text
src/
├── components/
│   ├── InspectorModal.jsx
│   ├── Navbar.jsx
│   └── SpecimenCard.jsx
├── data/
│   └── catalog.js            # Component metadata, ?raw code links, AI prompts
├── library/                  # Copy any single .jsx file into your project
│   ├── text-animations/      # SplitRevealText, ScrambleCipherText, GradientWaveText, TypewriterLoopText
│   ├── backgrounds/          # AuroraMeshBg, ConstellationCanvasBg, PerspectiveGridBg, OrbitalRingsBg
│   ├── cards-effects/        # TiltPrismCard, SpotlightBentoCard, FlipGlassCard, MetricPulseCard
│   ├── buttons-ui/           # MagneticActionButton, ShimmerPillButton, KineticToggleSwitch, CommandBadgeGroup
│   ├── navigation-layout/    # FloatingDockNav, GlassTabBar, ScrollProgressRail
│   ├── page-templates/       # SaasHeroSection, PricingTierMatrix, LaunchWaitlistPage
│   ├── shadcn-ui/            # 61 official MIT shadcn/ui TSX files + LICENSE.md
│   ├── shadcn-blocks/        # 97 official MIT blocks (dashboards, sidebars, auth, charts)
│   └── index.js              # Barrel export
├── styles/
│   └── theme.css
├── App.jsx
└── main.jsx
```

## Quick Start

```bash
git clone https://github.com/nmdevteam/nm-ui-vault.git
cd nm-ui-vault
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Use a Single Component

Copy any `.jsx` file from `src/library/<category>/` into your React, Vite, or Next.js project — each file includes its own scoped `<style>` rules and requires no extra config:

```jsx
import SplitRevealText from './library/text-animations/SplitRevealText.jsx';

export default function App() {
  return <SplitRevealText text="Build interfaces that move" accentWord="move" />;
}
```

## Deployment (GitHub Pages)

This repository includes `.github/workflows/deploy.yml` for automated GitHub Pages deployment on every push to `main`.

1. Open **Settings → Pages** in your GitHub repository.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` — your live site publishes to `https://nmdevteam.github.io/nm-ui-vault/`.

## License & Originality Note

All components in **NM UI Vault** are written fresh from scratch by **nmdevteam** and published under the pure **MIT License**.

If you are looking for additional animated React components, check out [React Bits (reactbits.dev)](https://reactbits.dev/) directly. *(React Bits uses MIT + Commons Clause; no source code from React Bits is copied or redistributed in this repository.)*
