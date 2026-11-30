---
name: Nathan Salman portfolio
description: A conventional candidate page made specific by real detail of the work.
colors:
  paper: "#ffffff"
  wash: "#f1f3f4"
  ink: "#15171a"
  muted: "#4b535c"
  line: "#d5dade"
  control: "#727b85"
  accent: "#84461c"
  accent-strong: "#653413"
  accent-ink: "#ffffff"
  danger: "#a1241b"
  paper-dark: "#131518"
  wash-dark: "#1d2024"
  ink-dark: "#eceef0"
  muted-dark: "#b0b8c1"
  line-dark: "#333940"
  control-dark: "#7d8691"
  accent-dark: "#e2a870"
  accent-strong-dark: "#f0c398"
  accent-ink-dark: "#1b1007"
  danger-dark: "#ffa399"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  display-small:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  page-title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.375
  compact:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.375
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.375
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  identifier:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
rounded:
  DEFAULT: "4px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "48px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.DEFAULT}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent-strong}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.DEFAULT}"
    padding: "0 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.wash}"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.DEFAULT}"
    padding: "10px 12px"
  figure-panel:
    backgroundColor: "{colors.wash}"
    rounded: "{rounded.DEFAULT}"
    padding: "16px"
---

# Design System: Nathan Salman portfolio

## Overview

**Creative North Star: "The working record"**

A familiar single-column portfolio that earns attention through specifics: real event IDs, technique IDs, scores and captures of working software. Calm, dense enough to scan, and quiet about itself. The palette comes from the portrait: shirt ink, steel rails and the atrium's timber.

**Key Characteristics:**
- Conventional order and navigation.
- Hairline rules instead of cards.
- One accent, used for actions and chart marks.
- Every picture shows real data or a real screen.
- Content visible on arrival, with no entrance animation.

## Colors

A cool neutral ground with one timber-brown accent. Dark mode swaps each token for its `-dark` value through `data-theme="dark"` in `src/index.css`.

### Primary
- **Timber** (accent): primary buttons, links, focus outline, text selection and chart bars. `accent-strong` is its hover.

### Neutral
- **Cool paper** (paper) and **steel wash** (wash): page ground and figure panels.
- **Shirt ink** (ink): text and the heavy rule under a project group.
- **Slate** (muted): dates, roles, captions and tool lists.
- **Hairline** (line): dividers. **Rail steel** (control): input, button and table-head borders.
- **Signal red** (danger): form errors only.

### Named Rules
**The Token Rule.** Components use the Tailwind colour names, never literal hex. The one exception is the Microsoft mark, which keeps its brand colours.

## Typography

**Display and body:** Schibsted Grotesk. **Identifiers:** JetBrains Mono.

### Hierarchy
- **Display:** the name on the home page; display-small on phones, for the name and case study titles.
- **Page title:** case study titles from 768px.
- **Headline:** section and project-group headings.
- **Lead:** the headline result of a case study.
- **Title:** role, project and subsection names.
- **Body:** prose capped near 58 to 62 characters.
- **Compact:** figures, tables and navigation.
- **Label:** dates, captions and tool lists. Nothing is smaller than this.
- **Identifier:** Windows event IDs and ATT&CK IDs.

### Named Rules
**The No Eyebrow Rule.** No small label sits above a heading.
**The Proportional Figures Rule.** Decimals use proportional figures; tabular figures open gaps around the point in this face.

## Layout

A 70rem page with 20px side padding on phones and 32px from 640px. From 768px, sections put the heading in an 11rem left rail that stays in view. From 1024px, a project places text beside a 20rem figure; below that the figure follows the summary. Interactive targets are at least 44px tall.

## Elevation & Depth

Flat. Depth comes from hairlines and the wash tint. There are no shadows or gradients.

## Shapes

4px corners throughout. No pills, no circles except list markers.

## Components

### Buttons
Primary is filled timber; secondary is outlined in rail steel. Selected toggles take the primary colours plus an underline so selection survives forced-colour modes.

### Links
Underlined, in timber, with a 44px hit area.

### Inputs
Visible label above, rail-steel border, error text below in signal red.

### Navigation
Sticky header with name, section links and theme toggle; a labelled menu button below 768px that closes on Escape.

### Project figure
A wash panel with a caption below, drawn from data: flow, bars, threshold, technique list, control list or capture. Add a project's figure in `src/data/portfolioData.jsx`.

## Do's and Don'ts

### Do:
- **Do** draw charts and diagrams from facts already in the project data, and say when spacing or values are illustrative.
- **Do** keep one view of each process.
- **Do** record where a new image came from.

### Don't:
- **Don't** add glows, gradients, dot grids, typewriter text, stat rows or skill pills.
- **Don't** style a result or status like a button.
- **Don't** use heavy animation or oversized editorial type.
- **Don't** use decorative or generated imagery that could pass for evidence.
