# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Security hiring managers and engineers reviewing a candidate for cybersecurity internship or full-time roles starting Summer or Fall 2027. They want to judge how the work was actually done, then decide whether to make contact.

## Product Purpose

Nathan Salman's personal portfolio. Success is a security team reading the work, trusting it, and getting in touch (resume, email, LinkedIn or the contact form).

## Positioning

Detection work leads: 15+ new detection rules in Rapid7 InsightIDR during a security internship at Velera, daily alert triage across SIEM, EDR and email security tools, and detections mapped to MITRE ATT&CK. Projects are ordered by the owner's view of importance and relevance: one list with the Microsoft-sponsored compliance capstone first and Windows monitoring last.

## Operating Context

Reviewers arrive from a resume, application, LinkedIn or GitHub, on desktop or phone. They may read one case study in depth or scan the home page only.

## Capabilities and Constraints

- Home page with about, projects, experience, skills and contact; one case study per project, reached from the home page. Case studies have no shareable URL today.
- Seven projects. Content lives in `src/data/portfolioData.jsx` and `src/data/caseStudyPresentation.js`; new project items are appended there.
- React, Vite, Tailwind CSS 3, framer-motion, lucide-react. Deployed on Vercel.
- Contact form posts to the existing Formspree endpoint. Resume is an external Google Docs link.
- Dark and light modes, with the choice remembered. Dark is the default.

## Brand Commitments

- Name: Nathan Salman. Existing portrait (`public/nathan.webp`). First-person voice.
- Chosen by the owner: a blend of the earlier dark look (two-tone name, project cards visible without much scrolling) with the readable redesign, carefully executed so it does not look generic or machine-made.
- Education and certifications appear as cards with the CompTIA mark, at the top of the home page. All roles stay in one Experience section.
- Avoid heavy animation.

## Evidence on Hand

- Velera information security internship, June to August 2026.
- CompTIA Security+ (May 2026); Purdue / Simplilearn cybersecurity certificate (August 2025).
- B.S. Informatics, University of Washington, expected June 2027; GPA 3.86.
- Microsoft-sponsored compliance capstone: 80% accuracy in automated gap detection.
- Seven project write-ups; four real TradeForge screenshots in `public/screenshots/`; live links for TradeForge and the HomeSphere risk tool.
- No screenshots, rule samples, logs or report excerpts exist for the other projects or the internship. Do not fabricate them.

## Product Principles

- Show how the detection and security work was done before listing tools.
- Every claim traces to the evidence above. Illustrations are labeled as illustrations.
- A reviewer can find role, certification, strongest proof and contact quickly.
- Course, club, simulated and sandbox work is named as such.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast, keyboard use, labeled controls, reduced motion.
