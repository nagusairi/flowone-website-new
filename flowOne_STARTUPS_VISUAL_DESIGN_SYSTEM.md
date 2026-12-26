# flowOne for Startups — Visual Design System

## 1. Colour System (Predominantly Light Mode)
- **Primary Blue:** `#185FA5` (actions, active states, primary workflow pathway)
- **Intelligence Violet:** `#534AB7` (AI-assisted analysis, Copilot highlights)
- **Pure White:** `#FFFFFF` (primary canvas)
- **Porcelain Canvas:** `#FAFAFC` (alternating editorial bands)
- **FlowOne Ice Tint:** `#F6F9FD` / `#EAF3FC` (interactive containers & subtle accents)
- **Soft Lavender:** `#F0EEFF` (Copilot & closing atmosphere)
- **Deep Ink:** `#101828` (headings & primary numbers)
- **Graphite:** `#1F2937` / `#374151` (body copy)
- **Structural Linework:** `#DCE3EC` (hairline borders & architectural dividers)

## 2. Typography
- **Display Headings:** `Bebas Neue` (`line-height: 0.94`, fluid `clamp()` scaling up to `140px` in Variation F hero)
- **Body & UI:** `Lorin` (`17px–20px` editorial lead, `14px–16px` UI cards)
- **Data & Technical Labels:** `IBM Plex Mono` / `JetBrains Mono` (invoice IDs, INR amounts, stage kickers)

## 3. Layout & Rhythm
- Max reading width `680px` inside `1380px` container so full-bleed canvases never stretch prose across the screen.
- Alternating background cadence (`#FFFFFF` ⇄ `#FAFAFC` ⇄ `#F6F9FD`) with zero consecutive duplicate section backgrounds.
- Zero header gap (`padding-top: 0` on page wrappers; `.fo-header` is `position: relative`).
- Smooth FAQ accordion via CSS Grid `grid-template-rows: 0fr -> 1fr`.
