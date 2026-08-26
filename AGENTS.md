# AGENTS.md

## Architecture

- `src/app/layout.tsx` is the global shell: fonts, theme provider, comet background, header, footer, and `globals.css` all live here.
- `src/app/(pages)/layout.tsx` wraps every non-home page with the shared centered content container.
- The **App Router** (`src/app/`) is routing-only: `page.tsx`, `layout.tsx`, `not-found.tsx`, `robots.ts`, `sitemap.ts`. No business logic or JSX should live directly under `app/` — each `page.tsx` simply re-exports the matching feature page and sets `metadata` via `createPageMetadata`.
- **Feature folders** (`src/features/<feature>/`) own their components, data, and pages. Anything used by a single feature stays local to it; anything shared across features moves to `src/features/shared/`.
- **`src/components/ui/`** holds generic, feature-agnostic primitives (buttons, typography, glass-pane, etc.) — nothing here should know about a specific feature.
- **`src/components/animations/`** holds shared animation primitives.
- **Data modules** (`projects.ts`, `work.ts`) live inside their feature's `data/` folder.
- Project detail pages are static, file-based routes: `src/app/(pages)/projects/(items)/<slug>/page.tsx`.

### Keep these three in sync

Adding, removing, or renaming a project page touches all three of these — don't update one without the others:

1. `src/features/projects/data/projects.ts`
2. The route file under `src/app/(pages)/projects/(items)/`
3. `src/app/sitemap.ts`

### Page metadata

All page metadata goes through `createPageMetadata` in `src/lib/seo.ts` — don't set `metadata` ad hoc in individual pages.

## Component & state conventions

- Keep components small and single-purpose. If a component's prop list or conditional logic is growing, extract a sub-component instead of expanding it further.
- Pull reusable UI into shared components with a typed props interface rather than duplicating markup.
- State lives with whoever owns it; derive everything else instead of duplicating it in state.
- `useEffect` should be the exception, not the default — when you do need one, keep the dependency array complete and clean up subscriptions/timeouts.
- React 19 auto-memoizes, so skip `useMemo`/`useCallback` unless you've actually measured a need for them.
- React 19 forwards refs automatically — reach for `forwardRef` only for rare interop cases.
- Don't drill props through multiple layers; lift shared data into a feature-level context or a custom hook instead. Name hooks for what they do (`useLoginWithEmail`, `useAuthStatus`), not how they're implemented.
- Optimize for readability first: early returns over nested conditionals, clear names over clever ones. Pull magic numbers/strings into named constants, and keep inline styles to a minimum — prefer classes or a computed style helper.

## Styling

- Use semantic Tailwind typography scales (`text-xs`, `text-sm`, `text-base`, …) instead of arbitrary pixel values like `text-[11px]`.

## Imports & logging

- Import via path aliases (`@/...`, `@assets/...`) — avoid deep relative paths (`../../../`).
- Logging should be minimal and intentional; strip out debug output before it lands in the codebase.
