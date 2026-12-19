# `@servd/icons` — build log

Sprint 007 · RFC #5 · built 2026-12-18 by the icons agent (`[efd61e]`).

## What shipped

A new zero-dependency monorepo package, `@servd/icons`, that exports the designer's
full Streamline icon set as tree-shakeable, themeable React components.

- **2,940** input SVGs → **2,936** exported components (see de-dupes below).
- Every hardcoded color is now `currentColor`; icons theme via Tailwind `text-*` and
  work in dark mode. Verified: **zero** hex colors in `src/` (`fill="none"` and the
  `fill="white"` clip-mask rects are preserved and correct).
- Package mirrors `@servd/core`'s shape (package.json / project.json / tsconfig / src),
  tagged `type:core` so both `@servd/ui` and `apps/*` can import it under the existing
  nx boundary (`ui → core`, `app → core`). **No boundary file was edited.**
- `nx run-many -t typecheck,lint,build` is green across all **10** projects.

## Counts

| metric | value |
|---|---|
| input files | 2940 |
| components out | 2936 |
| de-duped (identical art, two categories) | 4 |
| renamed (same leaf name, different art → category-suffixed) | 5 |
| oddball files handled | 2 |
| categories | 20 |
| styles | line / fill / none |

Per category: Logos 300, Media 296, Document 244, Design 211, Arrows 196, Device 194,
Map 172, Finance 156, Editor 152, Business 107, Communication 96, Health 84,
Development 66, Buildings 64, Others 57, Games 50, Ecommerce 36, Food & Drink 36,
Alert 16, Icons 403 (the "Icons" category is the 3-axis `Property 1=Icons, Property
2=<Subgroup>, Property 3=<leaf>` group; 407 input − 4 System/Weather collisions = 403).

## Naming scheme

Component name = the filename's **last property** (`Property 2` or `Property 3`),
kebab/Title-case → PascalCase. Numbers stay. Examples:

- `Property 1=Food & Drink, Property 2=restaurant-line.svg` → `RestaurantLine`
- `Property 1=Icons, Property 2=System, Property 3=menu-fold-2-line.svg` → `MenuFold2Line`
- `home-8-fill` → `Home8Fill`

Style axis (`line`/`fill`/`none`) is derived from the leaf's trailing `-line`/`-fill`
and recorded in the manifest. The old `@icons` friendly aliases (`ChevronRight`, …) are
**not** reproduced — per the RFC, the screen-port agent maps Figma → icon via the
sprint-006 annotation map and the keyword manifest, so names optimize for greppable,
not backward-compatible.

## Collisions (eyeball these)

**De-duped (identical art — kept the first, dropped the dup):**
- `QuestionnaireFill`, `QuestionnaireLine` — appeared in both `Icons/System` and a top-level category.
- `ShieldCheckLine`, `ShieldCheckFill` — appeared in both `Icons/Weather` and a top-level category.

**Renamed (same leaf name but DIFFERENT art — new one suffixed with its category):**
- `TaskLine` → kept; the `Icons/Weather` variant became `TaskLineIcons`.
- `TaskFill` → kept; `Icons/Weather` variant became `TaskFillIcons`.
- `VerifiedBadgeLine` → kept; `Icons/Weather` variant became `VerifiedBadgeLineIcons`.
- `VerifiedBadgeFill` → kept; `Icons/Weather` variant became `VerifiedBadgeFillIcons`.
- `UserMultipleGroup` (the first oddball) → kept; the second oddball (different art)
  became `UserMultipleGroupOthers`.

Full machine-readable detail: `scripts/last-run.json`.

## Oddball files

Two files lacked the `Property 1=<Category>, Property 2=…` structure:
`Property 1=User-Multiple-Group--Streamline-Sharp.svg` and its `-1` sibling. Both are
real "people/group" icons with a malformed export name. Handled (not skipped): the
`--Streamline-Sharp` suffix is stripped, the value becomes the leaf, category defaults
to `Others`. They export as `UserMultipleGroup` and `UserMultipleGroupOthers`.

## The transform (per SVG)

1. The single literal color `#292A2E` (in `fill=` and `stroke=`) → `currentColor`.
   `fill="none"` is left untouched (it means "no fill"). `fill="white"` inside
   `<clipPath><rect>` masks is left untouched (it's a mask op, never a visible color).
2. Root `<svg>` `width`/`height`/`xmlns` dropped; a `size` prop (default 16) drives
   `width`/`height`. `viewBox` (always `0 0 16 16`) preserved. **Inner** `width`/`height`
   (the clip-mask rects, stroke widths) are left alone.
3. `aria-hidden="true"` + `focusable="false"` added by default (decorative). Consumers
   pass `aria-label` + `role="img"` for meaningful icons; both pass through via `{...props}`.
4. SVG hyphen attrs → JSX camelCase: `fill-rule`→`fillRule`, `clip-rule`→`clipRule`,
   `clip-path`→`clipPath`, `stroke-width`→`strokeWidth`, etc. `fill-rule="evenodd"` is
   **preserved** (losing it would corrupt the 13 evenodd glyphs).
5. Every `id="…"` and its `url(#…)` reference is namespaced with the component name
   (`shoppingbag5fill__clip0_6117_24385`) so two icons never collide when rendered on
   one page (gallery, or an app using many icons).
6. line and fill are **separate components** (different art) — never merged.

## Component contract

```tsx
interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string   // width & height; default 16
}
export function RestaurantLine({ size = 16, ...props }: Readonly<IconProps>) { … }
```

`size` → width/height; `className`, `aria-*`, `onClick`, `data-*` all pass through;
color comes only from `currentColor` (Tailwind `text-*`). Matches the `@icons`/Remix
mental model. `Readonly<>` props to match the library's Button convention.

## Discovery

- **`src/meta.ts`** (+ `src/meta.json`): `{ name, file, category, subgroup, style,
  keywords }` per icon. Keywords = name tokens + category + subgroup + style; greppable.
- **`gallery/icons.html`**: a standalone, self-contained gallery — all 2,936 icons
  rendered inline (real SVG, `currentColor`), grouped by category, with a name filter, a
  style filter, and a light/dark toggle driven by `[data-theme]` against the real
  `tokens.css`. Regenerate with `node scripts/gallery.mjs`. Verified in-browser:
  icons render, `currentColor` inheritance proven (a `text-brand` swatch renders blue,
  `text-muted` gray), and **the whole set re-themes in dark mode with no stuck-dark
  glyphs** (screenshots captured at verification).

## How to regenerate (committed, re-runnable)

```bash
# 1. extract a fresh dump into an empty dir, stripping mac junk:
unzip -q dump.zip -x "__MACOSX/*" -d /tmp/servd-icons-src
# 2. generate components + barrel + manifest:
node packages/icons/scripts/generate.mjs /tmp/servd-icons-src
# 3. (optional) regenerate the gallery:
node packages/icons/scripts/gallery.mjs
```

Running the generator is a one-time build step, **not** part of `nx build`.

## Deviations from the RFC + flags for the principal UI engineer

1. **Direct deterministic transform instead of SVGR + SVGO.** The RFC recommends SVGR.
   I used a small zero-dependency string transform instead because (a) the export is
   extremely uniform — one color, `viewBox="0 0 16 16"` everywhere, a 6-element /
   12-attribute vocabulary with no gradients / `<style>` / masks / `data:`; (b) SVGO's
   default preset is aggressive and can silently drop `fill-rule` or collapse paths (you
   flagged this); (c) it adds **no** runtime or transitive dependency, so nothing can
   trip the `.npmrc` 7-day dep-age gate, and the package regenerates with zero install.
   The transform is auditable and the output verified clean. **If a future export adds
   gradients, `<style>`, masks, or multi-color art, switch to SVGR** — noted at the top
   of `generate.mjs`. Flagging in case you'd prefer SVGR for consistency with other
   tooling; easy to swap.

2. **`type:core` tag — used, not a new `type:icons` tag.** Per the RFC's lean guidance.
   No `depConstraints` / `eslint.config.mjs` change was needed. If you later want a
   dedicated `type:icons` tag for clarity, that's a foundation-file change and your call.

3. **Additive `tsconfig.base.json` path.** I added `@servd/icons` → `packages/icons/src/
   index.ts` (and `/*`) to the base paths so consumers resolve the package. This is
   resolution plumbing, not a boundary-rule change — but flagging since `tsconfig.base.json`
   is a shared foundation file.

4. **Standalone gallery, not an `apps/ui-preview` tab.** The preview app auto-discovers
   `*.context.md` + `*.story.tsx`; giving 2,936 icons each a story/context doc is wrong.
   A standalone generated gallery is the documented v1 (RFC allows this). Wiring a single
   "Icons" preview tab that reads `meta.json` is a reasonable follow-up if you want it
   in-app.

5. **CLI `servd icons find` — deferred as a follow-up** (RFC said skip if not a quick
   win). The manifest is greppable (`grep <query> packages/icons/src/meta.json`) and the
   gallery filter covers human discovery. The `servd` CLI lives in `packages/ui/cli/` and
   is UI-context-specific; adding an `icons` subcommand touches that file — flagging
   rather than expanding scope unilaterally.

6. **`gallery/icons.html` is a 2.8MB generated artifact.** It's regenerable from
   `scripts/gallery.mjs`. **Resolved (principal's call, 2026-12-18):** gitignored via
   `packages/icons/gallery/` in `web/.gitignore` — the generator script stays committed,
   its output does not. Regenerate with `node scripts/gallery.mjs`.

7. **`servd icons find` CLI — resolved: SKIP** (principal's call, 2026-12-18). The
   manifest is greppable and the gallery filters; not worth expanding into
   `packages/ui/cli/`. Can revisit as a follow-up if ever wanted.

## Boundaries respected

- Did **not** touch `frontend/`, `@servd/ui` components, or `packages/ui/src/icons/
  index.ts` (the old 77-alias `@icons` barrel stays).
- Did **not** edit `eslint.config.mjs` `depConstraints`.
- Zip was extracted into a fresh scratchpad dir (not the repo), mac junk stripped, SVGs
  parsed/rewritten as data — never executed.
