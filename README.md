# Science At Risk — Design System

Storybook design system for [scienceatrisk.org](https://scienceatrisk.org/), built from the [Figma UI concept](https://www.figma.com/design/6bLqIaP3qpOdbDzCaxWXrX/SAtR----UI-concept--For-client---Copy-) and the offline site mirror.

## Stack

- React + TypeScript + Vite (Storybook)
- Tailwind CSS v4
- Storybook 10

## Quick start

```bash
npm install
npm run storybook
```

Open [http://localhost:6006](http://localhost:6006).

## One source of truth

The site is **this repository**, branch `typography-unify` (later `main`). Nothing else is a copy to edit.

| What | Where |
|---|---|
| Edit | this repo: `src/` (React), `public/` (static pages, `public/css`, tokens in `public/css/tokens.css`) |
| Run locally | `npm run dev` → **http://localhost:5173/** (the local twin of the published site) |
| Published | https://polinaindie.github.io/science-at-risk/ (the `gh-pages` branch, built from the committed state by `npm run publish:pages`) |
| Type library (sizes, families, styles) | `design/typography.json`, then `npm run type`; pre-commit refuses new hand-written sizes/families (`npm run type:check`) |
| Design system / components | `npm run storybook` → http://localhost:6006/ |

The published site and `localhost:5173` run the same code. There is no other local server to start: no `dist/` preview, no
mirror, no `live-site/`. (They were removed on 2026-12-01 because an old build on another port showed outdated type sizes.)
`~/Sartr/sartr-ui` is a different repo and is not the source of this site.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run storybook` | Dev Storybook on port 6006 |
| `npm run build-storybook` | Static Storybook build (output is not kept in the repo) |
| `npm run dev` | The site on port 5173 |
| `npm run typecheck` | TypeScript check |

## Structure

```
src/
  components/     # UI components + *.stories.tsx
  tokens/         # Design tokens (typography, colors)
  styles/         # fonts.css, globals.css (@theme)
public/
  fonts/          # IBM Plex Mono
  assets/ui/      # Figma exports (squircles, icons)
  assets/mirror/  # Sample photos for Storybook demos
```

## Foundations (Figma)

- **Typography** — node `292:1454`
- **Colors** — node `292:1481`
- **UI kit** — node `292:1494`

## Components from site mirror

| Component | Mirror source |
|-----------|----------------|
| Tag | `.tag`, `.tag__number`, popular requests |
| Breadcrumbs | `.breadcrumbs` |
| SearchHero | `.search-hero` + `.popular-requests` |
| PageHero | listing page heroes |
| HomeHero | `.hero` |
| ExpertCard | `.expert-card` |
| InfrastructuresCard | `.infrastructures-card` |
| PaperCard | `.paper-card` |
| StoryCard | `.story-card` |
| ListCard | `.list-card` |
| StoriesSlide | `.stories__slide` |
| Footer / HelpForm | `.footer`, `.help-form` |

## Accessibility

Target: **WCAG 2.2 AA**. Verify changes in Storybook (`npm run storybook`).
