# Clearline Website Template

Reusable Astro + React + Tailwind component library used by the **Clearline auto-build agent** to generate one-page websites from Figma designs.

## Stack

- **[Astro 4](https://astro.build)** — static-site output, zero JS by default
- **React 18** — component syntax (hydrated only where needed)
- **Tailwind CSS** — utility-first styling via themed CSS variables
- **TypeScript** — typed component props (Claude reads these as the contract)

## Getting started

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # → dist/ (static HTML ready to deploy)
```

## Structure

```
src/
├── components/
│   ├── headers/           3 variants
│   ├── heroes/            3 variants
│   ├── features/          2 variants
│   ├── contact/           2 variants
│   ├── footers/           2 variants
│   └── shared/            Button + future shared primitives
├── themes/                CSS-variable presets (3 themes)
│   ├── modern-minimal.css
│   ├── elegant-serif.css
│   └── bold-startup.css
├── layouts/
│   └── BaseLayout.astro   SEO meta + theme loader + fonts
└── pages/
    └── index.astro        Claude generates / rewrites this per project
```

## How Claude uses this

1. Reads `COMPONENTS.md` — full component+props contract
2. Reads Figma design (via MCP / REST API)
3. Decides: which variant per section + which theme
4. Rewrites `src/pages/index.astro` with real content + chosen components
5. Runs `npm run build`
6. Deploys `dist/` to Cloudflare Pages

See the parent `clearline-build-agent/` service for the orchestration (Phase 2).

## Adding new components

1. Create `src/components/<section>/<VariantName>.tsx`
2. Export typed props interface
3. Use theme variables (`bg-brand-accent`, `text-brand-primary`, etc.) — no hardcoded colors
4. Add entry to `COMPONENTS.md` with prop signature + "when to use"
5. Commit — Claude will see it on next build

## Theme customization per project

Each project may override the accent color based on the brand. Claude does this in the page's `<style is:global>` block:

```astro
<style is:global>
  [data-theme="modern-minimal"] {
    --color-accent: #EC4899; /* project's brand color */
  }
</style>
```

## Why this approach

- **10× cheaper than from-scratch generation** (~8k tokens/site vs ~80k)
- **Consistent design quality** — components are hand-crafted once
- **Fast builds** — pure static output deploys in seconds
- **Hosting free** on Cloudflare Pages / Vercel / Netlify
- **No PHP/DB per site** unlike Drupal/WordPress

## Status

- [x] Phase 1: Template library (this repo) — **you are here**
- [ ] Phase 2: Claude agent service
- [ ] Phase 3: Figma MCP integration
- [ ] Phase 4: "Build Website" button in Clearline admin
- [ ] Phase 5: Cloudflare Pages automation
- [ ] Phase 6: Token tracking for builds
- [ ] Phase 7: End-to-end test
