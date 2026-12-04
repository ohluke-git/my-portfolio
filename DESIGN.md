---
name: Cyrus Client B. Remolano · Portfolio
description: The Sprint Wall. A developer-leader's planning wall with sticky notes, taped index cards and laptop stickers, in navy marker ink with one marker blue for the CV.
colors:
  wall: "oklch(0.965 0.006 245)"
  board: "oklch(0.995 0.002 245)"
  wall-frame: "oklch(0.84 0.012 245)"
  marker-ink: "oklch(0.27 0.06 262)"
  faded-ink: "oklch(0.47 0.035 258)"
  wall-line: "oklch(0.86 0.014 245)"
  wall-wash: "oklch(0.935 0.01 245)"
  signal: "oklch(0.55 0.2 262)"
  paper: "#ffffff"
  note-build: "oklch(0.89 0.13 92)"
  note-manage: "oklch(0.8 0.12 32)"
  note-lead: "oklch(0.85 0.1 168)"
  note-ink: "oklch(0.27 0.06 262)"
  note-link: "oklch(0.5 0.2 262)"
  wall-night: "oklch(0.2 0.025 262)"
  board-night: "oklch(0.24 0.028 262)"
  wall-frame-night: "oklch(0.34 0.03 262)"
  chalk: "oklch(0.95 0.01 250)"
  faded-chalk: "oklch(0.76 0.025 255)"
  wall-line-night: "oklch(0.35 0.03 262)"
  signal-night: "oklch(0.74 0.14 258)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 8vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.035em"
  figure:
    fontFamily: "Bricolage Grotesque, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontFeature: "tnum"
  headline:
    fontFamily: "Bricolage Grotesque, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bricolage Grotesque, Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.375
    letterSpacing: "-0.025em"
  body-lead:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.25
  meta:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.06em"
    fontFeature: "tnum"
rounded:
  none: "0px"
  card: "6px"
  button: "8px"
  sticker-square: "12px"
  board: "22px"
  sticker: "9999px"
spacing:
  board-frame: "10px"
  wall-gutter: "12px"
  board-pad-sm: "24px"
  board-pad-md: "40px"
  board-pad-lg: "56px"
  section: "96px"
  section-lg: "112px"
components:
  button-cv:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.wall}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "0 24px"
    height: "48px"
  button-cv-hover:
    backgroundColor: "{colors.marker-ink}"
    textColor: "{colors.wall}"
  cv-index-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.note-link}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "20px 24px 16px"
  sticky-note-build:
    backgroundColor: "{colors.note-build}"
    textColor: "{colors.note-ink}"
    rounded: "{rounded.none}"
    padding: "20px 24px"
  sticky-note-manage:
    backgroundColor: "{colors.note-manage}"
    textColor: "{colors.note-ink}"
    rounded: "{rounded.none}"
    padding: "20px 24px"
  sticky-note-lead:
    backgroundColor: "{colors.note-lead}"
    textColor: "{colors.note-ink}"
    rounded: "{rounded.none}"
    padding: "20px 24px"
  index-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.note-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.card}"
    padding: "28px 20px 20px"
  board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.marker-ink}"
    rounded: "{rounded.board}"
    padding: "{spacing.board-pad-lg}"
  status-note:
    backgroundColor: "{colors.note-lead}"
    textColor: "{colors.note-ink}"
    rounded: "{rounded.card}"
    padding: "6px 12px"
  nav-link:
    textColor: "{colors.faded-ink}"
    typography: "{typography.label}"
  nav-link-active:
    textColor: "{colors.marker-ink}"
    typography: "{typography.label}"
---

# Design System: Cyrus Client B. Remolano · Portfolio

## Overview

**Creative North Star: "The Sprint Wall"**

The portfolio is the planning wall a team builds a product on, with its owner presenting in front of it. A cool whiteboard ground sits inside aluminium-framed boards; everything written on it is navy marker ink. Work is pinned to the wall as physical paper: square sticky notes in three role colours, white index cards held by a strip of tape or a coloured map pin, and die-cut laptop stickers for the tech stack in their real brand colours. One marker blue is reserved for the things that matter: the CV, live and selected state, focus, and the few marker strokes drawn on the wall.

Density is that of a working wall, not a gallery: large bold display lettering, generous board padding, and paper set slightly askew so it reads as stuck on by hand. Tilts are small (under 8 degrees on stickers, under 3 on notes, about 1 on cards) and every piece of paper carries a soft contact shadow, never a hard offset one. Dark mode is the same wall at night: the wall and boards go deep navy, the ink turns to chalk, and the paper stays paper.

The world rejects the dark terminal developer portfolio and the logo-grid-plus-cards template. The stack is shown as stickers someone actually stuck on, not as a grid of icons, and skills are never quantified.

**Key Characteristics:**
- Cool whiteboard wall, framed boards with a 10px aluminium border and 22px corners.
- Navy marker ink for all text on the wall; chalk in dark mode.
- Paper (notes, index cards, stickers) keeps its own fixed ink and stays light in both themes.
- Butter, coral and mint notes map one-to-one to Build, Manage and Lead.
- One marker blue, used sparingly and only for the CV, live/selected state, focus and drawn strokes.
- Motion authored once: notes land in layer order, marker strokes draw themselves.

## Colors

A cool, low-chroma blue-grey wall carrying navy ink, lit by three warm-to-cool paper colours and one saturated marker blue.

### Primary
- **Marker Blue** (signal): the CV button, the "available" live dot, the lit outline on notes, proof cards, stickers and project rows when a stack sticker is selected, the active nav underline, the global focus ring and caret, and the two drawn marker strokes (the name underline and the note-to-stack arrow). In dark mode it lifts to **Night Marker Blue** (signal-night) for contrast.

### Secondary
- **Butter Note** (note-build): the Build layer. Also the tape strip on proof cards and the stack readout, and the text selection highlight.
- **Coral Note** (note-manage): the Manage layer.
- **Mint Note** (note-lead): the Lead layer. Also the tape on the CV index card and the project status note.

### Tertiary
- **Paper Link Blue** (note-link): links and the CV label written on paper (CV index card, "Used in" links in the stack readout). Fixed in both themes because paper does not change at night.
- **Brand sticker colours**: each stack sticker carries its technology's real brand fill and ink, stored as data (`config/portfolio.php` stack `color` and `ink`), not as theme tokens.

### Neutral
- **Whiteboard Wall** (wall): the page ground. **Wall at Night** (wall-night) in dark mode.
- **Board White** (board): the surface inside each framed board. **Board at Night** (board-night).
- **Aluminium Frame** (wall-frame): the 10px frame around every board. **Frame at Night** (wall-frame-night).
- **Navy Marker Ink** (marker-ink): all wall text and headings. **Chalk** (chalk) in dark mode.
- **Faded Ink** (faded-ink): secondary text, nav links at rest, captions. **Faded Chalk** (faded-chalk) at night.
- **Wall Line** (wall-line): hairline borders, header rule, project row dividers. **Wall Line at Night** (wall-line-night).
- **Wall Wash** (wall-wash): muted fills and secondary surfaces.
- **Paper** (paper): index cards, proof cards, the stack readout and the 3px die-cut border on stickers.
- **Note Ink** (note-ink): the ink on every piece of paper, in both themes; secondary paper text uses it at 60-75% opacity.

### Named Rules
**The One Marker Rule.** Marker blue belongs to the CV action, live and selected state, focus, and the wall's drawn marker strokes. Ordinary links are marker ink with a 2px underline at 40% opacity that firms to full ink on hover. If a control is not the CV and is not showing state, it is not blue.

**The Paper Stays Paper Rule.** Notes, index cards, proof cards, the status note and stickers keep their light fill and note-ink text in dark mode. Only the wall, boards, frame and wall text change theme.

**The One Colour Per Layer Rule.** Build is butter, Manage is coral, Lead is mint, everywhere a role appears: its note, its proof card pins (a shade deeper), and its lit state. Never mix a role's colour onto another role's content.

## Typography

**Display Font:** Bricolage Grotesque (with Schibsted Grotesk, system sans fallback)
**Body Font:** Schibsted Grotesk (with ui-sans-serif, system-ui)
**Label/Mono Font:** JetBrains Mono, for dates, periods and counters only

**Character:** Heavy, slightly quirky marker lettering over a sturdy newsroom grotesk. The display face does the shouting in bold and extra bold with tight tracking; the body face stays calm and readable.

### Hierarchy
- **Display** (800, clamp(3.5rem, 8vw, 6rem), 0.88): the name on the wall, once per page.
- **Figure** (800, 3.75rem, 1, tabular): the large numbers on proof cards.
- **Headline** (700, 2.25-3rem, 1, -0.025em): section headings and board headings, and the role notes (800, 3rem) on Home.
- **Title** (700, 1.5-1.875rem, snug): the one-line role statement and the CV index card label.
- **Body** (400, 1rem-1.125rem, 1.625): intros and proof text, held to about 36rem (max-w-xl).
- **Label** (500-600, 0.875rem): nav links, link actions, role captions on notes.
- **Meta** (400, 0.75rem, 0.06em, tabular, mono): dates and periods only.

### Named Rules
**The Bold Lettering Rule.** Every display heading on portfolio pages is set bold (700) or heavier with negative tracking; the `.portfolio-theme .font-serif` rule maps the legacy serif slot onto Bricolage Grotesque at 700 and -0.025em. Light display weights do not exist on the wall.

**The Mono Is For Time Rule.** JetBrains Mono appears only for dates, periods and counters, never for headings, labels or decoration.

## Layout

The wall is a page-wide ground with framed boards placed on it. Boards cap at 80rem (max-w-7xl) with a 12-24px wall gutter (px-3 to px-6) so the frame and wall stay visible at the edges; inner padding steps 24px / 40px / 56px across breakpoints. Content that is not on a board (proof cards, role columns, testimonials) sits directly on the wall at the same max width. Sections are separated by 96px (112px at md and up) of wall.

The Home board uses a 12-column grid at md: lettering and CTAs take 6-7 columns, the sticker slab 3-4, and the cutout portrait stands in front of the board's bottom-right edge, overlapping the frame at lg. On mobile everything stacks in reading order: name, role, CTAs, notes, portrait, stickers. Proof cards run 1 / 2 / 4 columns; role columns run 1 / 3.

The sticky header sits on the wall at 95% opacity with a light blur and a single wall-line rule, capped at 72rem (max-w-6xl).

## Elevation & Depth

Depth is physical: paper sits on the wall and casts a soft, slightly offset contact shadow. Boards and the wall are flat; only paper is lifted. There are no hard offset shadows and no glows.

### Shadow Vocabulary
- **Paper** (`box-shadow: 0 1px 1px oklch(0.2 0.04 262 / 0.08), 0 14px 22px -14px oklch(0.2 0.06 262 / 0.5)`): at rest on every note, card, sticker and the status note.
- **Paper lifted** (`box-shadow: 0 2px 2px oklch(0.2 0.04 262 / 0.08), 0 26px 34px -18px oklch(0.2 0.06 262 / 0.55)`): paper being handled, on hover and on the selected sticker, paired with a 4-6px upward translate.

### Named Rules
**The Only Paper Lifts Rule.** Shadows belong to paper. Boards, the header and wall content get depth from the frame and hairlines, never from shadow.

## Shapes

Paper is cut, not rounded: sticky notes and the CV index card have square corners, proof cards and the status note have a barely-there 6px corner. Stickers are die-cut pills, with every third one a 12px rounded square, all wearing a 3px white border. Boards have 22px corners inside a 10px aluminium frame. Tape strips are plain translucent rectangles (butter or mint at 70-80%) turned a few degrees; map pins are 14px circles in a deeper shade of their role colour with a white ring. The only rounded control is the CV button at 8px.

Tilt is part of the shape language: each paper element is set with a small fixed tilt through a `--tilt` angle, alternating direction so neighbours never align.

## Components

### Buttons
Confident and singular: there is one button that matters.
- **Shape:** gently rounded (8px).
- **CV button:** marker blue fill with wall-coloured text, 48px tall with 24px side padding ("View CV" plus a faded "PDF" and an up-right arrow); compact 44px "CV" in the header.
- **Hover / Focus:** lifts 2px and the fill turns to marker ink; focus is the global 2px marker-blue outline at 3px offset.
- **CV index card:** the Home and closing-board variant. A white square-cornered card, tilted -2 degrees, with a mint tape strip, the label in paper link blue at title size. On hover it straightens, lifts 4px and takes the lifted shadow.

### Links
- **Ordinary link:** marker ink, 2px underline at 40% opacity, 6px offset; underline firms to full ink on hover. Secondary links ("All projects", "Contact form") are faded ink without underline, turning to full ink on hover, with an arrow that nudges 2px.

### Cards / Containers
- **Board:** board white inside a 10px aluminium frame, 22px corners, 24-56px padding. Hosts the hero wall, the projects list and the closing call to action.
- **Index card / proof card:** paper fill, note ink, 6px corners, paper shadow, tape strip centred on the top edge or a role-coloured pin at the top left. Proof cards carry a figure, the claim, and a dashed note-ink rule above the source and a mono date.
- **Lit state:** when a stack sticker is selected, the notes, proof cards and project rows that use it take a 2-3px marker-blue outline offset 4-12px; notes also scale to 1.04.

### Chips (stack stickers)
- **Style:** the technology's brand fill and ink, masked logo plus name in bold, 3px white die-cut border, paper shadow, fixed alternating tilt. Three sizes (48px / 40px / 36px tall) so the core stack reads first.
- **State:** hover lifts 4px with the lifted shadow; pressed scales to 0.95; selected (aria-pressed) lifts 6px, scales to 1.05 and takes a 2px marker-blue outline. A taped paper readout beside the slab names the role and links to where it was used.

### Navigation
- **Style:** label-size faded-ink links spaced 32px apart; the name on the left in display lettering.
- **Active:** full ink with a 2px marker-blue underline (selected state).
- **Mobile:** a right-hand sheet with large display-lettering links divided by wall lines, the CV button and the theme toggle pinned to the bottom.

### Sticky Note (signature)
Square paper in its role colour with note ink, display lettering at 800 for the role and a short caption. Lands on the wall with a small turn and settles at its tilt. On Home the three notes sit at the board's bottom left in Build, Manage, Lead order and link down to their proof columns.

### Status Note (signature)
A small mint note, tilted -1 degree, with a navy dot and the project's stage. Stages the project has moved past stay visible struck through at 60% ink, the way a revised note stays on the wall.

### Motion
Authored once. Paper lands with `note-land` (0.7s, cubic-bezier(0.16, 1, 0.3, 1)) from 10px above, 5 degrees further turned and 3% larger, staggered in layer order: notes from 150ms, stickers from 600ms, proof cards from 900ms. Marker strokes draw with `marker-draw` (1.1s, cubic-bezier(0.65, 0, 0.35, 1), after 0.35s; the note-to-stack arrow after 1.1s). Under reduced motion both are removed and the finished wall shows immediately; the live dot stops pulsing.

## Do's and Don'ts

### Do:
- **Do** keep marker blue to the CV action, live and selected state, focus, and the wall's drawn marker strokes.
- **Do** give ordinary links marker ink with a 2px underline at 40% opacity that firms on hover.
- **Do** keep paper (notes, index cards, proof cards, stickers, the status note) light with note ink in both themes.
- **Do** colour every appearance of a role by its layer: Build butter, Manage coral, Lead mint.
- **Do** set display headings in Bricolage Grotesque at 700 or heavier with negative tracking.
- **Do** give every paper element a small fixed tilt and the paper shadow; use the lifted shadow only while it is being handled or selected.
- **Do** put boards inside the 10px aluminium frame with 22px corners.
- **Do** show the finished wall under reduced motion.

### Don't:
- **Don't** quantify skills: no percentages, bars, stars or ratings on the stack.
- **Don't** use marker blue for ordinary links, hover tints, decorative icons or fills.
- **Don't** switch paper to a dark fill or light ink in dark mode.
- **Don't** mix role colours or introduce a fourth note colour for a role.
- **Don't** use hard offset shadows or glows; paper casts a soft contact shadow only.
- **Don't** shadow boards, the header or wall text.
- **Don't** use JetBrains Mono for anything but dates, periods and counters.
- **Don't** add motion beyond the landing notes and the drawn marker strokes.
