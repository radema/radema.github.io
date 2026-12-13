---
name: Raul de Maio — AI, agents and data
description: Personal portfolio with a shared animated field and three translucent readers
colors:
  bg: "#f4f3ee"
  surface: "#fffefa"
  ink: "#262e30"
  muted: "#596361"
  accent: "#0f665f"
  warm: "#914436"
  line: "#c8ceca"
  dark-bg: "#131c23"
  dark-surface: "#1d2932"
  dark-ink: "#e3e9e9"
  dark-muted: "#b0bec4"
  dark-accent: "#9bccbf"
  dark-warm: "#e7ae98"
  dark-line: "#51616a"
typography:
  display:
    fontFamily: "SourceSerif, serif"
    fontSize: "clamp(2.5rem,4.7vw,4.5rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-.025em"
  headline:
    fontFamily: "SourceSerif, serif"
    fontSize: "clamp(2.5rem,4.5vw,3.75rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-.025em"
  title:
    fontFamily: "SourceSerif, serif"
    fontSize: "1.875rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-.025em"
  body:
    fontFamily: "SourceSans, sans-serif"
    fontSize: "1.125rem"
    lineHeight: 1.6
  label:
    fontFamily: "SourceSans, sans-serif"
    fontSize: ".9375rem"
spacing:
  small: "12px"
  group: "24px"
  section: "48px"
components:
  reader:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  contact-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    padding: "12px 24px"
---

# Design record

## Overview

The portfolio balances hands-on AI, agents and data with strategy, advisory conversations, adoption and delivery. It avoids self-appointed leader labels. Home introduces four named destinations. Experience, Projects and Contact share one animated field language and reading surface. This record defines the shared behaviour and presentation of the static site.

## Colors

The frontmatter tokens are normative. Mineral and graphite provide the shared light/dark ground. Teal marks actions and selected words; rust adds restrained emphasis. The same palette applies across Home, Experience, Projects and Contact; no section-specific palette is introduced.

## Typography

Use local Source Serif 4 for headings and Source Sans 3 for reading text. The homepage opening uses the display role above; on narrow screens CSS reduces it to `clamp(2rem, 7.8vw, 3rem)` at 1.15 line height. Base body text is 1.125rem/1.6. General page headings use `clamp(2.25rem, 4.2vw, 4rem)`; Experience intro headings override to `clamp(2.5rem, 4.5vw, 3.75rem)`. Career chapter headings use `clamp(1.75rem, 2.7vw, 2.5rem)`, becoming 1.75rem on mobile. Experience summaries use 1.25rem/1.55, then 1.125rem below 1100px and 1.0625rem below 760px. Role labels use 1.125rem, then 1rem on mobile.

## Layout

Home has four destinations and a decorative moving circle field. Its main panel is at most 1100px wide and 66% opaque; destinations become two columns at 1000px and below, then one column at 760px and below.

Experience, Projects and Contact use the same fixed viewport-sized field behind a maximum-1100px reading panel with 88% surface opacity. The canvas is a sibling outside the panel. Experience uses normal document scrolling, five newest-first roles, stationary career points and native multi-open disclosures. Four roles have static competency labels; Sapienza has no forced market theme. Projects contains six approved personal projects and uses native page scrolling and disclosures. The public route is `/projects/`. Project anchors support direct links, and the homepage maps the original project fragments to the new URLs. Contact uses the same shared field and motion control; its section background is transparent, its height follows content, and LinkedIn is the priority action.

## Elevation & Depth

The composition uses no blur or added panel shadow. The field shows through the translucent reading panels. The stronger reader opacity keeps long-form content readable. Mineral/graphite surfaces and rules carry depth without section-specific colors.

## Shapes

Reading panels and document content use square corners. The circle field and coordinated outline icons are the recurring geometric forms. No reusable radius scale is declared.

## Components

Homepage destinations are named links with outline icons. The theme control groups three icon buttons for Light, Dark and Auto. Native radio inputs provide keyboard selection. Auto follows the current operating system preference. Reader navigation uses regular links; the removed competency-theme toolbar/filter and dotted role connections do not return. Role and project detail uses native disclosures that can remain open together. The same motion control and stored preference serve all pages. The animation loop stops when paused, when the operating system requests reduced motion, and when the page is hidden. Contact leads with a filled LinkedIn action, followed by supporting destinations.

## Do's and Don'ts

### Do
- Preserve approved CV and project facts in their correct contexts.
- Keep personal projects separate from employment and the anonymous economic topic unlinked to an employer.
- Preserve the shared field, panel opacities, local fonts and common palette.

### Don't
- Add competency-theme filtering, dotted role connections or a self-appointed leader label.
- Treat a local commit as authorization to push, merge, deploy or publish.
- Treat the contrast bound or Chromium checks as device certification.

## Language, links and motion

English and Italian use the same components. The language link is a native destination and preserves project or role anchors when scripts are available. Warm text marks hover and keyboard focus. Contact pairs each link with an outline icon from the home navigation family. Icons move briefly on hover or focus only when the operating system allows motion. Project and career anchors use an underline to identify the destination.

On the home page, the point field gathers near a destination on pointer hover or keyboard focus. An outward pulse on mouse selection leads into the reading page. The field stays still when paused or when reduced motion is enabled. The language switch pairs a globe with the destination language code.
