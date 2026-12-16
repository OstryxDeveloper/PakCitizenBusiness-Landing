---
name: "PAK CITIZEN Clean Fleet"
description: "Warm, high-clarity multi-industry business management SaaS design system for Pakistan, blending fintech precision with fleet operations in PKR."
---

## Overview

**PAK CITIZEN Clean Fleet** is the visual and interactive foundation for **PAK CITIZEN BUSINESS**, a multi-industry business management SaaS built for Pakistani enterprises across logistics, wholesale distribution, field services, and multi-branch retail. All financial metrics, invoices, and ledger entries operate in **PKR (Rs)**.

The system pairs a warm cream canvas (`#FFF8F2`) and tactile beige card surfaces (`#F3ECE4`) with energetic vibrant orange (`#FF6B2C`), burnt orange (`#B04A12`), and crisp near-black ink (`#14130F`). Designed in a **Warm Fintech Bento** style, it replaces cold corporate blues with approachable warmth, generous whitespace, and uncluttered hierarchy—giving dispatchers, branch managers, and finance leads immediate clarity at a glance.

## Colors

The palette anchors on **Vibrant Orange** (`#FF6B2C`) for active navigation, key chart series, and highlights, paired with **Burnt Orange** (`#B04A12`) for high-contrast filled CTAs with white text, **Near-Black Ink** (`#14130F`) for headings, dark sidebar accents, and inverted buttons, and **Soft Peach** (`#FFE9DC`) for highlighted cards, hover states, and chart area fills.

- **Primary & Primary Dark:** `#FF6B2C` drives active indicators, chart lines, and dark-inked highlights; `#B04A12` serves as the accessible filled-button and pressed state with crisp white labels.
- **Secondary / Ink:** `#14130F` anchors all primary typography, inverted buttons, and dark structural panels.
- **Warm Surfaces:** `#FFF8F2` sets the breathable page ground, `#F3ECE4` defines bento cards with `1px` `#E6DCD0` borders, and `#FFFFFF` elevates popovers, modals, and tooltips.
- **Tuned Status Colors:** Semantic status hues (`#247A4B` success, `#8E6400` warning, `#BF3E3E` danger, `#346BBD` info) are calibrated to sit harmoniously and pass WCAG AA 4.5:1 contrast on warm cream and beige surfaces.

```yaml
colors:
  primary: "#FF6B2C"
  on-primary: "#14130F"
  primary-dark: "#B04A12"
  on-primary-dark: "#FFFFFF"
  secondary: "#14130F"
  on-secondary: "#FFFFFF"
  tertiary: "#FFE9DC"
  on-tertiary: "#14130F"
  background: "#FFF8F2"
  on-background: "#14130F"
  surface: "#F3ECE4"
  on-surface: "#14130F"
  surface-elevated: "#FFFFFF"
  on-surface-elevated: "#14130F"
  surface-variant: "#E8E1DA"
  on-surface-variant: "#534438"
  border: "#E6DCD0"
  outline: "#6B5A4E"
  outline-variant: "#E6DCD0"
  muted: "#6B5A4E"
  primary-90: "#FFDBCF"
  primary-95: "#FFEDE7"
  secondary-20: "#32302C"
  secondary-90: "#E7E2DB"
  success: "#247A4B"
  success-container: "#E6F5EC"
  on-success-container: "#165231"
  warning: "#8E6400"
  warning-container: "#FDF3D7"
  on-warning-container: "#5C4000"
  danger: "#BF3E3E"
  danger-container: "#FBE8E8"
  on-danger-container: "#7A1D1D"
  info: "#346BBD"
  info-container: "#E8F0FC"
  on-info-container: "#1A4380"
```

## Typography

**Outfit** brings bold, tight-tracked confidence to display numbers, KPI totals in PKR, and section headings. **Plus Jakarta Sans** handles all UI labels, table cells, navigation items, and body copy with open, legible proportions.

- **Display & KPI Numerals:** Set in `Outfit` with tight negative letter spacing (`-0.5px` to `-1px`) and `tabular-nums` on financial figures.
- **UI & Body Copy:** Set in `Plus Jakarta Sans` across regular (`400`), medium (`500`), and semibold (`600`) weights.
- **Icons:** Material Symbols Outlined (rounded/clean stroke feel) housed inside circular badges filled with burnt orange, near-black charcoal, or warm brown-gray.

```yaml
typography:
  display-lg:
    fontFamily: "Outfit"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Outfit"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Outfit"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.75px
  display-md-mobile:
    fontFamily: "Outfit"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Outfit"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Outfit"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Outfit"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
```

## Layout & Spacing

Interfaces are structured around a **12-column Bento-Grid** on desktop (`1280px+` with a `240px` dark/warm sidebar and fluid content area up to `1440px`), collapsing to 8 columns on tablet (`768px`) and a single-column stack on mobile (`390px`). Generous whitespace (`20px`–`24px` card padding and `16px`–`20px` bento gutters) keeps dense operational data uncluttered.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 20px
  gutter-xl: 24px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved primarily through **tonal surface contrast and `1px` soft borders** (`#E6DCD0`) rather than heavy drop shadows. Bento cards sit on `#F3ECE4` over the `#FFF8F2` canvas, while highlighted metric cards use `#FFE9DC` soft peach. Shadows are reserved exclusively for floating popovers, dropdowns, modals, and hover lift (`0 8px 24px -4px rgba(20, 19, 15, 0.08)`).

## Shapes

The shape language is friendly, tactile, and consistent across every control tier:

- **Cards & Bento Panels:** `20px` (`rounded-lg`) to `24px` (`rounded-xl`)
- **Buttons, Inputs & Dropdowns:** `12px` (`rounded-md` / `rounded`)
- **Badges, Tabs, Search Bars & Progress Tracks:** Full pill (`9999px`, `rounded-full`)

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, responsive, and grounded. Interactive controls (buttons, tabs, toggles, table row expansions) respond within `120ms`–`150ms` using `ease-out`, while modals, drawers, and dropdown menus enter over `220ms` with a smooth deceleration curve. Skeleton shimmer pulses subtly on warm beige (`#E8E1DA`) during loading states, and `prefers-reduced-motion` disables non-essential transitions.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Modern, trustworthy, direct, and grounded in Pakistani business operations—never robotic or overly casual.
- **Capitalisation:** Sentence case for headings, labels, table headers, and button copy (e.g., `Add vehicle`, `Export ledger`).
- **Currency & Numbers:** Always prefix Pakistani Rupees as `Rs 1,45,000` or `Rs 2.4M` using `tabular-nums`. Dates use `10 Dec 2026` or relative timestamps (`14m ago`).
- **Action Labels:** Verb + object (`Dispatch route`, `Record payment`, `Filter branches`).
- **Empty & Error States:** State clearly what is missing and offer one direct recovery action (e.g., `"No active dispatches in Lahore"` with an `Assign vehicle` button).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
