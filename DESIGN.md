---
name: Nathan Salman portfolio
description: A midnight-and-cyan portfolio with project cards, made specific by real detail of the work.
colors:
  paper: "#f8fafc"
  sheet: "#ffffff"
  wash: "#eef2f7"
  ink: "#0f172a"
  muted: "#475569"
  line: "#d6dee8"
  control: "#64748b"
  accent: "#155e75"
  accent-strong: "#0e4558"
  accent-ink: "#ffffff"
  danger: "#b91c1c"
  paper-dark: "#030712"
  sheet-dark: "#0c1322"
  wash-dark: "#121b2e"
  ink-dark: "#f1f5f9"
  muted-dark: "#a3b1c6"
  line-dark: "#1f2a3d"
  control-dark: "#6b7a93"
  accent-dark: "#67e8f9"
  accent-strong-dark: "#a5f3fc"
  accent-ink-dark: "#04141a"
  danger-dark: "#fca5a5"
  mark-red: "#b91c1c"
  mark-orange: "#c2410c"
  mark-teal: "#0f766e"
  mark-blue: "#0369a1"
  mark-amber: "#a16207"
  mark-green: "#15803d"
  mark-slate: "#475569"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  display-small:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  page-title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  page-title-small:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.15
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
  lead:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.375
  title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.375
  card-title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.375
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  compact:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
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
  lg: "8px"
  xl: "12px"
  2xl: "16px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "32px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.xl}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent-strong}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "0 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.wash}"
  card:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.2xl}"
    padding: "16px"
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

**Creative North Star: "The night shift record"**

Midnight ground, a two-tone name in cyan and project cards that can be taken in quickly, backed by specifics: technique IDs, event IDs, scores and captures of working software. Dark is the default; light is available.

**Key Characteristics:**
- Projects come straight after the introduction, three across on wide screens.
- One cyan accent for the name, actions and chart marks.
- Solid coloured marks tell projects apart.
- Every picture shows real data or a real screen.
- Content visible on arrival, with no entrance animation.

## Colors

Dark values are the `-dark` tokens, applied through `data-theme="dark"` in `src/index.css`.

### Primary
- **Signal cyan** (accent): the surname, primary buttons, links, focus outline, text selection and chart bars.

### Neutral
- **Ground** (paper), **card** (sheet) and **panel** (wash).
- **Ink** (ink) and **slate** (muted): text and secondary text.
- **Hairline** (line) and **control** (control): dividers and input or button borders.
- **Error red** (danger): form errors only.

### Project marks
The `mark-` colours fill the small icon tile on each project card, behind a white icon. The Microsoft mark keeps its brand colours on a neutral tile.

### Named Rules
**The Token Rule.** Text and surfaces use the Tailwind colour names. Literal hex is limited to project marks and logos.

## Typography

**Display and body:** Schibsted Grotesk. **Identifiers:** JetBrains Mono.

### Hierarchy
- **Display:** the two-line name; display-small on phones.
- **Page title:** case study titles (page-title-small on phones).
- **Headline:** section headings.
- **Title** and **card-title:** role, subsection and project names.
- **Body:** prose capped near 58 to 62 characters.
- **Compact:** card summaries, figures, tables and navigation.
- **Label:** dates, captions and tool lists. Nothing is smaller than this.
- **Identifier:** event IDs and technique IDs.

### Named Rules
**The One Voice Rule.** Cards use the page's own type and colours: no spaced capitals, no extra accent colours.

## Layout

A 74rem page with 20px side padding on phones and 32px from 640px. The project grid is one column on phones, two from 640px and three from 1024px. Other sections put the heading in an 11rem left rail from 768px. The credential cards sit at the top of the page: an 18rem third column beside the portrait from 1280px, otherwise a row under the introduction (stacked on phones). Interactive targets are at least 44px tall.

## Elevation & Depth

Flat. Cards are separated by a hairline and a slightly lighter surface; hover changes the border to the accent. No shadows, glows or gradients.

## Shapes

16px on cards, 12px on buttons and icon tiles, 8px on the logo plate, 4px on inputs and figure panels.

## Components

### Project card
Mark, title and date; role; three lines of summary; three tools with a count of the rest; case study and live links. The whole card opens the case study.

### Credential cards
Compact. Education shows degree, school, GPA (in the accent) and expected date. Certifications lists each with its logo or a check.

### Buttons
Primary is filled cyan; secondary is outlined. Selected toggles take the primary colours plus an underline.

### Inputs
Visible label above, control border, error text below in error red.

### Navigation
Sticky header with name, section links and theme toggle; a labelled menu button below 768px that closes on Escape.

### Project figure
A panel with a caption, drawn from data: flow, bars, threshold, technique list, control list or capture. Used on case study pages.

## Do's and Don'ts

### Do:
- **Do** keep the order the owner set: projects ranked by importance, in one list.
- **Do** keep all roles in one Experience section.
- **Do** draw charts from facts already in the project data.

### Don't:
- **Don't** add glows, gradients, dot grids, typewriter text, stat rows or skill pills.
- **Don't** use heavy animation.
- **Don't** use decorative or generated imagery that could pass for evidence.
