# DojoDesk Design Language

Design authority for the `dojodesk` vessel (Kotodama archetype `dojo`). Read before writing any
DojoDesk markup or CSS. Rewritten 2026-12-16 (MASTER_PLAN 22.0.4) from the old standalone DojoDesk
app (`github.com/alexholmesv/dojodesk`, `app/templates/shared/base.html`, v0.21 + v0.22), Alex's
choice: **port the old dark look**. Replaces the 2026-07 light/red draft, which never matched the app.

## Rules

- Every colour, font, size, radius, shadow and timing comes from `static/css/tokens.css`
  (`--dd-*`). No hex values in templates, `components.css` or `layout.css`. Swapping `tokens.css`
  reskins the vessel.
- CSS chain in `base.html`: `tokens.css` → `components.css` → `layout.css` → `nd-mode.css` →
  `overrides.css`. Overrides need a `/* WHY: */` comment each.
- Dark only (no light theme). ND mode on every view. Every view readable at ~390px: stacked
  cards, never sideways-scrolling tables for core lists.
- Every visible string through `_()`; JS strings rendered once via Jinja (`| tojson`).
- Client-specific words (HDKI, Ranai) never in templates: they come from the dojo record or Runes.

## Character

Quiet dark dojo. Near-black ground with a faint red/gold ambient light and a huge, almost invisible
kanji watermark. Actions glow indigo → purple. Dojo red marks the brand and danger; gold marks dan
grades and warnings. Headings in tall condensed capitals (Bebas Neue).

## Palette (tokens)

| Role | Tokens | Notes |
|---|---|---|
| Ground | `--dd-surface-0` (topbar) · `-100` (page) · `-200` (cards, inputs) · `-300` / `-400` (raised, pressed) | darkest first |
| Text | `--dd-ink-900` headings · `-700` body · `-500` meta · `-300` captions | all ≥ 6.7:1 on cards |
| Lines | `--dd-line`, `--dd-line-strong`, `--dd-line-accent`, `--dd-line-drawer` | |
| Action | `--dd-indigo(-deep/-soft)`, `--dd-purple(-deep)`, `--dd-grad-primary`, `--dd-link`, `--dd-focus` | button gradient uses the deep pair (white 5.5:1) |
| Accent | `--dd-red(-deep/-soft/-line/-glow)`, `--dd-gold(-deep/-soft)` | |
| Status | `--dd-success/danger/warning/info` + `-ink` (text) + `-soft` (fill) | flash and badges |
| Finance | `--dd-manifestation` (income), `--dd-sacrifice` (expense) | Wealth Tapestry charts |

## Belts

Solid belt colours from the old app: `--dd-belt-{none,white,yellow,orange,green,blue,purple,brown,black}`,
each with `-fg` (text on the belt) and `-accent` (labels and dates on a grade card); all pairs ≥ 4.5:1.
`--dd-belt-edge` outlines white and black belts on the dark ground.

The grade list lives in the vessel Runes (`config.json`, 22.0.5), not in Python: 9 kyu → 1 kyu, then
Shodan → 5 dan, each naming one belt token (9 kyu white, 8 yellow, 7 orange, 6 green, 5 blue,
4 purple, 3–1 kyu brown, every dan black). Templates set the colour with a class or
`style="--belt: var(--dd-belt-green)"`, never a hex value. Dan grades get the gold accent and
`--dd-shadow-dan` glow.

## Type

- Display `--dd-f-display` (Bebas Neue): brand, page and section titles (`--dd-fs-xl`,
  `--dd-tracking-display`, 4px indigo left rule), big counts.
- Body `--dd-f-body` (Inter), 16px base so inputs never trigger iOS zoom.
- Kanji `--dd-f-kanji` (Noto Serif JP): brand mark 道 in dojo red with `--dd-red-glow`, and the watermark.
- Mono `--dd-f-mono` for codes and amounts in tables.
- Fonts: Google Fonts link in `base.html` (Bebas Neue, Inter 400–700, Noto Serif JP 600–700, JetBrains Mono).
  The old app also loaded Outfit for buttons; dropped (Inter does the job).

## Components (to build in `components.css`, 22.2+)

- **Topbar**: `--dd-surface-0`, 60px, sticky, 3px `--dd-grad-topline` underline. Mobile: brand left,
  menu button right only. Desktop: language switcher and sign-out on the right.
- **Bottom pill nav** (desktop/tablet): floating pill `--dd-pill-bottom` from the bottom,
  `--dd-grad-night` with `--dd-line-drawer` border; uppercase labels `--dd-ink-300`; active item on a
  sliding `--dd-grad-bubble`.
- **Mobile drawer** (v0.22): dropdown card 16px from each side under the topbar, `--dd-grad-drawer`,
  `--dd-r-drawer`, `--dd-shadow-drawer`; pill links; language pills and an outlined sign-out pill at
  the bottom. Closes on backdrop tap and Escape. Scale-and-fade in.
- **Dojo banner**: under the topbar when the person belongs to more than one dojo: current dojo +
  switcher (`--dd-surface-glass`).
- **Card**: `--dd-surface-200`, `--dd-r-md`, `--dd-line` border, `--dd-shadow-sm`; header with
  `--dd-grad-header` and `--dd-line-accent` underline; collapsible on the dashboard.
- **Buttons**: pills, min height `--dd-tap-min`. Primary `--dd-grad-primary` + `--dd-shadow-action`;
  secondary `--dd-surface-tint-2` + `--dd-line-strong`; danger `--dd-red-soft` / `--dd-danger-ink` /
  `--dd-red-line`; gold `--dd-gold` / `--dd-ink-on-gold`; success `--dd-success-soft` / `-ink` / `-line`.
- **Flash**: `--dd-r-sm`, 4px left border in the status colour, `-soft` fill, `-ink` text; slides in.
- **Badges**: pill, `--dd-fs-xs`, bold; red, gold, green, gray (`--dd-surface-tint-2`), black (outlined).
- **Member card** (replaces tables at 390px): avatar, name, belt badge, role; actions wrap under on phones.
- **Grade card**: belt colour background (`--belt`), `-fg` text, `-accent` labels, `--dd-r-lg`;
  fallback `--dd-grad-grade`. Shows grade, awarded date, awarded by, validated state, diploma link.
- **Belt row**: `belt-dot` (14px square, `--dd-belt-edge` outline) + label + count in display type.
- **Event item / roster row**: 3px left rule, meta line in `--dd-ink-500`; roster toggles attended / paid.
- **Forms**: inputs on `--dd-surface-200`, `--dd-line` border, `--dd-r-sm`, visible `--dd-focus` ring.
- **Background**: `--dd-ambient` on `body::before`; vertical kanji watermark (`--dd-fs-watermark`, `-sm`
  under 768px, `aria-hidden`). The old app hard-coded 空手道 (karate); here the text comes from the
  current dojo's record (e.g. 杖術 for jojutsu; 柔術 would be jujutsu), default 道.
- **Brand**: 道 kanji mark + "Dojo" + "Desk" in red, display type, `--dd-tracking-brand`.

## ND mode (`data-mode="nd"`)

`tokens.css` already calms the palette under `[data-mode="nd"]`: no gradients on buttons or headers,
no ambient light, no watermark, no glows, clearer lines, 17px body, 52px targets, no motion.
`nd-mode.css` adds layout changes: one column, one primary action per card, no pill nav (plain list),
no collapsible cards, labels always visible (no icon-only buttons).

## Motion

`--dd-t-fast` / `--dd-t-base` / `--dd-t-enter` with `--dd-ease`: card hover lift, flash slide-in,
grade card fade-in, pill bubble slide. All zero in ND mode and under `prefers-reduced-motion`.

## Built so far (2026-12-16)

`templates/base.html` (topbar, dojo banner + switcher, ND link list, pill nav from two links,
phone drawer, flash, watermark from the current dojo), `templates/dashboard.html` (first version),
`static/css/components.css`, `layout.css`, `nd-mode.css`, `static/js/dojodesk.js` (drawer, ND
switch, switcher auto-submit). Checked in Chrome at desktop width, phone layout (530px, the
narrowest the window allows), drawer open and ND mode. Navigation lists a page only once its
DojoDesk screen exists (`dd_nav` in `base.html`). Staff = owner or `manager` (never theatre role names).

## Not carried over from the old app

Inline `<style>` in `base.html` (now split into the CSS chain), hex colours in Python (`BELT_COLORS`),
the HDKI wording in templates, the Outfit font, the full-height side drawer (replaced in v0.22).
