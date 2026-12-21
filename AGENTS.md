# Tortuga Bytes — Agent Guide

Engineering, design, and workflow guidelines for AI agents working on
**Tortuga Bytes** (`world-wide-wave`), tailored to this Astro + WebGL2 codebase.

## 1. Project Overview & Stack

- **Purpose**: Minimalist presentation and portfolio website for Tortuga Bytes,
  a one-person software engineering company.
- **Stack**: Astro 5 (`output: 'static'`), TypeScript (`astro/tsconfigs/strict`),
  Tailwind CSS v4 (`@tailwindcss/vite`), and a procedural WebGL2 (`#version 300 es`)
  GLSL raymarched coastal scene with zero 3D engine dependencies.
- **Package manager & runtime (Bun only)**:
  - Install: `bun install` (never `npm`, `pnpm`, or `yarn`; keep `bun.lock`).
  - Dev server: `bun run dev`
  - Build: `bun run build` (use `ASTRO_TELEMETRY_DISABLED=1 bun run build` in
    sandboxed environments where `~/Library/Preferences/astro` is not writable).
  - Preview: `bun run preview`

## 2. Repository Structure & Boundaries

- `src/config/site.ts` — Single source of truth for copy, slogan, experience
  entries, and contact links. Do not scatter editable prose across templates.
- `src/components/` — Focused UI components and `OceanCinema.astro`. Private
  helpers or sub-components live in `_internal/`.
- `src/layouts/Layout.astro` — Static `<head>` shell (font preconnects,
  favicon, metadata, global CSS import).
- `src/pages/` — Thin route shells composing layout and sections.
- `src/styles/global.css` — Tailwind v4 entry, semantic CSS custom properties,
  and base styles.
- `public/` — Static files served verbatim (e.g. `favicon.svg`).

## 3. Frontend Design Philosophy — Minimalism & Cinema First

- **Cinema-first framing**: Viewport 1 (`100svh`) belongs to the WebGL2 coastal
  scene. Keep perimeter UI whisper-quiet with generous negative space; never
  obstruct the rocky island, sea stack, horizon light break, or crashing surf.
- **No outlines on raised surfaces**: Avoid borders or
  outlines on cards, banners, callouts, and pills unless explicitly requested.
  Separate content with whitespace, subtle background shifts, and sparse `1px`
  row dividers (`var(--hairline)`). Keyboard `:focus-visible` rings remain
  mandatory.
- **Avoid generated-template clichés**: Do not add neon accents (cyan/teal/
  amber/purple), gradient text, glowing status dots, icon-in-box grids, bento
  cards, tag clouds, or fake terminal/telemetry props unless explicitly asked.
- **Color tokens**: Keep the palette monochrome and photographic. Route colors
  through CSS custom properties in `src/styles/global.css` (`--bg`, `--text`,
  `--muted`, `--hairline`) instead of scattering raw hex values.
- **Typography & editorial voice**: Use `Inter` (`300`, `400`, `500`). Create
  hierarchy through weight, tracking, and spacing rather than oversized type.
  Prevent single-word orphan wraps on headlines. Write concise, grounded copy.
- **Logical CSS & responsive checks**: Prefer Flexbox/Grid and logical layout
  properties (`inset-inline-*`, `padding-inline-*`, `margin-inline-*`,
  `text-align: start/end`, logical border radii) over physical `left`/`right`.
  Reserve physical coordinates for viewport/pointer/WebGL math and symmetric
  `left: 50%` centering. Keep subtle legibility scrims behind text placed over
  dynamic shader edges. Verify both desktop (`1440×900`) and mobile (`390×844`).

## 4. Code Principles

- **Search existing patterns first**: Inspect neighboring files before adding
  new helpers, conventions, or abstractions.
- **Functional & pure core**: Favor pure, deterministic functions (same input →
  same output). Push side effects (DOM, WebGL, storage, network) to outer
  lifecycle layers.
- **Immutability**: Prefer `const` over `let`, `Readonly<T>` / `ReadonlyArray<T>`
  / `as const`, and `.map()` / `.filter()` / `.reduce()` over mutating loops
  (zero-allocation hot `rAF` loops are the deliberate exception).
- **Early exits & flat control flow**: Use guard clauses and early returns at
  function start. Avoid nested `if` pyramids, god functions, and abstraction
  leaks. A component owns its whole concern (states, variants, styles).
- **Function design**:
  - **Single Responsibility**: each function does one thing with a clear name.
  - **Object parameters for 3+ args**: `renderScene({ gl, width, height })`,
    not positional argument lists.
  - **Dependency Injection**: pass external services or contexts as parameters
    rather than instantiating them inside logic functions.
- **Module & file conventions**:
  - **No barrel files** (`index.ts` that only re-exports siblings). Import from
    the owning file directly.
  - **One primary export per file**, named to match the filename (minus
    extension). Unexported file-private helpers are fine until a second module
    needs them.
  - **`_internal/` rule**: A file inside any `_internal/` folder may only be
    imported by files in its parent folder or that same `_internal/`.
  - **Naming**: `PascalCase` for components/types/interfaces; `camelCase` for
    variables/functions/utilities; `ALL_CAPS` for global constants only.
- **Strict TypeScript**:
  - No `any`. Use narrow types, type guards, and utility types.
  - **Never use non-null assertions (`!`)**: narrow with explicit guards,
    `instanceof`, `?.`, and `??`. When TypeScript loses narrowing inside inner
    closures, bind a narrowed `const` (e.g. `const glCtx = gl;`).
  - **Prefer `.at(i)` over `[i]`** for array indexing so `T | undefined` is
    reflected accurately.
  - When adding external APIs, forms, or persisted state: validate boundaries
    with **Zod** (schema first, type via `z.infer`), never trust raw JSON, and
    wrap `localStorage`/`sessionStorage` access defensively.
  - Model UI variants/sizes via `data-*` attributes (`data-variant`,
    `data-state`) and state toggles via `is-*`/`has-*` classes — never class
    string concatenation.

## 5. Performance, WebGL2 & Accessibility Discipline

### Animation, Events & Observers
- **Compositor-only UI motion**: Animate only `transform` and `opacity`; never
  blanket-declare `will-change` in CSS.
- **Listeners**: Mark scroll, touch, wheel, and resize listeners
  `{ passive: true }` unless calling `preventDefault()`. Do not rAF-throttle
  `pointermove` (store targets and damp inside the render loop).
- **Observers**: Use `ResizeObserver` (never `MutationObserver` +
  `getBoundingClientRect()`) for size measurements. Share `IntersectionObserver`
  instances with minimal threshold arrays (`[0]` or `[0.02]`). Prefer
  `content-visibility: auto` + `contain-intrinsic-size` before custom lazy JS.
- **Teardown**: Always cancel `requestAnimationFrame`, remove event listeners,
  disconnect observers, and release GPU resources (`deleteVertexArray`,
  `deleteProgram`, `deleteShader`) on `astro:before-swap` / teardown.

### WebGL2 / GLSL Standards
- **Performance guardrails**: Cap `devicePixelRatio` at `1.5` with automatic
  fallback down to `0.75` if rolling FPS drops below `50`. Pause the loop when
  off-screen or `document.hidden`.
- **Resilience & motion**: Render a single static frame when
  `prefers-reduced-motion: reduce` is active. Keep the CSS radial-gradient
  backdrop fallback intact if WebGL2 is unavailable. Log shader compile/link
  errors cleanly with `console.error`.
- **Raymarching discipline**: Avoid hard discontinuities inside heightfields
  (check conservative bounding boxes in the march loop, not inside
  `terrainHeight`). Use consistent detail levels and bracketed sign-change
  binary refinement (`diff <= 0.0`) to prevent floating crest artifacts.
- **Visual verification**: Verify shader and layout changes by rendering the
  built `dist/` output in headless Chrome with WebGL2 enabled and inspecting
  the screenshot before committing.

### Assets, Loading & Verification
- Preconnect font origins and keep `display=swap`.
- On future `<img>` tags: set explicit `width` and `height` (prevent CLS), pair
  `loading="lazy"` + `decoding="async"` below the fold, use `loading="eager"` +
  `fetchpriority="high"` only on LCP elements, provide `srcset`/`<picture>`
  variants, and never use CSS `background-image` for content imagery.
- Measure before claiming perf wins; include before/after numbers in `perf:`
  commits (bundle bytes, listeners, frame time, etc.).

### Accessibility
- Use native semantic elements (`<main>`, `<nav>`, `<header>`, `<section>`,
  `<a>`, `<button>`) rather than clickable `<div>`s.
- Give every icon-only or non-text control a clear `aria-label`.
- Keep `:focus-visible` indicators intact (never blanket `outline: none`).
- Mark decorative canvas, scrim, and background layers `aria-hidden="true"`.

## 6. Formatting, Testing & Git Conventions

- **Formatting** (Biome-style): 2-space indentation,
  single quotes in TypeScript/JavaScript, clean ~80-column line wrapping where
  practical.
- **Modular rule files**: If `.agents/rules/*.md` files are added later, YAML
  frontmatter values (`globs`, `applyTo`, `description`, `paths`) **must use
  single quotes (`'`)** and keep `applyTo` for cross-tool compatibility
  (Antigravity, Claude, Copilot).
- **Testing** (as pure TS logic grows): Colocate `*.spec.ts` / `*.test.ts`
  next to source files. Test pure behavior, not implementation; use
  `describe('<unit>', ...)` and `it('should ...', ...)`.
- **Commits**: Follow Conventional Commits (`feat:`, `fix:`, `refactor:`,
  `perf:`, `style:`, `docs:`, `chore:`, `build:`, `ci:`, `test:`). Lowercase
  type, imperative subject, no trailing period, under 100 characters. Keep
  every commit atomic and buildable.
