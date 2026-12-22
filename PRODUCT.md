# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Security hiring managers and engineers reviewing a candidate for cybersecurity internship or full-time roles starting Summer or Fall 2027. They want to judge how the work was actually done, then decide whether to make contact.

## Product Purpose

Nathan Salman's personal portfolio. Success is a security team reading the work, trusting it, and getting in touch (resume, email, LinkedIn or the contact form).

## Positioning

Detection work leads: 15+ production detection rules at Velera (phishing in Proofpoint, unauthorized VPN use in Rapid7 InsightIDR, data loss prevention), 10 to 30 alerts investigated a week, and rules mapped to MITRE ATT&CK. Projects are ordered by the owner's view of importance and relevance: one list with the Microsoft-sponsored compliance capstone first and Windows monitoring last.

## Operating Context

Reviewers arrive from a resume, application, LinkedIn or GitHub, on desktop or phone. They may read one case study in depth or scan the home page only.

## Capabilities and Constraints

- Home page with about, projects, experience, skills and contact; one case study per project, reached from the home page. Each case study has its own link (`#pentest`, `#homesphere-erm`), so Back and shared links work.
- Eight projects. Content lives in `src/data/portfolioData.jsx`; new project items are appended there.
- React, Vite, Tailwind CSS 3, framer-motion, lucide-react. Deployed on Vercel.
- Contact form posts to the existing Formspree endpoint. The resume is `public/nathan-salman-resume.pdf`.
- Dark and light modes, with the choice remembered. Dark is the default.

## Brand Commitments

- Name: Nathan Salman. Existing portrait (`public/nathan.webp`). First-person voice.
- Chosen by the owner: dark by default, two-tone name, projects visible without much scrolling, and nothing that looks generic or machine-made. In December 2026 the owner asked for a more personal, unique design with every common AI-design tell removed; then turned down a green palette and asked for sleek, clean and simple. `DESIGN.md` is the answer to that and awaits sign-off. The previous look (midnight and cyan, bordered cards) is on `main` at `5b2e227`.
- Education and certifications sit at the top of the home page. Security+ links to its Credly badge. All roles stay in one Experience section.
- Avoid heavy animation.

## Evidence on Hand

The resume PDF in `public/` is the source of truth. Where the site and the resume overlap, the resume wins.

- Velera information security internship, June to August 2026.
- CompTIA Security+ (May 2026); Purdue and Simplilearn cybersecurity certificate (August 2025).
- B.S. Informatics, University of Washington, expected March 2027; GPA 3.86.
- Microsoft-sponsored compliance capstone: assessments of EU regulations went from months to days in tests. The 80% gap-detection accuracy comes from earlier project notes and is not on the resume.
- Racket stringer for the UW men's tennis team, 2026 (told to us by the owner; not on the resume).
- Eight project write-ups; real TradeForge and HomeSphere screenshots in `public/screenshots/`; live links for both.
- No screenshots, rule samples, logs or report excerpts exist for the other projects or the internship. Do not fabricate them.

## Product Principles

- Show how the detection and security work was done before listing tools.
- Every claim traces to the evidence above. Illustrations are labeled as illustrations.
- A reviewer can find role, certification, strongest proof and contact quickly.
- Course, club, simulated and sandbox work is named as such.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast, keyboard use, labeled controls, reduced motion.

## Writing

First person, plain verbs, sentence case. Name the tool, the number or the thing that happened. Leave out "AI-powered", "leverage", "foster", "actively looking", "passionate", trailing "to improve..." clauses, em dashes and middle dots. Say a thing once.
