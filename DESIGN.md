---
name: Nathan Salman portfolio
description: Hard-court green, chalk and timber amber, set in a Clarendon slab. Every project shows its own data.
colors:
  paper-dark: "#17382c"
  sheet-dark: "#20483a"
  wash-dark: "#122e24"
  ink-dark: "#f4f3ea"
  muted-dark: "#bccdc0"
  line-dark: "#356050"
  control-dark: "#83a392"
  accent-dark: "#f4b664"
  accent-strong-dark: "#ffd193"
  accent-ink-dark: "#1d1404"
  danger-dark: "#ffb9ab"
  paper: "#f3f6f1"
  sheet: "#e2eadf"
  wash: "#d6e1d4"
  ink: "#10261c"
  muted: "#43594d"
  line: "#bccbbd"
  control: "#5e7567"
  accent: "#864609"
  accent-strong: "#63330a"
  accent-ink: "#ffffff"
  danger: "#a32017"
typography:
  display:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "clamp(3.25rem, 10.4vw, 8.25rem)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.03em"
  section:
    fontFamily: "Besley, Rockwell, Georgia, serif"
    fontSize: "2.75rem"
    fontWeight: 800
  body:
    fontFamily: "Libre Franklin, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  identifier:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontWeight: 700
rounded:
  DEFAULT: "2px"
---

# Design System: Nathan Salman portfolio

## Where the look comes from

- **Green and chalk:** a hard tennis court. Nathan strung 1,500+ rackets, worked seven years at a tennis club, and plays USTA league.
- **Amber:** the timber staircase behind him in his portrait.
- **Besley:** a Clarendon slab, the lettering of club boards and old sports signs.

Dark (court green) is the default. Light is available. Values live in `src/index.css`.

## Rules

- **Tokens only.** No literal colours in components.
- **Amber is scarce.** Surname, primary button, link underlines, and the one thing that matters in each picture (the gap, the worst score, the fifth failed logon).
- **Each project shows its own evidence.** Pictures in `src/components/figures/` are drawn from that project's data or are captures of the real tool. No icons standing in for projects.
- **One toy.** The string bed in the About section is the only playful piece. It moves only when touched, stays still under reduced motion, and is silent until sound is switched on.
- **Flat.** Sections are separated by a change of ground, not by hairlines. No shadows, glows, gradients or rounded cards.
- **Mono is for identifiers.** Event IDs and ATT&CK technique IDs, nothing else.
- **Case studies differ.** Headings belong to the project (`problemTitle`, `solutionTitle`, `detailTitle`), and any part can be left out.
- Running text stays under 80 characters a line (about 52 to 54ch in Libre Franklin).

## What to keep out

These were removed on purpose in December 2026 because they read as machine-made:

- Cyan or neon on near-black; purple or blue gradients.
- An icon in a rounded square beside a title; grids of identical bordered cards.
- Descriptions cut off with an ellipsis, "+2" tag counts, "Case study" with an arrow on every card.
- Skill pills, stat rows, eyebrow labels, status dots.
- Facts strung together with middle dots; em dashes; the same availability line repeated in several sections.
- Logos redrawn by hand.

`npx impeccable detect http://localhost:5173/` checks the mechanical ones. It does not catch layout sameness or stock phrasing, so read the page too.
