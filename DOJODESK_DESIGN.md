# DojoDesk Design Language

Design authority for the `dojodesk` vessel (Kotodama archetype `dojo`). Read before writing any
DojoDesk markup or CSS. Rewritten 2026-12-16 (MASTER_PLAN 22.0.4) from the old standalone DojoDesk
app (`github.com/alexholmesv/dojodesk`, `app/templates/shared/base.html`, v0.21 + v0.22), Alex's
choice: **port the old dark look**. Replaces the 2026-07 light/red draft, which never matched the app.

## Rules

- **Faithful port (Alex, 2026-12-16): every DojoDesk page is the original app's template carried
  over**, same markup, classes, inline styles, sizes and motion, from
  `~/Documents/Coding/Old projects/dojodesk-old/app/templates/` (= github `alexholmesv/dojodesk`, the
  code behind dojodesk.onrender.com). Do not redesign. Only the data wiring changes (Kotodama
  context instead of Flask-Login / SQLAlchemy), plus the dojo switcher and ND mode.
- Every colour comes from `static/css/tokens.css` (`--dd-*`: the original palette with the prefix,
  e.g. `--red` → `--dd-red`). No hex values in templates, `dojodesk.css` or JS.
- CSS chain in `base.html`: `tokens.css` → `dojodesk.css` (the original `<style>` rules) →
  `nd-mode.css` → `overrides.css`. Overrides need a `/* WHY: */` comment each.
- A page exists in DojoDesk only once ported: `archetype_templates: false` (config.json → Runes via
  `scripts/apply_vessel_runes.py`) turns off the shared dojo templates, so an unported page is 404.
  Links to a page appear when it is in `dd_ready` (`templates/macros.html`).
- Dark only (no light theme). ND mode on every view. Every view readable at ~390px: stacked
  cards, never sideways-scrolling tables for core lists.
- Every visible string through `_()`; JS strings rendered once via Jinja (`| tojson`).
- **Three languages: English, Spanish, Catalan (Alex, 2026-12-16).** Every new `_()` string gets its
  Spanish and Catalan entry in `scripts/i18n/dojodesk_catalog.py`, then run
  `python scripts/i18n/build_dojodesk_catalogs.py` (writes `translations/{es,ca}`; restart the server).
  `tests/test_dojodesk_i18n.py` fails on a missing translation or a stale `.mo`. The switcher lists
  English, Español, Català (original order); messages the engine passes as `error` are shown with
  `_(error)` and listed under `ENGINE_MESSAGES`. Date pickers follow the page language (flatpickr
  l10n files `es` / `cat`, loaded in `base.html`, applied in `dojodesk-pickers.js`).
- **Karate voice (Alex, 2026-12-17):** where the engine's message has a theatre joke (password
  rules), DojoDesk rewords it in karate terms in all three languages (`DOJO_VOICE`; English through
  its own small `translations/en` catalog). Plain messages stay plain.
- Client-specific words (HDKI, Ranai) never in templates: they come from the dojo record or Runes.

## Character

Quiet dark dojo. Near-black ground with a faint red/gold ambient light and a huge, almost invisible
kanji watermark. Actions glow indigo → purple. Dojo red marks the brand and danger; gold marks dan
grades and warnings. Headings in tall condensed capitals (Bebas Neue).

## Palette, type, components

The original app is the authority: `static/css/tokens.css` holds its palette value for value
(`--dd-red #c41e3a`, `--dd-indigo #4f6ef8`, `--dd-purple #8b5cf6`, `--dd-gold #d4a574`,
`--dd-bg #0f0f11`, `--dd-surface #1a1a1c`, gradients `--dd-grad-primary/vivid/header`, spacing
`--dd-space-*`, radii `--dd-radius-*`, fonts `--dd-font-display` Bebas Neue / `--dd-font-body` Inter,
plus Noto Serif JP for kanji and Outfit for buttons and card headers), and `static/css/dojodesk.css`
holds its components unchanged: `.topbar`, `.bottom-nav-pill` (desktop, fixed at the bottom),
`.mobile-drawer` (phones), `.card` / `.card-header` / `.card-vivid` / `.card-vivid-blue`, `.btn-*`,
`.form-group`, `.badge-*`, `.grade-card`, `.dash-grid` (two columns from 900px), `.belt-row`,
`.news-item`, `.event-row`, `.passport-row`, `.toggle`, flatpickr dark theme.

Belt colours (not in the original CSS, which took them from Python) are tokens
`--dd-belt-<key>`, `-fg`, `-accent`; the rank list in the Runes names the key per grade.

## ND mode (`data-mode="nd"`)

Kotodama layer (the original app had none). `tokens.css` flattens the gradients, removes shadows on
actions, lifts faint text and borders, and raises tap targets to 52px. `nd-mode.css` replaces the
floating pill with a plain link list under the topbar and removes the watermark, ambient light,
decorative shapes and all motion. Switch: "ND mode" in the topbar (desktop) and the drawer (phones).

## Motion

As in the original: page-header and card entrances (`fadeInUp`), flash slide-in, grade card fade,
card hover lift, pill bubble slide, finance bars and belt donut. All off in ND mode and under
`prefers-reduced-motion`.

## Ported so far (2026-12-16)

| Original template | DojoDesk template | Notes |
|---|---|---|
| `shared/base.html` | `base.html` + `dojodesk.css` + `static/js/dojodesk.js`, `dojodesk-pickers.js` | + dojo switcher banner, ND mode switch, ND link list |
| `shared/macros.html` | `macros.html` | `avatar_img`, `grade_badge` (belt tokens), `dd_ready` |
| `shared/dashboard.html` | `dashboard.html` + `static/js/dojodesk-dashboard.js` | data: `vessel_engine/dojo_dashboard.py`; finance, passport, events, news show their empty states until 22.4–22.6 |
| `auth/login.html` | `login.html` | no "remember me" (Kotodama has none) |
| (none) | `forgot_password.html`, `reset_password.html` | same card as login |
| `student/profile.html` | `profile.html` | data: `vessel_engine/dojo_profile.py`; "About me" = the member's bio |
| `student/profile_edit.html` | `profile_edit.html` + `static/js/dojodesk-avatar.js` | plain form (no WTForms); photo via the engine's Supabase upload |
| `student/change_password.html` | `change_password.html` | at `/profile/password` |

Still to port: `student/inactivity_periods.html`, `admin/*` (members, user detail,
events, roster, news, finances, attendance), `shared/passport.html`, `shared/privacy_policy.html`.

## Not carried over from the old app

Hex colours in Python (`BELT_COLORS`: now belt tokens), the HDKI wording in templates (the
passport title uses the dojo's federation field), Flask-Login's "remember me".
