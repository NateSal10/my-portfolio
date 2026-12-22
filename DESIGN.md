---
name: Nathan Salman portfolio
description: Neutral black and white, one typeface, one accent used only inside project pictures.
colors:
  paper-dark: "#161616"
  sheet-dark: "#212120"
  wash-dark: "#2d2d2c"
  ink-dark: "#f3f3f1"
  muted-dark: "#a5a5a1"
  line-dark: "#363635"
  control-dark: "#7f7f7b"
  accent-dark: "#e3a55b"
  accent-ink-dark: "#1b1206"
  danger-dark: "#ffb4a9"
  paper: "#ffffff"
  sheet: "#f3f3f2"
  wash: "#e9e9e7"
  ink: "#171717"
  muted: "#61615f"
  line: "#dededb"
  control: "#82827f"
  accent: "#a35a0c"
  accent-ink: "#ffffff"
  danger: "#b3261e"
typography:
  display:
    fontFamily: "Libre Franklin, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 8vw, 6rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  section:
    fontFamily: "Libre Franklin, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
  body:
    fontFamily: "Libre Franklin, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  DEFAULT: "2px"
---

# Design System: Nathan Salman portfolio

## The look

Sleek, clean and simple, in the owner's words (December 2026, after turning down a green version). The page itself is black, white and grey. Colour comes from the portrait, the project captures, and one amber taken from the timber in the portrait.

Dark is the default. Light is available. Values live in `src/index.css`.

## Rules

- **Tokens only.** No literal colours in components.
- **Amber means "look here".** It marks the one thing that matters inside a project picture (the gap, the worst score, the fifth failed logon). Never on buttons, links, headings or backgrounds.
- **Each project shows its own evidence.** Pictures in `src/components/figures/` are drawn from that project's data or are captures of the real tool. No icons standing in for projects.
- **One playful piece.** The string bed in the About section. It moves only when touched and stays still under reduced motion.
- **Flat.** One ground colour, sections separated by space. No bands, hairline dividers, shadows, glows, gradients or rounded cards.
- **One typeface.** Libre Franklin at 400, 500 and 600. No monospace.
- **Case studies differ.** Headings belong to the project (`problemTitle`, `solutionTitle`, `detailTitle`), and any part can be left out.
- Running text stays under 80 characters a line (about 52 to 54ch in Libre Franklin).

## What to keep out

These were removed on purpose in December 2026 because they read as machine-made:

- Cyan or neon on near-black; purple or blue gradients; court green.
- An icon in a rounded square beside a title; grids of identical bordered cards.
- Descriptions cut off with an ellipsis, "+2" tag counts, "Case study" with an arrow on every card.
- Skill pills, stat rows, eyebrow labels, status dots.
- Facts strung together with middle dots; em dashes; the same availability line repeated in several sections.
- Logos redrawn by hand.

`npx impeccable detect http://localhost:5173/` checks the mechanical ones. It does not catch layout sameness or stock phrasing, so read the page too.
