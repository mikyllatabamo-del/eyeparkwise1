# GLOBAL DESIGN SYSTEM — EYEPARKWISE

> **For AI coding agents:** This file is the project's canonical visual specification. Read it fully before building or changing any EyeParkWise page or component, and follow it instead of asking the owner to paste the design rules again. Do not recreate, shorten, or overwrite this file unless the owner explicitly requests changes.
>
> **Project:** EyeParkWise, an AI-powered illegal parking detection and monitoring system for San Diego Street, Sampaloc, Manila.
>
> Use this guide as the visual source of truth for every page, including Login. Keep the navy-and-yellow identity consistent, but prefer a restrained, clear product interface over sci-fi or generic AI-dashboard styling.

Design a modern, premium web application interface for "EyeParkWise," an intelligent illegal-parking detection, monitoring, and enforcement system.

This prompt defines the GLOBAL visual design system. Every page, component, modal, table, dashboard, form, navigation panel, map, camera interface, report page, settings page, and other UI element must follow these design rules unless a page-specific instruction explicitly overrides them.

---

## 1. DESIGN DIRECTION

Use a considered visual language inspired by:

- Public-service and transport operations
- Clear information design
- Contemporary editorial typography
- Practical camera and incident workflows
- A restrained dark navy interface

The interface should feel:

- Calm and credible
- Purposeful and human
- Professional without feeling corporate
- Easy to scan and understand
- Dependable and quietly modern
- Suitable for a real parking-enforcement workflow

The interface must NOT look like a generic SaaS dashboard.

Avoid:

- Sci-fi control-room clichés and decorative tech grids
- Generic auto-generated dashboard patterns
- Repeating the same card around every element
- Glowing accents, bloom, and gradient-heavy surfaces
- Strong blur and translucent layers that reduce legibility
- Oversized display type and excessive all-caps labels
- Oversized pills, unnecessary badges, and excessive rounding
- Decorative data visualization that does not explain real data

The visual hierarchy must prioritize usability and information clarity over decoration.

---

## 2. BRAND

Product name: **EyeParkWise**

Brand concept: AI-powered intelligent parking monitoring and enforcement.

The visual identity should communicate:

- Computer vision
- AI detection
- Parking enforcement
- Surveillance
- Smart-city technology
- Real-time monitoring

Use an eye/vision-inspired logo or icon where appropriate.

Use the universal brand mark at `assets/eyeparkwise-logo.svg` for the logo and as the SVG favicon on every page. Keep it on a transparent background and preserve its aspect ratio; do not redraw or recolor the mark for individual pages.

Primary brand accent: `#FFD21C`

---

## 3. TYPOGRAPHY

Use **SPACE GROTESK**. Space Grotesk must be the PRIMARY font throughout the entire application.

Use Space Grotesk for:

- Page titles
- Headings
- Navigation
- Buttons
- Labels
- Tables
- Statistics
- Forms
- Cards
- Notifications
- Modals
- Data displays
- Body text

Import/use:

```css
font-family: "Space Grotesk", sans-serif;
```

Recommended font weights:

- 400 — normal body text
- 500 — secondary emphasis
- 600 — labels and navigation
- 700 — headings
- 800 — major titles/statistics

Typography should feel modern, geometric, technical, and compact.

Avoid mixing multiple decorative fonts.

Use consistent typography throughout every page.

---

## 4. COLOR SYSTEM

Use the following global color palette.

| Role | Value |
|---|---|
| PRIMARY BACKGROUND | `#080D18` |
| SECONDARY BACKGROUND | `#0C1422` |
| DARK SURFACE | `#121C2D` |
| PANEL | `rgba(16,26,43,0.88)` |
| ELEVATED PANEL | `rgba(18,29,47,0.97)` |
| PANEL BORDER | `rgba(188,202,224,0.10)` |
| DIVIDER | `rgba(188,202,224,0.08)` |
| INPUT BACKGROUND | `rgba(6,11,20,0.72)` |
| PRIMARY TEXT | `#F2F4F7` |
| SECONDARY TEXT | `#A8B1BF` |
| MUTED TEXT | `#778396` |
| PRIMARY ACCENT / BRAND YELLOW | `#FFD21C` |
| ACCENT HOVER | `#FFE05A` |
| SUCCESS | `#56C596` |
| DANGER | `#E87979` |
| WARNING | `#FFD21C` |

INFO: Use a restrained cool gray/white tone rather than introducing bright blue unless specifically required.

---

## 5. PRIMARY ACCENT RULE

`#FFD21C` is the primary EyeParkWise accent.

Use it selectively for:

- Section and card subheadings
- Logo
- Active navigation
- Active tabs
- Primary buttons
- Important statistics
- Detection indicators
- Violation indicators
- Camera alerts
- Important icons
- Focus states
- Selected objects
- Map markers
- Important status information

Do NOT use yellow as a general background.

Yellow should indicate: IMPORTANT, ACTIVE, DETECTED, SELECTED, WARNING, ACTION.

---

## 6. SURFACES

Use restrained, opaque-to-subtle surfaces. Favor clear hierarchy, fine dividers, and quiet depth over glassmorphism. Panels must remain readable and should not depend on blur to separate from the page.

**Standard panel:**

```css
background: rgba(16,26,43,0.88);
border: 1px solid rgba(188,202,224,0.10);
box-shadow: 0 10px 28px rgba(0,0,0,0.14);
```

**Elevated panel:**

```css
background: rgba(18,29,47,0.97);
border: 1px solid rgba(188,202,224,0.12);
```

Reserve elevated panels for content that needs a distinct boundary, such as navigation and dialogs. Do not wrap every statistic, toolbar, and section in a separate floating card.

---

## 7. VISUAL HIERARCHY

Create a clear interface hierarchy rather than making every component look like a floating panel.

Visual hierarchy:

- **LEVEL 0** — Dark navy page background
- **LEVEL 1** — Content regions separated by spacing and dividers
- **LEVEL 2** — Restrained panels for grouped information
- **LEVEL 3** — Dialogs and focused interactive controls
- **LEVEL 4** — Selective yellow highlights and primary actions

This creates depth without excessive shadows.

---

## 8. BACKGROUND

Use `#080D18` as the primary application background, with a restrained gradient toward `#0B1322`. Keep the background quiet: do not apply a repeating technical grid or prominent ambient glow behind normal application content.

The background should support readable operational information rather than imitate a sci-fi control room.

---

## 9. BORDERS AND DIVIDERS

Use thin 1px borders.

```css
/* Panel */
border: 1px solid rgba(188,202,224,0.10);

/* Dividers */
border-color: rgba(188,202,224,0.08);
```

Never use thick borders unless specifically required.

Avoid pure white borders.

---

## 10. BORDER RADIUS

Use moderate corner rounding.

- Large containers: 8–10px
- Cards: 6–9px
- Inputs: 4–6px
- Buttons: 4–6px
- Small controls: 4–6px

Avoid extremely rounded/pill-shaped components unless the component specifically requires it.

The interface should remain technical rather than playful.

---

## 11. SHADOWS

Use soft shadows.

```css
/* Standard */ 0 10px 28px rgba(0,0,0,0.14);
/* Dialog */   0 18px 48px rgba(0,0,0,0.40);
```

Use shadows primarily to establish depth.

Do not make shadows overly visible.

---

## 12. ICONOGRAPHY

Use simple thin-line icons.

Preferred style: Lucide / Lucide-style outline icons.

Characteristics:

- Thin strokes
- Minimal detail
- Geometric
- Modern
- Consistent stroke width
- No filled cartoon icons

Default icon colors:

- Muted: `#778396`
- Active: `#FFD21C`
- Success: `#56C596`
- Danger: `#E87979`

Icons should generally be 14–20px depending on their context.

---

## 13. BUTTONS

**Primary button:**

- Background: `#FFD21C`
- Text: `#101010`
- Border: none
- Border radius: 5–6px
- Font: Space Grotesk
- Font weight: 700
- Avoid glow and decorative shadows.

**Secondary button:**

- Background: `rgba(255,255,255,0.025)`
- Border: `1px solid rgba(188,202,224,0.10)`
- Text: `#F2F4F7`

**Ghost button:**

- Background: transparent
- Border: `1px solid rgba(188,202,224,0.10)`
- Text: `#A8B1BF`

Hover states should be subtle.

Avoid dramatic animations.

---

## 14. INPUTS

Inputs should use clear, solid dark surfaces with restrained borders.

- Background: `rgba(6,11,20,0.72)`
- Border: `1px solid rgba(188,202,224,0.10)`
- Border radius: 5–6px
- Text: `#F2F4F7`
- Placeholder: `#778396`
- Font: Space Grotesk

**Focus state:**

```css
border: 1px solid rgba(255,210,28,0.65);
box-shadow: 0 0 0 2px rgba(255,210,28,0.07);
```

Do not use thick yellow outlines.

---

## 15. CARDS

Use panels only when they clarify related information. Prefer spacing and dividers over a separate card for every component.

Recommended:

```css
background: rgba(16,26,43,0.88);
border: 1px solid rgba(188,202,224,0.10);
border-radius: 8–10px;
box-shadow: 0 10px 28px rgba(0,0,0,0.14);
```

Cards should have:

- Clear hierarchy
- Compact spacing
- Strong headings
- Small supporting labels
- Minimal decoration

---

## 16. DATA VISUALIZATION

Charts and graphs should maintain the EyeParkWise theme.

Use:

- Primary: `#FFD21C`
- Secondary: `#A8B1BF`
- Grid: `rgba(188,202,224,0.06)`
- Positive: `#56C596`
- Negative: `#E87979`

Avoid introducing many colors.

Charts should be legible and explain the underlying data. Use restrained yellow for emphasis without glow effects.

---

## 17. STATUS SYSTEM

- ONLINE / ACTIVE: `#56C596`
- WARNING / DETECTION: `#FFD21C`
- ERROR / CRITICAL: `#E87979`
- INACTIVE: `#778396`

Use small circular indicators where appropriate.

Status indicators should be subtle.

Example: `● System Online` with a 5–7px status dot.

---

## 18. NAVIGATION

Navigation should use the same quiet navy surfaces and clear typography as the rest of the application.

**Active navigation item:**

- Background: `rgba(255,210,28,0.055)`
- Indicator: a thin accent bar or restrained tint
- Icon: `#FFD21C`
- Text: `#F2F4F7`

**Inactive navigation:**

- Text: `#A8B1BF`
- Icon: `#778396`

**Hover:** `rgba(255,255,255,0.05)`

---

## 19. SPACING SYSTEM

Use a consistent spacing system: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px.

Preferred:

- Small gap: 8px
- Normal gap: 12–16px
- Card padding: 16–24px
- Major section spacing: 24–32px
- Page padding: 24–32px
- Large desktop layouts: 32–40px

---

## 20. ANIMATION

Use subtle modern transitions.

Default: `transition: all 180–250ms ease;`

Use animation for:

- Hover
- Focus
- Active states
- Modal opening
- Notifications
- Status indicators
- Loading states

Avoid excessive animation.

The interface should feel responsive but stable.

---

## 21. RESPONSIVE DESIGN

The UI must be responsive.

- **Desktop:** Use spacious multi-column layouts.
- **Tablet:** Reduce spacing and card sizes.
- **Mobile:** Stack cards vertically.

Navigation may collapse into: sidebar drawer, bottom navigation, or compact menu.

Maintain the same colors, typography, surface treatment, icon style, and visual hierarchy.

Do not create a completely different visual design for mobile.

---

## 22. PAGE CONSISTENCY

Every EyeParkWise page must look like it belongs to the SAME APPLICATION.

Maintain consistency for: header, sidebar, navigation, buttons, panels, inputs, tables, dialogs, icons, typography, colors, borders, spacing, and status indicators.

Do not redesign the visual language between pages.

Only the CONTENT and LAYOUT should change depending on the page.

---

## 23. ACCESSIBILITY

Maintain sufficient contrast.

Do not sacrifice readability for decoration or transparency.

Text must remain readable against every surface.

Interactive elements should have:

- Clear hover state
- Clear focus state
- Clear active state
- Appropriate click area

---

## 24. FINAL VISUAL TARGET

The final EyeParkWise interface should communicate a trustworthy parking-operations product through clear information hierarchy, purposeful interactions, and a consistent navy-and-yellow identity. It should feel made for its users, not assembled from sci-fi or generic dashboard patterns.

---

## APPENDIX — Starter CSS tokens (derived from the sections above; the sections above win on any conflict)

```css
:root {
  --bg: #080D18;  --bg-2: #0C1422;  --surface: #121C2D;
  --panel: rgba(16,26,43,0.88);  --panel-raised: rgba(18,29,47,0.97);
  --border: rgba(188,202,224,0.10);  --divider: rgba(188,202,224,0.08);
  --input: rgba(6,11,20,0.72);
  --text: #F2F4F7;  --text-2: #A8B1BF;  --muted: #778396;
  --accent: #FFD21C;  --accent-hover: #FFE05A;
  --success: #56C596;  --danger: #E87979;
}
body {
  font-family: "Space Grotesk", sans-serif;
  background:
    radial-gradient(900px 520px at 85% 0%, rgba(40,58,85,.15), transparent 70%),
    linear-gradient(180deg, #0B1322 0%, var(--bg) 72%);
}
```
