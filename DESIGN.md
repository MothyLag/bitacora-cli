---
name: Bitácora
description: Contexto versionado para agentes de código, contado como una regata de spinnakers.
colors:
  sky: "#7FD4F0"
  sea: "#0A5CA8"
  calm: "#EEF8FD"
  ink: "#0E1A2B"
  muted: "#33506B"
  on-sea-muted: "#D3ECFB"
  white: "#FFFFFF"
  orange: "#FF6A2B"
  orange-deep: "#B8441A"
  sun: "#FFC93C"
  rose: "#FF7BB5"
  sky-chip: "#8ED8F2"
  mint: "#5FD3B0"
  kelp-tint: "#CFF5E7"
  kelp-deep: "#0B4D3A"
  code-ink: "#E6F2FA"
  code-dim: "#8DB0C9"
  code-ok: "#9FF0CF"
  sky-night: "#0B1E38"
  sea-night: "#06345F"
  calm-night: "#0C2340"
  ink-night: "#EAF4FB"
  muted-night: "#A9C6DC"
  card-night: "#10294A"
  code-bg-night: "#061427"
typography:
  display:
    fontFamily: "Recursive, ui-rounded, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5.4vw, 4.75rem)"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.03em"
    fontVariation: "'CASL' 1, 'MONO' 0"
  headline:
    fontFamily: "Recursive, ui-rounded, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.25rem)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.02em"
    fontVariation: "'CASL' 1, 'MONO' 0"
  title:
    fontFamily: "Recursive, ui-rounded, Segoe UI, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.05
    fontVariation: "'CASL' 1, 'MONO' 0"
  lede:
    fontFamily: "Recursive, ui-rounded, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.5vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.5
    fontVariation: "'CASL' 0.25, 'MONO' 0"
  body:
    fontFamily: "Recursive, ui-rounded, Segoe UI, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'CASL' 0.25, 'MONO' 0"
  label:
    fontFamily: "Recursive, ui-rounded, Segoe UI, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 800
    lineHeight: 1.5
    fontVariation: "'CASL' 0.25, 'MONO' 0"
  code:
    fontFamily: "Recursive, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'MONO' 1, 'CASL' 0.6"
  numeral:
    fontFamily: "Recursive, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "1.15rem"
    fontWeight: 900
    lineHeight: 1
    fontFeature: "'tnum' 1"
    fontVariation: "'MONO' 1, 'CASL' 1"
rounded:
  soft: "1rem"
  card: "1.25rem"
  well: "1.4rem"
  panel: "2rem"
  sail: "2.5rem"
  pill: "99px"
  disc: "50%"
spacing:
  gutter: "clamp(1rem, 4vw, 3rem)"
  wrap: "76rem"
  section: "clamp(4rem, 9vw, 7.5rem)"
  stack-lg: "clamp(2rem, 4vw, 3.25rem)"
  stack-md: "1rem"
  stack-sm: "0.5rem"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    rounded: "{rounded.sail}"
    padding: "0.95rem 2rem 1rem 1.6rem"
  button-sticker:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sun}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.5rem"
  button-sticker-hover:
    backgroundColor: "{colors.sea}"
    textColor: "{colors.white}"
  link-pill:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 1rem"
  link-pill-hover:
    backgroundColor: "{colors.sea}"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.85rem"
  badge-on:
    backgroundColor: "{colors.kelp-tint}"
    textColor: "{colors.kelp-deep}"
    rounded: "{rounded.pill}"
    padding: "0.12rem 0.65rem"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "1rem 1.25rem"
  code-block:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.code-ink}"
    typography: "{typography.code}"
    rounded: "{rounded.card}"
    padding: "1.25rem 0.75rem 1.25rem 1.35rem"
  oneliner:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.code}"
    rounded: "{rounded.well}"
    padding: "0.9rem 0.5rem 0.9rem 1.2rem"
  step-number:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    typography: "{typography.numeral}"
    rounded: "{rounded.disc}"
    size: "2.6rem"
---

# Design System: Bitácora

## Overview

**Creative North Star: "La Regata de Spinnakers"**

Every agent session is a sailboat with the context version it pinned painted on its spinnaker; publishing launches a new boat and never moves the others. The system draws that literally: a pale sky meets a cobalt sea at a full-bleed horizon, round striped spinnakers in sun, rose and white carry version numbers in white discs, and everything tactile is outlined in marine ink like a sticker sheet. It is cheerful, chunky and flat, a toy regatta rather than a terminal window.

Density is generous. Bands alternate sky, calm water and open sea, each edge cut by flat scalloped waves, and the page reads as one continuous voyage downward. Depth comes from color bands and ink outlines, never from blur or glass. One rounded variable family (Recursive) does everything, dialed casual for voice and monospace for code and numerals. Night mode is the same regatta at night: the sky goes deep navy, the sea goes midnight cobalt, and the light pills invert.

Confirmed rejections from the direction: the dark hero with a terminal window, and the grid of feature cards.

**Key Characteristics:**
- Full-bleed sky over sea, horizon at roughly a third of the first viewport.
- Flat scalloped wave edges between every band; no soft gradients, no glass.
- Ink outlines (2 to 7px) on every tactile and illustrated element.
- Version numbers set in tabular monospace inside white discs.
- One family, Recursive, moved along its CASL and MONO axes.
- Orange belongs to the download action alone.

## Colors

A bright, saturated nautical palette: two blues for the world, one marine ink for every line, a confetti of flag colors, and a single orange held back for the main action.

### Primary
- **Señal Naranja** (orange): the fill of the primary download pill and nothing else. Its toy-base shadow is **Naranja Quemado** (orange-deep). As a thin state signal it also appears on link-hover underlines, the focus ring inside calm bands, and native `accent-color`.

### Secondary
- **Mar Cobalto** (sea): the open-sea bands, the race water, hover fill for ink pills, and the sail number ink. In night mode it becomes **Mar de Medianoche** (sea-night).
- **Cielo Celeste** (sky): the hero sky, the race panel, and the closing band. In night mode it becomes **Cielo Nocturno** (sky-night).

### Tertiary
- **Sol de Spinnaker** (sun): the system's highlighter. The yellow behind the hero's highlighted word, the focus ring on blue, step and note numbers, tick marks, copy-button hover, tooltip fill, the sticker text, `::selection`.
- **Rosa Bandera** (rose), **Celeste Banderín** (sky-chip) and **Menta** (mint): flag fills for spinnaker stripes, buoys, pennant medals and small keys. Mint doubles as the copied-success state; rose as the copy-failed state.
- **Kelp** (kelp-tint on kelp-deep): the "available" badge only.

### Neutral
- **Tinta Marina** (ink): all text on light grounds, every outline, every hull stroke, the ink pills, the footer, and the code background in light mode. In night mode text becomes **Espuma** (ink-night).
- **Agua Calma** (calm): the quiet reading bands and page background; night: calm-night.
- **Gris Profundo** (muted): secondary text on calm; night: muted-night.
- **Bruma** (on-sea-muted): secondary text on sea bands (night value `#BFDDF1`).
- **Blanco Vela** (white): sail discs, hulls, chips, cards, the oneliner well. Cards become card-night in night mode.
- **Terminal** (code-ink, code-dim, code-ok): code text, comments and success output on the ink code ground (night ground: code-bg-night).
- **Línea**: hairline dividers are ink at 14% (`rgb(14 26 43 / .14)`), espuma at 16% in night mode.

### Named Rules
**The One Orange Rule.** Orange as a fill exists on one element per screen: the primary download pill. Everything else that wants emphasis uses sun or ink.

**The Ink Outline Rule.** Any filled shape that sits on sky or sea (pills, chips, discs, buoys, sails, hulls, cards) carries an ink stroke. Unoutlined color floats; outlined color is a sticker.

**The Sun Signal Rule.** Sun is the attention color: focus, highlight, numbering, confirmation marks. It is never body text and never a large background field.

## Typography

**Display Font:** Recursive (with ui-rounded, Segoe UI, system-ui)
**Body Font:** Recursive at low casualness
**Label/Mono Font:** Recursive with MONO 1 (with ui-monospace, SFMono-Regular, Menlo)

**Character:** One self-hosted variable family carries the whole voice. Headings run fully casual and very heavy, so they read round and buoyant; body runs a quarter-casual for calm legibility; code and numerals switch on the monospace axis so `bita` and `1.0.0` share the headline's rounded DNA.

### Hierarchy
- **Display** (900, clamp 2.6 to 4.75rem, 0.98): the hero headline only, max 16ch, balanced.
- **Headline** (900, clamp 2 to 3.25rem, 1.05): section titles; larger feature variants reach 3.6rem (why) and 4.75rem (closing).
- **Title** (800, 1.25rem, 1.05): sub-headings; step titles scale up to 1.75rem, accordion summaries sit at 1.15rem.
- **Lede** (400, clamp 1.1 to 1.25rem, 1.5): hero and section introductions, max about 42rem.
- **Body** (400, 1.0625rem, 1.6): running text, `text-wrap: pretty`, about 30 to 42rem measures.
- **Label** (700 to 800, 0.75 to 0.98rem): nav links, chips, badges, table heads, captions. Sentence case, never tracked uppercase.
- **Code** (MONO 1, CASL 0.6, 0.875rem, 1.6): code blocks, inline code at 0.92em on a 9% currentColor tint.
- **Numeral** (MONO 1, CASL 1, 900, tabular): sail numbers, step and buoy numbers, version digits.

### Named Rules
**The Casual Dial Rule.** Voice is set on the CASL axis, not by switching fonts: 1 for headings, brand and buttons; 0.25 for body; 0.6 for code. Adding a second family breaks the world.

**The Painted Number Rule.** Every version number is monospace, tabular, weight 800 to 900, so versions line up like numbers painted on sails.

## Layout

A single centered column (76rem max) with a fluid gutter (clamp 1 to 3rem), inside full-bleed color bands. Sections breathe at clamp 4 to 7.5rem block padding. Inside bands, layouts are asymmetric two-column grids (1.1fr / 0.9fr, 1.15fr / 1fr) or even multi-column rows (four buoys, three pennants) that collapse to one column; there are no card grids.

The hero is a sky band holding nav and headline, then a sea band holding lede, actions and oneliner on the left. The large spinnaker straddles the horizon on the right, its sail in the sky and hull in the water, with a smaller far fleet behind it.

Responsive steps: 52rem hides optional nav links and stacks the two-column grids; 56rem stacks the hero art under the copy, halves the buoy row and drops the far fleet; 60rem turns margin-anchored code notes into a plain list and adds gentle scroll-snap per quick-start step; 30 to 40rem drops the remaining multi-column rows to one.

## Elevation & Depth

The world is flat. Depth comes from stacked color bands (sky over sea over calm), wave edges that let one band overlap the next, and art that crosses a band boundary. There is exactly one shadow in the system, and it belongs to the primary action.

### Shadow Vocabulary
- **Toy Base** (`box-shadow: 0 7px 0 #B8441A, 0 17px 22px -8px rgb(6 30 60 / .45)`): the solid, offset base under the orange download pill, with a soft contact pool beneath it. It grows to 9px on hover and compresses to 2px on press, so the pill moves like a plastic toy button.

### Named Rules
**The One Toy Rule.** Only the primary action stands on a solid base. Other pills, chips and cards stay flat and get their weight from the ink outline.

**The Flat Water Rule.** Gradients are drawing tools, not lighting: hard-stop radial circles draw the scalloped waves and hard-stop repeating stripes paint the buoys. No soft blends, no blur, no backdrop-filter.

## Shapes

Round and chunky. Interactive elements are full pills (99px) or circles; containers use generous corners (1rem soft insets, 1.25rem cards and code, 1.4rem oneliner well, 2rem race panel, 2.5rem primary pill). Borders are thick ink: 3px on cards, pills and panels, 2px on chips and captions, 4px on buoy rings.

Recurring silhouettes: the scalloped wave edge (circles 0.95rem radius on a 2.6rem period, 1.15rem tall) on the top and bottom of every sea band; the round spinnaker with white number disc; the striped buoy ring; the triangular pennant (clip-path) for pillars; dashed lines for courses, wakes and pending items.

## Components

### Buttons
Tactile, toy-like, unmistakable.
- **Primary, "the sail pill":** orange fill, ink text, 3px ink border, 2.5rem radius, padding 0.95rem 2rem 1rem 1.6rem, a heavy casual label with download icon and a smaller detected-platform line beneath. Stands on the Toy Base shadow. Hover lifts 2px and deepens the base; press sinks 5px; focus is a 4px sun ring offset 4px. Transitions use 0.18s expo-out.
- **Sticker pill:** ink fill with sun text, 3px ink border, full pill, padding 0.8rem 1.5rem, 1.2rem weight 800, often holding inline code (`$ bita`). Hover turns sea with white text; press scales to 0.97. Night mode inverts to sun fill with ink text.
- **Link pill:** small ink pill with white text (padding 0.35rem 1rem) for row-level download links; hover goes sea. The nav GitHub pill is the same shape and inverts to white in night mode.

### Chips
- **Style:** white fill, ink text, 2px ink border, full pill, padding 0.3rem 0.85rem, weight 700; an optional small rose key pill inside.
- **Badges:** "available" is kelp tint with kelp-deep text and a solid 2px border; "soon" is transparent with a 2px dashed border in muted.

### Cards / Containers
- **Corner Style:** 1.25rem.
- **Background:** white (card-night in night mode), header rows in calm tint.
- **Shadow Strategy:** none; see Elevation.
- **Border:** 3px ink in light mode; on sea bands, near-white; in night mode, a translucent espuma line.
- **Internal Padding:** 1rem 1.25rem for accordion summaries, 0.85rem 1.1rem table cells.
- **Accordions** open with a sun disc chevron outlined in ink that rotates from -90deg to 0, and animate height with `interpolate-size`.

### Inputs / Fields
- **Oneliner well:** a white, ink-bordered 1.4rem well holding the install command in monospace, with a round copy button at its end. It stays light in both modes.
- **Copy button:** 2.4rem circle; sun on hover, mint with a check on success, rose on failure. A sun tooltip pill reports the result.

### Navigation
Brand mark (small sun spinnaker on a white hull) plus the casual-900 wordmark on the left; 700-weight text links with an underline on hover; the GitHub link as an ink pill on the right. Below 52rem the optional links hide and the nav stays in one row.

### Code Blocks
Ink ground (code-bg-night at night) with code-ink text, 1.25rem radius, monospace 0.875rem. Prompt marks in sun, success output in code-ok, comments in code-dim. Annotated lines get a faint sun wash and a numbered sun disc, tied by a dashed leader to notes in the margin.

### Spinnaker (signature)
The world's emblem and data mark. A round sail with vertical sun, rose and white stripes (or a flag-color body with a white or sun center panel), a 7px ink outline, a white disc carrying the version number in Painted Number type, a mast and a white hull with a 6px ink stroke. On load, boats bob three times (1.6s, staggered) and then stop. In the race panel, publishing a version sails a new boat in from the right with foam ripples while existing boats stay put. All motion is disabled under `prefers-reduced-motion`.

### Buoys and Pennants (signature)
Process steps are striped buoy rings (5.2rem, flag-color and white stripes, 4px ink ring, white core, monospace number) linked by a dashed course line. Pillars hang as triangular pennants in flag colors carrying a single stroke icon.

## Do's and Don'ts

### Do:
- **Do** keep sky over sea at full bleed and cut every sea band with the scalloped wave edge.
- **Do** outline every filled shape on sky or sea in ink (2 to 7px).
- **Do** use orange only for the primary download pill, which stands on the Toy Base shadow.
- **Do** set every version number in tabular monospace, weight 800 to 900, ideally in a white disc.
- **Do** use sun for focus rings on blue grounds and orange for focus rings on calm grounds.
- **Do** ship both modes: night is deep navy sky and midnight sea, with light pills inverting.
- **Do** stop all ambient motion after a few cycles and disable it under reduced motion.

### Don't:
- **Don't** add a second font family; move Recursive's CASL and MONO axes instead.
- **Don't** use soft gradients, blur, glass or backdrop-filter; hard-stop gradients only for drawing waves and stripes.
- **Don't** give any element besides the primary action a solid offset shadow.
- **Don't** build a dark hero around a terminal window or lay content out as a grid of feature cards.
- **Don't** use orange as a decorative or illustration fill.
