# DojoDesk Design Language

Martial arts dojo management system with belt promotion tracking and member management.

## Color Palette

**Surface** (neutral background)
- `--bg`: #F9FAFB (page bg, off-white)
- `--bg-2`: #F3F4F6 (deep)
- `--bg-3`: #E5E7EB (dividers)

**Ink** (text/borders)
- `--ink`: #111827 (primary, dark)
- `--ink-2`: #1F2937 (darker body)
- `--ink-3`: #4B5563 (muted body)
- `--ink-4`: #6B7280 (hint, subtle)

**Signature** (martial arts red)
- `--primary`: #EF4444 (primary accent, dojo red)
- `--primary-deep`: #DC2626 (pressed/darker)
- `--primary-soft`: #FCA5A5 (secondary, lighter)

**Belt System** (martial arts progression)
- `--belt-white`:  #f9fafb (beginner)
- `--belt-yellow`: #fef9c3 (early progress)
- `--belt-orange`: #ffedd5 (progress)
- `--belt-green`:  #dcfce7 (intermediate)
- `--belt-blue`:   #dbeafe (advanced)
- `--belt-purple`: #f3e8ff (expert)
- `--belt-brown`:  #fef3c7 (pre-master)
- `--belt-red`:    #fee2e2 (high level)
- `--belt-black`:  #1f2937 (master)

**Status & Alerts**
- `--success`: #22C55E (achievement, promotion)
- `--warning`: #F59E0B (alert, attention)
- `--error`: #EF4444 (blocked, denied)

## Typography

- **Display**: System fonts (Segoe UI, Roboto, -apple-system, sans-serif)
- **Sans**: System fonts
- **Body**: System fonts
- **Mono**: Monospace system fonts

## Spacing (4px base)

s-1: 4px | s-2: 8px | s-3: 12px | s-4: 16px | s-5: 24px | s-6: 32px | s-7: 48px | s-8: 64px | s-9: 96px

## Radii

- r-1: 4px (tight)
- r-2: 8px (standard)
- r-pill: 999px (pill/circle)

## Accessibility

ND Mode (neurodivergent): Reduced visual density, simplified belt hierarchy display. Toggled via `data-mode="nd"`.
