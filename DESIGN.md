---
name: Raul de Maio — AI, agents and data
description: A bilingual portfolio with a responsive point field and translucent reading panels
colors:
  bg: "#f4f3ee"
  surface: "#fffefa"
  ink: "#262e30"
  muted: "#596361"
  accent: "#0f665f"
  warm: "#914436"
  line: "#c8ceca"
  soft: "#e6e9e2"
  dark-bg: "#131c23"
  dark-surface: "#1d2932"
  dark-ink: "#e3e9e9"
  dark-muted: "#b0bec4"
  dark-accent: "#9bccbf"
  dark-warm: "#e7ae98"
  dark-line: "#51616a"
  dark-soft: "#2a3b44"
typography:
  display:
    fontFamily: "SourceSerif, serif"
    fontSize: "3rem"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-.025em"
  headline:
    fontFamily: "SourceSerif, serif"
    fontSize: "2.5rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-.025em"
  title:
    fontFamily: "SourceSerif, serif"
    fontSize: "1.75rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-.025em"
  body:
    fontFamily: "SourceSans, sans-serif"
    fontSize: "1.125rem"
    lineHeight: 1.6
  label:
    fontFamily: "SourceSans, sans-serif"
    fontSize: "0.9375rem"
rounded:
  utility: "8px"
  option: "5px"
spacing:
  small: "12px"
  group: "24px"
  section: "48px"
components:
  reader:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    width: "1100px"
  contact-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    padding: "12px 24px"
  contact-primary-hover:
    backgroundColor: "{colors.warm}"
    textColor: "{colors.surface}"
  utility:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.utility}"
  theme-option-selected:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.accent}"
    rounded: "{rounded.option}"
---

# Design System — Raul de Maio

## Overview

The homepage introduces Raul’s work in AI, agents and data and offers four clear destinations. The animated circles respond as the visitor explores. Reading pages use the same visual language, with a denser surface behind professional experience, projects and contact information.

- Mineral and graphite surfaces, editorial serif headings, and restrained teal and rust accents.
- Native links and disclosures keep the content available without JavaScript.
- English and Italian share the same components, hierarchy and interaction.

## Colors

The frontmatter records the light and dark values applied in `@style.css`. The neutral ground, reading surface and text colors carry the layout. Teal marks primary actions, selected options and selected words in headings. Rust marks hover and keyboard focus on links and draws attention to a phrase in the opening. The soft neutral fills the selected theme option. Rules use the line color to group content and keep the field visible.

## Typography

Source Serif 4 gives headlines and destination names their editorial character. Source Sans 3 handles paragraphs, navigation and control labels. Both are served locally.

- **Display.** The home title scales from 3rem to 4.5rem on desktop, with a 2rem to 3rem range on narrow screens.
- **Headline.** Reading page titles scale from 2.5rem to 3.75rem.
- **Title.** Role headings scale from 1.75rem to 2.5rem and use the lower size on mobile.
- **Body and label.** Body text is 1.125rem at 1.6 line height. Navigation and supporting labels use the smaller sans-serif role.

## Layout

Home and reader panels share an 1100px maximum width. Home destinations form four columns on wide screens, two columns down to 761px and one below that. The homepage puts the statement about data and agent governance after the destinations. It uses two columns on desktop and a single column on mobile.

Reader navigation stays at the top and wraps below 620px. Role and project anchors use the navigation height plus a margin to stay visible. The experience timeline lists roles newest first. The projects index uses native links to stable anchors. Contact uses two columns when space permits and puts LinkedIn first in the content order.

## Elevation & Depth

Tonal layering creates depth. The home panel mixes 66% of the ground color with transparency. The reader panel uses 88% of the surface color. The circles move on a separate canvas behind both. The shared reading surface uses flat borders and no blur or shadow.

## Shapes

Reading panels and filled actions have square corners. Circles and outline icons are recurring forms. The language and theme controls share an 8px outer radius. Theme options use the smaller 5px radius inside the border.

## Components

The shared markup lives in `@src/components.cjs`. Page compositions live in `@src/templates.cjs`. The Impeccable sidecar `@.impeccable/design.json` contains standalone examples.

- **Destinations and outline icons.** Home labels each link with a destination name, a short description and a decorative outline icon. Contact reuses the same icon set to distinguish code, writing, projects and professional experience. The icon can lift slightly on hover or focus.
- **Reading intro and disclosures.** The shared intro contains one page heading and its lead, with an optional note. Native details carry supplementary role evidence, education and project context. Several can stay open at once.
- **Primary contact.** The filled LinkedIn link uses the accent color, a visible label and a decorative icon. Hover and focus switch the fill to rust. Supporting destinations use text links.
- **Theme and language.** Three labelled native radio options select Light, Dark or Auto in one control. The selected option is filled, and Auto tracks the system scheme. A native link with a globe and destination language code opens the matching localized page. It preserves recognized anchors when scripts run.
- **Point field.** The home field gathers near a destination on hover or keyboard focus. A short outward pulse leads into a page on pointer selection. The animation stops when the user pauses, requests reduced motion or hides the page. Links and reading order stay independent of the canvas.

## Do's and Don'ts

### Do

- Use the shared panel, component markup and color roles across both languages.
- Keep text stationary, preserve visible focus, and keep essential content in server-delivered HTML.
- Keep employer work and personal projects distinct. Preserve the anonymity of the economic relationships topic.

### Don't

- Add role filters, dotted connections between competencies or ornamental counters.
- Add a new palette for each page.
- Hide essential project or career claims entirely behind disclosures.
