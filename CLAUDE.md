# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is bun (`bun.lock`); no test runner is configured.

- `bun dev` — dev server
- `bun run build` / `bun start` — production build / serve
- `bun run lint` — `next lint` (ESLint 9 flat config in `eslint.config.mjs`)
- `npx tsc --noEmit` — type check

## Architecture

Single-page Next.js 15 (App Router) + React 19 + Tailwind v4 portfolio laid out as a bento grid. There is no routing, API or data layer: `src/app/page.tsx` renders `Navbar` and `PortfolioContent`, and everything else is presentational.

- **`PortfolioContent.tsx`** owns the grid and the whole GSAP entrance timeline (`useGSAP`, `SplitText`, `matchMedia` with a `prefers-reduced-motion` branch). Each card is wrapped in a `<div data-card>` whose first child is the actual `.glass` element. The timeline animates the wrapper, and the cursor-glow handler binds to `firstElementChild`, so keep that wrapper → `.glass` child structure when adding cards.
- **Cross-component GSAP coupling:** the timeline reaches outside its own scope to `#logo` and `.nav-tab` in `Navbar.tsx` via `document.querySelector`. Renaming those ids/classes silently breaks the intro animation.
- **`.pfp`** (in `ProfilePic.tsx`) is also queried by class from `PortfolioContent`.
- **Liquid glass** lives in `src/app/globals.css` as the unlayered `.glass` class (backdrop blur, gradient tint, masked gold→blue rim via `::before`, cursor specular via `::after`). Components add `.glass` plus Tailwind utilities (`bg-white/[0.04] border border-white/10 rounded-3xl`). `--mx`/`--my` are set per element by GSAP `quickTo`. Because `.glass` is unlayered and sets `position: relative`, it overrides Tailwind `absolute`/`fixed` on the same element.
- **UI primitives:** shadcn (new-york style, `components.json`) with the `@magicui` registry; `src/components/ui/rainbow-button.tsx` came from there. `cn()` helper is in `src/lib`. Path alias `@/*` → `src/*`.
- Theme tokens (oklch CSS variables, always-dark) are defined in `globals.css`; fonts are Inter and JetBrains Mono, wired in `layout.tsx`.

`README.md` is outdated (lists `pages/`, `styles/`, `bun.lockb`); don't rely on its structure section.

## Rules

- Use server actions instead of API routes.
- DO NOT COMMIT BY YOURSELF at all. Only commit when explicitly asked.
- Don't add Claude as a contributor to the GitHub repo: no `Co-Authored-By` trailers or "Generated with Claude Code" lines in commits or PRs.
