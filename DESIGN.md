---
name: Engineering Casefile — Alejandro Espartal
description: Bilingual full-stack developer portfolio and print-ready CV.
colors:
  paper: "#f5f3ee"
  paper-light: "#fbfaf7"
  ink: "#191b1d"
  graphite: "#505553"
  muted: "#646967"
  line: "#bcbdb7"
  line-soft: "#d7d6cf"
  oxide: "#8c3d2b"
  oxide-soft: "#a6533b"
typography:
  display:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "clamp(54px, 6.7vw, 88px)"
    fontWeight: 500
    lineHeight: 0.99
    letterSpacing: "-0.055em"
  body:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0.035em"
rounded:
  none: "0px"
spacing:
  page-gutter-wide: "40px"
  page-gutter-medium: "28px"
  page-gutter-small: "20px"
  section-gap: "clamp(82px, 10vw, 138px)"
components:
  folio-navigation:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.graphite}"
    height: "68px"
  cv-print-action:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "9px 0"
  copy-email-control:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "33px"
  project-case-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(30px, 4.2vw, 54px) 0"
  experience-record:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.graphite}"
    padding: "24px 0 23px"
  skill-domain:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "19px 0 21px"
  education-item:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "15px 0"
---

# Design System: Engineering Casefile

## Overview

**Creative North Star: "Engineering Casefile"**

The portfolio reads as a concise technical dossier: the candidate's experience is the evidence, and the interface stays quiet enough for the record to lead. Near-white paper, dense ink, measured rules, aligned dates, and restrained oxide annotations create an editorial character without relying on decorative gradients, shadows, or skill meters.

IBM Plex Sans carries identity and readable prose; IBM Plex Mono marks dates, stack labels, and technical metadata. The bilingual single-page layout puts professional experience before case studies, keeps contact actions immediately available, and retains the same hierarchy in the browser's A4 print view.

**Key Characteristics:**
- Paper-and-ink contrast with a restrained oxide accent.
- Editorial rules and document-like records instead of equal-weight dashboard cards.
- Clear distinction between human-readable narrative and monospaced technical labels.
- Responsive navigation and section layouts; print styles remove interactive controls.

## Colors

The palette is neutral and low-chroma; the darker oxide is used for legible interactive and emphasis states.

### Primary
- **Deep Oxide** (`#8c3d2b`): links, active language, timeline markers, and emphasis.
- **Soft Oxide** (`#a6533b`): supporting accent in the selected visual direction.

### Neutral
- **Casefile Paper** (`#f5f3ee`): primary page and navigation background.
- **Light Paper** (`#fbfaf7`): secondary paper surface.
- **Dense Ink** (`#191b1d`): primary text, strong rules, and dark marks.
- **Graphite** (`#505553`): supporting prose and navigation.
- **Muted Graphite** (`#646967`): secondary metadata.
- **Rule** (`#bcbdb7`): structural borders.
- **Soft Rule** (`#d7d6cf`): low-emphasis dividers.

## Typography

- **Display:** IBM Plex Sans, medium weight; responsive 54–88px hero heading with tight leading and tracking.
- **Section headings:** IBM Plex Sans, medium weight; responsive sizing and compact tracking.
- **Body:** IBM Plex Sans, 16px / 1.65 on desktop; 15px on narrow screens.
- **Technical labels:** IBM Plex Mono, generally 10px, uppercase where used for folio metadata; tabular numerals keep dates aligned.
- Self-hosted WOFF2 fonts use `font-display: swap`; Spanish and extended Latin characters are covered.

## Layout

- Center the content in a maximum 1320px page shell. Page gutters step from 40px to 28px and 20px as the viewport narrows.
- The fixed folio navigation is 68px high on desktop and 58px on mobile. Keep its links horizontally scrollable when space is constrained.
- At wide sizes, the hero pairs a large identity column with a compact experience index. Stack these at the 680px breakpoint.
- Use a two-column experience impact grid and project case-study layout on wide screens; collapse to one column on mobile.
- The 900px and 680px max-width breakpoints govern intermediate and narrow layouts. Content sections retain generous vertical separation.
- Print on A4 with 14mm vertical and 15mm horizontal margins; use white backgrounds and avoid splitting individual record blocks.

## Elevation & Depth

The system is intentionally flat: it uses no drop shadows. Hierarchy comes from whitespace, typography, paper/ink contrast, and a small set of one-pixel rules. Preserve those distinctions rather than introducing floating surfaces.

## Shapes

Use square corners (`0px`) for controls and document-like blocks. Separate records with thin horizontal rules; reserve filled surfaces for the dark monogram and the contact panel. Avoid pill shapes and decorative outlines.

## Components

- **Folio navigation:** fixed, paper-colored strip with a bottom rule, compact links, an ES/EN toggle, and a text-led print action. Hide it in print.
- **Hero record:** oversized name and role sit beside a dated Nunsys experience index; social and email actions remain directly reachable.
- **Experience record:** one employer heading, dated role rows, grouped impact blocks, then compact earlier placements.
- **Project case sheet:** each project presents architecture, technical decisions, and stack as an individually paced ruled record.
- **Skill domain:** domain heading and wrapped technical labels share a row on wide screens and stack on mobile.
- **Education and languages:** chronological education rows paired with a compact language list.
- **Contact panel:** high-contrast ink surface with direct email action; convert to white with legible ink for print.
- **Print action and copy control:** unobtrusive text action and a square outlined email-copy button; hide interactive controls in print.

## Do's and Don'ts

### Do:
- **Do** keep paper, ink, graphite, and oxide roles tied to the existing CSS custom properties.
- **Do** use IBM Plex Mono for dates, stack labels, and compact technical metadata.
- **Do** preserve the dossier's rules, aligned dates, and restrained section hierarchy.
- **Do** keep all sections readable in both Spanish and English, including print output.

### Don't:
- **Don't** add gradients, drop shadows, skill-level bars, or rounded dashboard-card styling.
- **Don't** invent project links, client names, outcomes, or skill ratings.
- **Don't** disclose employer names other than Nunsys in portfolio content.
- **Don't** let navigation or copy controls appear in the printed CV.
