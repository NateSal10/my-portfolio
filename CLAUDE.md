# My Portfolio Architecture Guide

## Project Overview
A personal portfolio (React 19, Vite, Tailwind CSS 3) for cybersecurity hiring teams. Read `PRODUCT.md` for audience and facts, and `DESIGN.md` before changing anything visual.

## Where things live
- **Content:** `src/data/portfolioData.jsx` (`PROJECTS`, `EXPERIENCE`, `SKILLS_DATA`, navigation) and `src/data/profile.js` (identity, about, education, contact). Do not hardcode project items in components; append them to the data arrays.
- **Case study notes:** `src/data/caseStudyPresentation.js`.
- **New project:** give it a unique `id` and `title`; add `figure` and the case study fields as you have them, and place its `id` in `PROJECT_ORDER` (ranked by the owner's view of importance; ask before reordering).
- **Components:** `src/components/`, with case study pieces in `case-study/` and project charts in `figures/`.
- **Colour and type tokens:** CSS variables in `src/index.css`, mapped in `tailwind.config.js`.

## Design direction
The previous glassmorphism and gradient style was replaced in November 2026 by a dark-by-default blend: two-tone name, project cards three across, credential cards, one Experience section. Follow `DESIGN.md`: no glows, gradients, pill walls or entrance animation. `framer-motion` is still listed in `package.json` but is not used.

## Checks
`npm run lint` and `npm run build`. There is no test framework.
