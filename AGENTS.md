# Repo Guide

Svelte 5 + TypeScript PWA: an unofficial build planner for the Backpack Tech trees in the mobile game Run! Goddess.

## Structure

- `src/lib/` — Components, stores (`*Store.ts`), helpers
  - `buildData/`, `buildImageExport/`, `compare/`, `sideMenuPages/`, `onboarding/`, `modals/`, `input/`, `buttons/`, `icons/`, `migrations/`, `dev/`
  - `themeEngine.ts`, `themeApply.ts` — OKLCH color system and global theme reactivity
- `src/config/` — Tree defs (base, guardian, vanguard, cannon), skill metadata/icons/values
- `src/locales/` — App strings (`en.json` is the source), `glossary/` fixed in-game terms, `TRANSLATING.md` translation rules
- `test/` — CLI test suites; see [test/README.md](test/README.md)

## Commands

- `npm run dev` — Dev server
- `npm run build` — Prod build + SPA 404 fallback
- `npm run check` — svelte-check + tsc (no ESLint)
- `npm test` — check + `npm run check:locales` + curated CLI suite
- `npm run check:locales` — `whisper-i18n check` (locale folders and usage are set in `package.json` under `"whisper-i18n"`)
- `npm run test:ui` — Full Playwright UI sweep (only when explicitly requested)
- `npm run test:ui:tier` — Playwright tier UI (only when explicitly requested)
- `npm run pwa:assets` — Regen PWA assets from `public/icon.svg`

## Conventions

- 4-space indent. Match nearby style.
- PascalCase components/types. camelCase `*Store` stores. `SCREAMING_SNAKE` constants.
- **No backwards compat**: No unused params, legacy paths, shims. Update all callers. Delete dead code.

## Notes

- GitHub Pages base: `/rg-backpack-planner/`; keep SPA-safe.
- `npm test` mirrors to `test/index.output.log` and exits 1 if any listed suite fails.
- When committing, use `npm test` only. Skip `test:ui*` unless requested.
- Client-only PWA, no backend. `npm run dev` is all needed.
- Skills in `.skills/`. Localization skills ship with whisper-i18n in `node_modules/whisper-i18n/skills/` (`whisper-setup`, `whisper-translate`, `whisper-audit`); install them for your agent with `npx skills add Shilo/whisper-i18n`.

## Localization

- i18n is whisper-i18n 3.0 or later (see `node_modules/whisper-i18n/llms.txt`), set up in `src/lib/i18n.ts`. Import from `whisper-i18n/svelte`: the package root is its framework-free core and has no `t`.
- The app's components do not use runes (`export let`, `$:`), and in those Svelte follows stores only. Put `$` in front of `t`, `locale` and the formatters: `$t("key", vars)` for text, `$locale` for the active locale (`bind:value={$locale}` or `locale.set(id)` to switch), `$formatNumber(n, options)` and `$formatPercent(x, precision)` for numbers. A bare `t()` or `formatNumber()` in a legacy component stays in the old language after a switch.
- Svelte follows a `$` form only where it is written in the markup or the `$:` statement itself, not inside a function the component calls, and only the library's exports have one. A helper of your own (in the component or a `.ts` module) that produces text for legacy markup is handed `$t`, `$locale` or the formatter as an argument: `{formatOwned(n, $locale)}`.
- Plain `.ts` modules and runes components use the functions: `t()`, `getLocale()`, `setLocale()`, `formatNumber()`, `formatPercent()`.
- One sentence, one key: never join translated fragments. Use a plural group (`{ "one": …, "other": … }` selected by a numeric `count`) wherever a count is shown.
- Format numbers in UI text with `formatNumber` / `formatPercent`, never `toLocaleString()` or `toFixed()`.
- Edit `en.json` only; the tools write the other locale files. After changing it, run `npx whisper-i18n todo`, translate what it lists following the `whisper-translate` skill (`node_modules/whisper-i18n/skills/whisper-translate/SKILL.md`) and `src/locales/TRANSLATING.md`, and apply it with `npx whisper-i18n apply <file>`. `npm run check:locales` must pass.

## Design

Clean, focused companion tool for gamers — not a flashy portal. OKLCH theming is first-class. Minimal foundation with playful energy and juice. See [`.impeccable.md`](.impeccable.md) for full design context (users, personality, aesthetic direction, emotional goals).

**Principles**: Content over chrome. Juice without jank. Respect the player (assume expertise). Accessible by default (colorblind, reduced motion, keyboard, screen readers). Earned playfulness (polish > decoration).

**Anti-patterns**: Generic dashboards, cluttered gaming sites, template aesthetics.

**References**: Mobalytics, PoE Ninja, D2 Armor Picker (utility); Linear, Raycast, Arc (quality bar).
