# Shogi Studio — Design System (`Sumi Ink & Kaya Wood`)

## Visual Direction
- **Palette strategy:** Restrained warm-charcoal Sumi Ink grounds (`#0E0F12` shell, `#141519` canvas, `#1B1D23` card, `#21242C` elevated surface) paired with authentic Kaya Gold (`#E2B05E` / `#D49B42`) primary accents and warm Washi inks (`#F5F3EE`, `#CBC8C0`, `#9A9892`). Zero neon glow, zero violet/lavender.
- **Verified WCAG AA contrast:** Every foreground/background text pair achieves ≥4.5:1 (primary ink `16.45:1`, secondary `10.08:1`, muted `5.84:1` on cards / `5.10:1` on hover, primary CTA ink-on-gold `7.75:1`).

## Typography Pairing
- **Display:** `Shippori Mincho` (500–800) — Japanese editorial Mincho for Hero H1, Auth showcase headline, featured module headings, modal titles, and guide hero.
- **UI & Body:** `Manrope` (400–800) — crisp humanist-geometric sans-serif for controls, navigation, descriptions, and workspace chrome.
- **Data & Telemetry:** `JetBrains Mono` (400–700) with `tabular-nums` strictly for clocks, ELO ratings, ply counts, SFEN/USI notation, and evaluation telemetry.
- **Board Kanji:** `Noto Serif JP` (600–700) for traditional Shogi Koma glyphs.

## Layout & Spacing Rhythm
- **Scale:** 4/8px spacing tokens (`--space-1` through `--space-8`), generous canvas insets (`44px 48px 72px` desktop), `40px` vertical separation between primary bands.
- **Hero:** Asymmetric split grid (`1.15fr` copy + live interactive 9×9 Kaya Shogi board focal plate `HeroBoardPreview`).
- **Modules:** Asymmetric Bento layout — 2 focal featured cards (`1.25fr 1fr` for Play vs Engine and Analysis Board) above 3 clean horizontal utility cards (Repertoire, Import, Tsume Puzzles) and a spacious Recent Matches ledger.
- **Entry Gate:** 2-column architectural split (`auth-split-stage`) pairing product preview with high-contrast authentication form.

## Micro-Interactions & Accessibility
- **Motion tokens:** `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)`, `--dur-fast: 140ms`, `--dur-base: 220ms`, `--dur-enter: 420ms`, full `prefers-reduced-motion: reduce` support.
- **States:** Crisp `2px` `:focus-visible` ring (`#E2B05E`, `2px` offset), `translateY(-2px)` linked card lift with directional arrow glide, tactile `:active` press scale, Escape key modal dismissal, and `aria-label` on all icon-only controls.
- **Browser surfaces:** Themed `::selection`, `caret-color`, and rounded custom scrollbars.
