---
version: alpha
name: INUGSC
description: The design system for inugsc.org, the International Undergraduate Surgical Conference. A photography-led site built from full-width bands in the manner of Apple's product pages, set in a classical serif. Bands alternate deep navy, navy, light blue-grey and white, and the change of colour is the only divider. Libre Baskerville carries every heading and Assistant carries everything you read. One light-blue accent, softly rounded buttons and panels, square photographs, no shadows, no gradients, and motion only on scroll.

colors:
  primary: "#1d1d5f"
  primary-deep: "#0e0e33"
  secondary: "#1d12b2"
  tertiary: "#8fd0f5"
  neutral: "#f6f6f6"
  surface-band: "#e1e8f0"
  surface-white: "#ffffff"
  ink: "#14142f"
  on-dark: "#ffffff"
  on-dark-muted: "rgba(255, 255, 255, 0.72)"
  scrim: "rgba(10, 12, 48, 0.62)"
  hairline-light: "rgba(29, 29, 95, 0.18)"
  hairline-dark: "rgba(255, 255, 255, 0.24)"
  map-base: "#d3d8e8"

typography:
  display-date:
    fontFamily: Libre Baskerville
    fontSize: 5.6rem
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: 0.01em
  display-xl:
    fontFamily: Libre Baskerville
    fontSize: 4.8rem
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: 0.01em
  figure:
    fontFamily: Libre Baskerville
    fontSize: 4.5rem
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.01em
  accent-italic:
    fontFamily: Libre Baskerville
    fontSize: 3.8rem
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: 0em
  headline-lg:
    fontFamily: Libre Baskerville
    fontSize: 2.9rem
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: 0.01em
  headline-md:
    fontFamily: Libre Baskerville
    fontSize: 2.75rem
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: 0.01em
  headline-sm:
    fontFamily: Libre Baskerville
    fontSize: 2.4rem
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.01em
  quote-italic:
    fontFamily: Libre Baskerville
    fontSize: 2rem
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0em
  title:
    fontFamily: Libre Baskerville
    fontSize: 1.5rem
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0.01em
  eyebrow-italic:
    fontFamily: Libre Baskerville
    fontSize: 1.15rem
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0.03em
  lockup:
    fontFamily: Libre Baskerville
    fontSize: 1rem
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: 0.07em
  lead:
    fontFamily: Assistant
    fontSize: 1.45rem
    fontWeight: 300
    lineHeight: 1.45
    letterSpacing: 0.02em
  body-lg:
    fontFamily: Assistant
    fontSize: 1.125rem
    fontWeight: 300
    lineHeight: 1.65
  body-md:
    fontFamily: Assistant
    fontSize: 1.0625rem
    fontWeight: 300
    lineHeight: 1.6
  label:
    fontFamily: Assistant
    fontSize: 1rem
    fontWeight: 600
    lineHeight: 1.4
  link:
    fontFamily: Assistant
    fontSize: 1rem
    fontWeight: 500
    lineHeight: 1.4
  button:
    fontFamily: Assistant
    fontSize: 1rem
    fontWeight: 600
    lineHeight: 1
  nav:
    fontFamily: Assistant
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1
  caption:
    fontFamily: Assistant
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.45
  label-sm:
    fontFamily: Assistant
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.2

rounded:
  none: 0px
  sm: 2px
  button: 10px
  panel: 12px
  seal: 9999px

spacing:
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  xxl: 4rem
  section: 6rem
  section-mobile: 3rem
  gutter: 4rem
  gutter-laptop: 3rem
  gutter-small-laptop: 2.5rem
  gutter-mobile: 1.5rem
  measure-panel: 32rem
  measure-reading: 36rem
  measure-centred: 44rem

components:
  site-header:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-dark}"
    typography: "{typography.nav}"
    padding: 0 3rem
    height: 7.5rem
  site-header-condensed:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-dark}"
    height: 4.75rem
  lockup:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-dark}"
    typography: "{typography.lockup}"
  hero:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-dark}"
    typography: "{typography.display-date}"
    padding: 0 5rem 5.5rem
  hero-eyebrow:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-dark}"
    typography: "{typography.eyebrow-italic}"
  hero-venue:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-dark}"
    typography: "{typography.lead}"
  hero-scrim:
    backgroundColor: "{colors.scrim}"
  band-deep:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-dark}"
    padding: "{spacing.section}"
  band-navy:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-dark}"
    padding: "{spacing.section}"
  band-light:
    backgroundColor: "{colors.surface-band}"
    textColor: "{colors.secondary}"
    padding: "{spacing.section}"
  band-white:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.secondary}"
    padding: "{spacing.section}"
  band-page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.secondary}"
    padding: "{spacing.section}"
  supporting-text-on-dark:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-dark-muted}"
    typography: "{typography.body-md}"
  button-on-dark:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: 0.95rem 1.6rem
  button-on-dark-hover:
    backgroundColor: "{colors.surface-band}"
    textColor: "{colors.ink}"
  button-on-light:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: 0.95rem 1.6rem
  button-on-light-hover:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-dark}"
  text-link-on-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-dark}"
    typography: "{typography.link}"
  text-link-on-light:
    backgroundColor: "{colors.surface-band}"
    textColor: "{colors.secondary}"
    typography: "{typography.link}"
  accent-line:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.tertiary}"
    typography: "{typography.accent-italic}"
  theme-line:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-dark}"
    typography: "{typography.accent-italic}"
  details-term:
    backgroundColor: "{colors.surface-band}"
    textColor: "{colors.secondary}"
    typography: "{typography.label}"
  details-value:
    backgroundColor: "{colors.surface-band}"
    textColor: "{colors.secondary}"
    typography: "{typography.body-md}"
  numbers-band:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-dark}"
    typography: "{typography.figure}"
    padding: "{spacing.section}"
  numbers-label:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-dark-muted}"
    typography: "{typography.body-md}"
  numbers-divider:
    backgroundColor: "{colors.hairline-dark}"
    width: 1px
  quote:
    backgroundColor: "{colors.surface-band}"
    textColor: "{colors.secondary}"
    typography: "{typography.quote-italic}"
  quote-attribution:
    backgroundColor: "{colors.surface-band}"
    textColor: "{colors.secondary}"
    typography: "{typography.label}"
  welcome-letter:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink}"
    typography: "{typography.body-lg}"
  welcome-signature:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.title}"
  speaker-name:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.primary}"
    typography: "{typography.title}"
  speaker-role:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
  timeline-year:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.figure}"
  timeline-entry:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
  divider-light:
    backgroundColor: "{colors.hairline-light}"
    height: 1px
  photo:
    rounded: "{rounded.none}"
  year-seal:
    rounded: "{rounded.seal}"
    size: 183px
  sponsor-wall:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink}"
    typography: "{typography.headline-lg}"
  map-dot:
    backgroundColor: "{colors.map-base}"
  map-dot-lit:
    backgroundColor: "{colors.secondary}"
  map-dot-active:
    backgroundColor: "{colors.primary}"
  map-label:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-dark}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.sm}"
    padding: 0.45rem 0.75rem
  numbers-source:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-dark-muted}"
    typography: "{typography.caption}"
  form-field:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 0.85rem 1rem
    height: 3rem
  caption:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
  site-footer:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.secondary}"
    typography: "{typography.caption}"
    padding: "{spacing.xl}"
---

# INUGSC design system

The rules every page of inugsc.org follows. Read this before changing the site, whether you are next year's committee or an AI tool, so the site stays one consistent thing. The block above holds the exact values; the sections below say how to use them. The file follows Google's DESIGN.md format, so `npx @google/design.md lint DESIGN.md` checks it.

## Overview

The site serves three readers at once: students deciding whether to come, from the UK and abroad; surgeons and academics deciding whether to speak; and organisations deciding whether to sponsor. It should feel like the conference on its best morning: calm, assured, international, and serious about surgery without being stiff.

The look draws on three sources.

- **Apple's product pages** give the page grammar. Full-width bands are stacked edge to edge with one idea in each. Photography comes first and the interface recedes. There is a single accent, and a change of background colour does the work that borders, boxes and cards do on other sites.
- **Editorial serif sites** give the voice: a classical serif for everything you look at (Libre Baskerville, the face of the INUGSC lockup) and a quiet sans for everything you read (Assistant).
- **Olympiad sites such as IChO's** give the content model: welcome messages, a theme line, a band of numbers, a sense of the host city, and a record of past meetings.

**Key characteristics**

- Edge to edge on desktop. No side margins, no centred page container, no gaps between bands.
- Five surfaces: deep navy, navy, light blue-grey, white and page grey. Neighbouring bands always differ, and the colour change is the divider.
- Libre Baskerville at weight 400 for every heading and never bold, with italic kept for short accents. Assistant 300 for reading and 600 for labels.
- One accent, the light blue of the phoenix, for at most one phrase per section and only on navy.
- One solid button per view. Every other action is an underlined text link.
- Corners: 10px on buttons, 12px on the few detail panels, 2px on fields and labels, none on bands, photographs and portraits. No shadows, gradients, glows or frosted glass.
- Real INUGSC photographs only, one per band, drifting gently as you scroll.
- Every movement is driven by scrolling and has a still version for visitors who reduce motion.

## Colours

Navy and white do most of the work. The light blue-grey band carries practical information, and the accent appears rarely enough to be noticed.

| Name | Token | Value | Use |
|---|---|---|---|
| Navy | `primary` | `#1d1d5f` | Header, split-section text panels, solid buttons on light surfaces, names and years on light surfaces |
| Deep navy | `primary-deep` | `#0e0e33` | Cinematic bands: the first view, speakers and workshops, the numbers band, inner-page title bands |
| Blue text | `secondary` | `#1d12b2` | Headings and short copy on light surfaces, lit countries on the delegate map |
| Phoenix blue | `tertiary` | `#8fd0f5` | The accent. One phrase per section ("New for 2027", "Submissions open soon."), on navy or deep navy only |
| Page grey | `neutral` | `#f6f6f6` | The resting canvas, long reading, the footer |
| Light blue-grey | `surface-band` | `#e1e8f0` | Date and venue, details, quotes, the row of year seals |
| White | `surface-white` | `#ffffff` | The delegate map, speakers, the sponsor wall, form fields, the solid button on dark |
| Ink | `ink` | `#14142f` | Long reading on light surfaces, sponsor headings, text on the white button, form input |
| White on dark | `on-dark` | `#ffffff` | All text on navy and deep navy |
| Muted white | `on-dark-muted` | 72% white | Supporting lines on dark bands |
| Scrim | `scrim` | `rgba(10, 12, 48, 0.62)` | The flat navy layer between a photograph and the type on it |
| Hairlines | `hairline-light`, `hairline-dark` | 18% navy, 24% white | 1px rules between list rows and between figures |
| Map base | `map-base` | `#d3d8e8` | Unlit dots on the delegate map |

**How colour is used**

- **Text on dark** is white. Supporting lines can drop to 72% white, never lower.
- **Text on light** is blue text for headings and short copy (up to about three paragraphs). Anything longer, such as welcome messages and past-meeting entries, is set in ink, because a page of saturated blue is tiring to read. The sponsor wall is also set in ink, so the greyscale logos sit in a neutral frame.
- **The accent** never appears on a light surface, where it fails contrast at 1.7:1. It is never a button colour, never a background and never a border.
- **Photographs** carry the only other colour on the page. When type sits on a photograph, the scrim goes between them, flat and even. Never use a gradient scrim.
- **Indigo** `#210790` was the old site's panel and button colour. It is retired; use navy instead.
- **No gradients**, in backgrounds, scrims, text or buttons.

**Contrast (WCAG 2)**

| Pair | Ratio |
|---|---|
| White on deep navy | 18.6:1 |
| White on navy | 15.1:1 |
| Ink on white | 17.9:1 |
| Navy on light blue-grey | 12.2:1 |
| Phoenix blue on deep navy | 11.1:1 |
| Blue text on light blue-grey | 9.5:1 |
| Muted white on navy | 8.4:1 |
| White on the scrim, over a pure white photo highlight | 5.4:1 |
| Phoenix blue on white (never used) | 1.7:1 |

## Typography

Serif for what you look at, sans for what you read.

- **Display:** Libre Baskerville, self-hosted in `font/` under the SIL Open Font Licence (400, 500, 600 and 400 italic). Fallback: `Georgia, serif`. It matches the Canva lockup.
- **Text:** Assistant, a variable font from 200 to 800, self-hosted in `font/`. Fallback: `"Helvetica Neue", Arial, sans-serif`.

| Token | Desktop size | Responsive size | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|---|
| `display-date` | 5.6rem | `clamp(2.8rem, 5.4vw, 5.6rem)` | 400 | 1.05 | 0.01em | The date in the first view, always the largest thing on the page |
| `display-xl` | 4.8rem | `clamp(2.4rem, 5.4vw, 4.8rem)` | 400 | 1.05 | 0.01em | Single-word cinematic headings ("Speakers"), inner-page titles |
| `figure` | 4.5rem | `clamp(2.8rem, 6vw, 4.5rem)` | 400 | 1 | 0.01em | The numbers band, years on the past-meetings page |
| `accent-italic` | 3.8rem, italic | `clamp(2rem, 4.8vw, 3.8rem)` | 400 | 1.1 | 0 | The one accent phrase, the theme line |
| `headline-lg` | 2.9rem | `clamp(2rem, 3.3vw, 2.9rem)` | 400 | 1.15 | 0.01em | Centred band headings ("Delegates from 16 countries", "Previous sponsors") |
| `headline-md` | 2.75rem | `clamp(2rem, 3.1vw, 2.75rem)` | 400 | 1.15 | 0.01em | Split-panel headings ("Partner with us") |
| `headline-sm` | 2.4rem | `clamp(1.8rem, 2.6vw, 2.4rem)` | 400 | 1.2 | 0.01em | Sub-section headings ("Contact") |
| `quote-italic` | 2rem, italic | `clamp(1.5rem, 2.6vw, 2rem)` | 400 | 1.35 | 0 | Testimonials and pull quotes |
| `title` | 1.5rem | fixed | 400 | 1.25 | 0.01em | Speaker names, workshop titles, signatures, entry titles |
| `eyebrow-italic` | 1.15rem, italic | fixed | 400 | 1.3 | 0.03em | The line above the date ("16th Anniversary") |
| `lockup` | 1rem | 0.86rem below 1180px, 0.74rem below 1000px | 500 | 1.45 | 0.07em | The header lockup only |
| `lead` | 1.45rem | `clamp(1.1rem, 1.7vw, 1.45rem)` | 300 | 1.45 | 0.02em | The venue line in the first view, panel subtitles |
| `body-lg` | 1.125rem | fixed | 300 | 1.65 | 0 | Welcome messages and other long reading |
| `body-md` | 1.0625rem | fixed | 300 | 1.6 | 0 | Default paragraph |
| `label` | 1rem | fixed | 600 | 1.4 | 0 | Terms in details lists, attributions |
| `link` | 1rem | fixed | 500 | 1.4 | 0 | Text links |
| `button` | 1rem | fixed | 600 | 1 | 0 | The solid button |
| `nav` | 1.0625rem | 1rem below 1340px, 0.92rem below 1180px, 1.1rem in the phone menu | 400 | 1 | 0 | Header links |
| `caption` | 0.875rem | fixed | 400 | 1.45 | 0 | Photo captions, the footer, fine print |

**Principles**

- Never set a paragraph in Libre Baskerville or a heading in Assistant.
- All display type is weight 400. Emphasis comes from size and space, not weight. In Libre Baskerville, weight 500 appears only in the lockup and 600 is not used.
- Italic is an accent for one short line at a time: the eyebrow, the accent phrase, the theme line and quotes.
- Tracking at display sizes is slightly open (0.01 to 0.03em), which suits a serif. The lockup alone uses 0.07em. Never use negative tracking or tracked capitals.
- Use sentence case everywhere, including buttons, navigation and headings.
- Body copy is 17px (1.0625rem), a pixel above the web default, following Apple's reading pace. Running text is weight 300 and inline emphasis is 500.
- Keep lines short. Panel text stops at `measure-panel` (32rem), long reading at `measure-reading` (36rem) and centred text at `measure-centred` (44rem).
- Statistics are set in Libre Baskerville, including the plus in "500+".

## Layout

**Bands**

- The page is a vertical stack of full-width bands with no gaps between them. There is no page container and no side margin on desktop. Content sits inside each band, within the band's own gutter.
- Each band holds one idea and takes one of three forms:
  - **Cinematic:** deep navy, centred, with generous vertical space. Used for the first view, speakers and workshops, and the numbers band.
  - **Split:** a text panel beside a photograph that drifts as you scroll. The text panel is a solid band colour; the photo fills its half to the edge of the screen.
  - **Content:** a centred heading above a grid or list, such as the delegate map, speakers or sponsors.
- Neighbouring bands never share a background. If two light sections must sit together, make one light blue-grey and the other white or page grey.
- When something needs emphasis, change the band before adding anything else, such as a border, a box or a second button.

**Alignment**

Every page hangs from two kinds of line.

- **The gutter lines:** one vertical line on the left and one on the right, `gutter` in from each edge. The header's seal, the first view's text, every split panel's text, every text band's heading, the numbers band and the footer start on the left line. The header's last link (or the phone menu's lines) ends on the right line.
- **The centre line:** only a few bands centre their content: speakers and workshops, the delegate map, the year seals and the sponsor wall. Their headings, paragraphs and rows sit on the page's centre.
- Everything else, including the numbers band and the first view, stays on the left gutter. Don't centre a section just for symmetry; L found a fully centred page felt forced.
- The second column of a text band starts exactly where the photos of split sections start (44% across), so text and photos share one more vertical line.
- Never nudge something by eye. If it looks off, check it against these lines, and against the visible edges of images (a logo with blank space inside its file will look off-centre even when its box is centred).

**Spacing**

- The base unit is 8px. Use the `spacing` tokens rather than new values.
- Bands use `section` (6rem) vertically and `gutter` horizontally: 4rem above 1340px, `gutter-laptop` (3rem) from 1181 to 1340px, `gutter-small-laptop` (2.5rem) from 1001 to 1180px, and `gutter-mobile` (1.5rem) at 1000px and below, where bands drop to `section-mobile` (3rem) vertically. In CSS this is one variable, `--gutter`, reset at each breakpoint, so the header and the bands always move together.
- Cinematic bands measure in screen height instead: 18vh above, 20vh below and 14vh between items on desktop, and 14vh, 16vh and 10vh on phones.
- Inside panels, leave 0.8rem from heading to text, 1.6rem below a subtitle, and 1rem between paragraphs.

**Header**

- The header is fixed to the top and full width. It is always one solid colour: that of the section directly beneath it, with white text on the navies and navy text on the light bands. Over photographs it is deep navy. On the left are the year seal and the three-line lockup "The International / Undergraduate Surgical / Conference, 2027". On the right are nine text links in sentence case, in the order of the page (see Home page order). They tighten below 1640px and 1340px so they stay on one line.
- Its side padding is the gutter, so the seal and the last link sit on the gutter lines. On phones the right padding is the gutter minus 0.6rem, because the menu's lines sit 0.6rem inside their button.
- At the top of the page it is 7.5rem tall with a 5.5rem seal. Over the first 12rem of scrolling it condenses to 4.75rem with a 2.75rem seal and a 0.74rem lockup, so it stays present without taking the screen. The page starts below the full-size header.
- Nothing else goes in the header: no buttons, social icons, search or language switch.
- Below 1261px it shows the seal, the lockup and a menu button (5.5rem tall, condensing to 4.25rem, below 1000px). The open list scrolls if it is taller than the screen. The links fold down beneath it as a navy list divided by hairlines, and the button turns into a cross while the list is open.

**First view**

- It fills the screen (`100svh` minus the header). The date is the largest thing on the page, then the line under it, then at most two actions: one solid button and one text link.
- The content sits at the bottom left, on the gutter.
- The background layer holds a single photograph under the scrim. On the home page it is a lecture at the conference, so the first screen shows what INUGSC is before anything else.
- On the home page the heading names the conference: "The 16th International Undergraduate Surgical Conference" sits above the date inside the `h1`, and the line under it says what the two days are, for whom and where. A first-time visitor must not need to know INUGSC to understand the opening.

**Home page order**

1. First view: what INUGSC is, the date and the actions, over a lecture at the conference
2. About: what happens over the two days (talks, workshops, research, who it's for) and the endorsements, beside a workshop photo
3. The venue: the fly-in from space to Marshgate (see Motion), which Date and venue then slides up over
4. Date and venue, with the map
5. Keynote speakers, ending with a "Buy tickets" button
6. Workshops
7. Tickets: in person and online, with prices, what each includes and how to log in
8. The Surgical Olympiad
9. Dual Console, the hackathon
10. Testimonials
11. Story: the editions from 2011 to 2027
12. Delegates map, with the university belt
13. Widening participation (a text band linking to `/wp/`)
14. Abstract competition
15. Partner with us, followed by previous sponsors
16. Contact and footer

The menu follows this order: About, Date and venue, Speakers, Workshops, Tickets, Surgical Olympiad, Hackathon, Committee, Partner with us. The link to the section on screen is underlined. The reasons to come and the ticket sit before the side events and the history: the in-person ticket comes first.

**Inner pages**

Pages such as Widening participation, past meetings, the gallery, the invitation to speak, the privacy notice and ticket terms open with a shorter first view (`.first_view_page`: 62svh, between 26rem and 40rem tall). It holds a photograph under the scrim, an italic eyebrow ("INUGSC 2027"), the title in `display-xl` and one lead line. After that they use the same band grammar, mostly text bands. `wp/index.html` is the model.

## Elevation & Depth

The system is flat. Depth comes from four things only: a change of surface colour, photography, photographs drifting as you scroll, and the scrim.

- Do not use `box-shadow`, `text-shadow`, the `drop-shadow()` filter, glows or `backdrop-filter`, anywhere.
- The sticky header is always solid. It is never translucent or blurred.
- The only layers are the header over the page, the scrim over a photograph, and type over the scrim.

## Shapes

- `rounded.button` (10px) is for buttons. Never a pill.
- `rounded.panel` (12px) is for a small detail panel inside a band, such as the abstract competition's details. A faint white wash on navy, no border or shadow.
- `rounded.sm` (2px) is for form fields, the map label and the skip link.
- `rounded.none` is for everything else: bands, photographs, portraits, the map and lists.
- `rounded.seal` is a circular clip used only for the year seals, because the seals are circular artwork. Never use it on buttons, portraits, tags or images of people.
- Lines are 1px hairlines. Link underlines are a 1px border in the text colour, 2px below the text.
- There are no icon sets. The only glyphs are the menu icon and the Instagram glyph.

## Components

**Header** (`site-header`, `lockup`)

Navy, fixed, with the seal and lockup on the left and nine links on the right. Links are white `nav` type; on hover they fade to 70% opacity over 0.2s. On inner pages, the current page's link carries a 1px underline.

**First view** (`hero`, `hero-eyebrow`, `hero-venue`, `hero-scrim`)

The stack is the eyebrow in `eyebrow-italic`, then the date in `display-date` ("30–31 January 2027"), then a line in `lead`, then the actions. On the home page the eyebrow is the conference's full name and sits inside the `h1` with the date, and the lead says what INUGSC is ("Two days of talks from leading surgeons, hands-on workshops and research, for medical students from around the world, at UCL East in London."); inner pages use the eyebrow "INUGSC 2027". The photograph sits underneath, covered by `hero-scrim`. As the visitor scrolls away, the content lifts and fades (see Motion).

**Bands** (`band-deep`, `band-navy`, `band-light`, `band-white`, `band-page`)

These are the building blocks of every page. Choose a band by its role in Colours, then check that it differs from both neighbours.

**Split section**

A text panel takes 44% of the width and a photograph takes the rest, or the two take half each. Panels alternate sides down the page. The panel holds a `headline-md` heading, an optional subtitle in `lead`, body text up to `measure-panel`, and one action. On phones the photo stacks above the text at 40vh.

**Text band** (`.text_band`)

Use it when a section has no photograph. The heading and an optional subtitle sit in a left column 44% wide, and the reading column starts exactly where the photos of split sections start, so text and photographs share one vertical line down the page. The reading column holds body text, a details list and at most one action, up to about 36rem. On phones the two columns stack. The Widening participation band on the home page and every section of `wp/index.html` are text bands.

**Buttons and links** (`button-on-dark`, `button-on-light`, `text-link-on-dark`, `text-link-on-light`)

- Use at most one solid button per view: white with ink text on dark surfaces, navy with white text on light ones.
- On hover the white button turns light blue-grey and the navy button turns deep navy. Nothing grows, moves or bounces.
- Every other action is a text link in `link` type with a 1px underline. On hover it fades to 70% opacity.
- Keyboard focus is always visible: a 2px solid outline in the current text colour, 3px from the element.
- Labels are short and start with a verb: "Follow for ticket updates", "Partner with us", "Get directions".

**Accent line and theme line** (`accent-line`, `theme-line`)

The accent line is the one phrase per section set in `accent-italic` and phoenix blue on deep navy, such as "New for 2027". Inside a navy split panel the same treatment drops to 1.5rem, as a subtitle under the heading ("Submissions open soon."). The theme line is the year's theme in the same style but in white, placed in the welcome band or under the first view. It appears only once the 2027 theme is confirmed.

**Details list** (`details-term`, `details-value`)

Facts such as dates, venue, travel and contact are set as a definition list (`dl.details_list`): the term in `label` and the value in `body-md`, in two columns that fold to one on phones. Never use underlined labels or tables for these.

**Numbers band** (`numbers-band`, `numbers-label`, `numbers-divider`)

- Three or four figures sit in a row on deep navy, each a `figure` above a short label in muted white, separated by vertical hairlines. Figures and labels sit at the left of their columns, the first starting on the gutter line. The columns divide the band evenly. On phones they form a two-by-two grid.
- Markup is a list, figure first, so it reads naturally aloud: `<ul class="numbers_list"><li><span class="numbers_figure">16</span> <span class="numbers_label">Countries represented in 2025–26</span></li>…</ul>`.
- A band can carry a visible heading (`.numbers_heading`, as "Why it matters" on the Widening participation page). Any figure from outside INUGSC needs a source line underneath (`.numbers_source`, `numbers-source`), naming the report and year and linking to it.
- The figures arrive with the standard reveal. They never count up.
- Every figure carries its year or source in its label, for example "countries represented in 2025".
- Confirmed figures available now: founded in 2011, the 16th edition, 500+ delegates, and 16 countries across 2025 and 2026 (the 13 of 2025, plus Ireland, Germany and Bulgaria from the 2026 feedback form). Add more only from the archive data.

**Quotes and testimonials** (`quote`, `quote-attribution`)

- Testimonials sit in a text band on light blue-grey, after Speakers and workshops: "In their words" and a one-line source in the heading column, which stays in view on desktop while the answers rise past it.
- The reading column holds up to three answers from the delegate feedback form, divided by `hairline-light`. Each shows the form's own question in `lead`, the answer in `quote-italic` blue text inside curly quotation marks, and the attribution in `label`. The opening mark hangs outside the column, so the words line up with the question above.
- Attributions are anonymous: the delegate's stage of training only ("Clinical medical student"), with the year given once in the heading column. Use only answers from delegates who ticked the form's quote consent box.
- Every quote is real and verbatim, typos and all. A quote may be one or more whole sentences from a longer answer; a cut inside a sentence is marked with an ellipsis.
- Do not add oversized decorative quotation marks, star ratings, carousels or cards.

**University belt** (`belt`)

- Under the delegate map, an italic `eyebrow-italic` line ("Their universities included") over two edge-to-edge rows of university names in Libre Baskerville blue text, divided by `hairline-light`.
- The names are set in type, not logos: crests need each university's permission and read as endorsement.
- The rows drift slowly and without stopping, in opposite directions (120s and 135s per loop), and pause while the pointer is over the belt. Each row holds its names twice, the copy hidden from screen readers, so moving it by half its width loops without a seam. This is the one exception to scroll-only motion, chosen by the committee. With reduced motion the rows stand still and wrap, centred, so every name shows once.
- Names come from the feedback forms and research presenters of the years the map covers, and every university's country is lit on the map.

**Welcome messages** (`welcome-letter`, `welcome-signature`)

These follow the IChO pattern: a 4:5 portrait beside the letter on desktop, with the portrait above the letter on phones. The letter is set in `body-lg` ink on page grey, up to `measure-reading`, and signed with the name in `title` and the role in `caption`. The home page shows only two or three sentences, with a text link to the full message.

**Speakers and workshops** (`speaker-name`, `speaker-role`)

- Keynote speakers (`.keynotes`) sit two across on deep navy, with no card behind them. "Full bio" opens the biography underneath. Each round portrait has a ring of gold dots, and those flying in have a small plane on it. On wide screens the portrait sits beside the text.
- Workshops (`.workshop_list`) are on navy. On wide screens the titles are on the left, and pointing at one shows its picture and description on the right. On phones each title opens in place with a tap. The first workshop starts open. Major trauma, Stryker and VB Spine always come first, in that order. Pictures carry their credit.

**Gold** (`.gold`)

- Gold `#c9a54c` marks the one thing to notice: at most two phrases in a section, besides the speakers' rings and lines. It never marks words inside a paragraph, where it looks like a link. Only on navy or deep navy, never on white or light bands, where it is too faint.

**Olympiad and hackathon** (`.feature`)

- Their headings are `headline-md`, smaller than those of Speakers, Workshops and Tickets (up to 3.6rem), because they are side events.
- Each has its own layout. The Olympiad is three parts, each on its own solid colour so they read separately: what it is, beside its video (deep navy); the Saturday, with its times (light blue-grey); and the entry steps, each with its own action (deep navy). Dual Console opens with its logo hanging from the top edge, then the build sequence on a dotted gold line with stops (`.path`).
- The Olympiad's video (`.film`) plays where its cover is. The cover fills the height under the header, starts on the gutter line, and has one solid button, "Watch the video", in the clear space under its text. Pressing it plays the video in the same place, with the browser's own controls and captions to switch on. At the end the cover comes back, and scrolling right past it pauses it. Nothing plays or downloads until it is pressed.
- The video and its cover are colour corrected so their navy is this section's deep navy and they show no edge. `src/olympiad/encode.py` does this from the finished reel; run it again for a new version. The cover is the reel's, with the 2022 suturing photograph (`img/story/2022_suturing.jpg`) in its natural colour. Its gold must stay `#c9a54c`: save it without colour subsampling (4:4:4), which greys thin gold letters. Keep the video under 25MB, the most Cloudflare Pages accepts for one file.
- Practical points are a plain `details_list`, with no boxes.
- What the Olympiad stations test is never described.
- The Dual Console logo is drawn in the page as line art, in pale blue and gold.
- One solid button, and one outlined button (`.button_line`) only beside a solid one.
- Ticket links carry the class `show_when_tickets_available`, so `check_for_tickets.js` points them all at the link in `tickets.txt`.

**Tickets** (`.tickets`)

- Two columns on white, in person (wider) and online, separated by one hairline and never boxed. Each has its price in navy Libre Baskerville and a list of what it includes.
- One solid button under both, beside a line saying who sells the tickets, that buyers log in first, and how to do that without a UCL account.

**Past meetings** (`timeline-year`, `timeline-entry`, `divider-light`)

There is one row per year, newest first, with hairlines between rows. Each row gives the year in `figure` navy, the edition and theme in `title`, the venue and number of delegates in `body-md`, and one 3:2 photograph where the archive has one, linking to that year's gallery.

**Gallery** (`photo`)

- Photographs run in full-bleed rows of two or three, with 4px gaps in the band colour and no rounding.
- Captions sit below the photo in `caption` when needed. Never use captions that appear only on hover.
- Selecting a photo opens it full screen on deep navy. There are no carousels on the page itself.

**Year seals** (`year-seal`)

The seals from the 10th anniversary to the current year sit in one row on light blue-grey, clipped to circles and shown in full colour, because they are the conference's own identity. They may shrink but never wrap onto two lines on desktop. On phones they sit three to a row.

**Delegate map** (`map-dot`, `map-dot-lit`)

- **Drawing:** a dotted world map sits on white. Unlit countries use `map-base` and lit countries use blue text. Every dot is the same size, lit or not (4.4 map units, 5 on phones), with no pins, rings or markers. Countries light up in order of distance from London as the map crosses the screen.
- **Small countries:** a country too small to own a cell of the grid (Belgium, Malta, Cyprus, Hong Kong, Singapore) gets one dot, on the grid cell nearest its centre that no other delegate country uses. That cell may be at sea, or may have belonged to a neighbour (Belgium's came from the Netherlands).
- **How it is made:**
  - The dots sit on a fixed grid, 143 by 55, 7 units apart, in an equirectangular projection running from about 83°N to 56°S. The two rows north of 78°N (y = -3.5 and -10.5) were added so Greenland and the Arctic islands end at their real coastline rather than a flat cut.
  - The map is cut at the Bering Strait: its left edge is longitude 169.5°W, so Alaska starts the map and Russia ends it in one piece.
  - Each cell is sampled 3 by 3 against Natural Earth 1:50m countries, tested on the sphere with `d3-geo`'s `geoContains`. It is land when at least 4 of its 9 samples are, and it belongs to the country holding most of them. This stops slivers such as the Northwest Angle or specks of islands from showing up as stray dots.
  - The viewBox (7 -14 987 385) is trimmed to the dots, so the margins are equal on every side and the dots' centre is the page's centre.
  - Each lit country is a `g.dotmap_country` carrying `data-name` (the name shown) and `data-x`/`data-y` (where its label sits, in map units).
- **Hover labels:** pointing at the map names the nearest lit country within 14px (24px for a tap on a phone). Its dots turn navy, and a `map-label` appears just above it: navy, white `label-sm` type, 2px corners and no shadow or arrow. Tapping anywhere else clears it. Unlit countries are never named, because the map shows where delegates came from. The paragraph above lists every country, so screen readers lose nothing.

**Sponsor wall** (`sponsor-wall`)

- **Look:** logos are greyscale (`filter: grayscale(1) contrast(1.05)`) at 78% opacity on white, under a centred `headline-lg` heading in ink. They do not regain their colour on hover. Endorsing bodies (RCS England, RCSEd, the GMC and the BMA) are treated the same way.
- **Layout:** six to a row on desktop and three on phones, each centred in its cell, with an unfinished last row centred.
- **Size:** every logo covers about the same area, so a long wordmark comes out wide and low and a square mark smaller and taller. Width is `--logo-size × √(aspect ratio)`, at most the cell's width and at most 3rem tall (2.2rem on phones). `--logo-size` is 4rem, 3.4rem for logos marked `[Smaller]` in `sponsors.txt`, and 2.4rem and 2rem on phones. `generate_sponsors.js` sets each logo's `--aspect` once it loads.
- **Files:** every logo file is trimmed to its edges, with no blank or white margin, so its box and its visible mark have the same centre. Files are at most 640 by 320px, stored as palette PNGs. Trim any new logo the same way before adding it to `img/logo/`.

**Forms** (`form-field`)

- Fields are white with ink text, a 1px `hairline-light` border and a 2px radius. The label sits above each field in `label` type and is never a placeholder alone.
- Each form has one solid submit button.
- Errors are a plain sentence below the field, connected with `aria-describedby`.

**Footer** (`site-footer`)

Page grey, in `caption` type and blue text, with the copyright on the left and the links on the right (stacked on phones). It holds "©2027 UCL Surgical Society", links to Widening participation, the email address, Instagram and LinkedIn, and links to the privacy notice and ticket terms once those pages exist.

## Do's and Don'ts

**Do**

- Start every new section by choosing its band and checking that it differs from both neighbours.
- Let one photograph, one heading and one action carry a band.
- Keep the date and venue directly after the first view.
- Reach for the next band colour before reaching for a border, box or second button.
- Use the tokens above, and add new ones here before using them in CSS.
- Check every page at phone width and with reduced motion switched on before asking for review.

**Don't**

- Don't use gradients, glows, drop shadows or frosted glass.
- Don't use pill buttons, boxy cards or more than one solid button per view.
- Don't set headings in uniform semibold sans, use tracked capitals or add emojis.
- Don't write em dashes, exclamation marks or "it's not X, it's Y" copy.
- Don't invent testimonials or statistics, or round them up.
- Don't use stock or AI-generated photographs, or any photograph without consent from the people in it.
- Don't crowd the header.
- Don't show sponsor logos in colour.
- Don't autoplay video, run carousels, make numbers tick up, or start any motion without a scroll (the university belt is the one agreed exception).
- Don't use the accent on a light surface or on more than one phrase per section.
- Don't put two bands of the same colour next to each other.
- Don't use the legacy indigo `#210790` in new work.

## Motion

Everything that moves on its own is tied to scrolling, using CSS scroll-driven animations (`animation-timeline: view()` or a named `view-timeline`). Nothing else runs on a timer, except the university belt, which drifts continuously. The only other motion answers something the visitor does, such as hovering a button, pointing at a country or opening the menu, and lasts no longer than 0.3s.

| Name | What moves | Timing |
|---|---|---|
| Header condense | The header shrinks from 7.5rem to 4.75rem, the seal from 5.5rem to 2.75rem and the lockup from 1rem to 0.74rem | The first 12rem of page scroll (`scroll(root)`, range `0 12rem`) |
| Reveal (`.reveal`) | Fades in and rises 3rem | Over the first 14rem after it enters the screen, so text is solid by the time it is read. Not at 1000px and below, where text never fades with the scroll |
| Photo drift | The photograph moves from -10vh to +10vh inside its own section, so the frame never empties | The section's own view timeline |
| First view | The image drifts down 12vh and scales from 1.06 to 1.12; the content lifts 4rem and fades | Image: `exit 0%` to `exit 100%`. Content: `exit 0%` to `exit 70%`, and not at 1000px and below |
| Letter rise | The accent phrase's letters rise 0.45em and sharpen from an 8px blur, one after another | 0.9s each, 60ms stagger, `cubic-bezier(.2, .7, .2, 1)`, starting when the line is 60% visible and replaying when it re-enters from below. One phrase per page |
| Delegate map | Countries fade in, in order of distance from London | The map's own view timeline |
| University belt | The two rows of names drift in opposite directions and loop | 120s and 135s per loop, linear, always running; paused on hover or with the "Pause" button beside its heading. The only motion not tied to scrolling |
| Map label | The label fades in above the country and the country turns navy | 0.15s for the label and 0.2s for the colour, on pointing or tapping |
| Story (`story.js`) | "INUGSC, 2011 to 2027": the section is pinned for 55svh of scrolling per edition. Each edition's year and lines rise 5rem into place and lift away. On the right, each edition has its own panel, which wipes up over the previous one (clip-path from the bottom, eased) as the edition changes (from 76% through the previous edition to 20% into its own): a photograph from that year's conference where the archive has one (`img/story/`, drifting 6% upward within its frame, captioned with the year), otherwise the year's theme and seal on the light band; 2027 is a mosaic of the committee's portraits: a 5 by 5 grid with solid seams, the seal and the caption in a navy square of 2 by 2 at the top left, or three rows of seven with the caption in a band beneath on narrow screens. The portraits are cropped for it by `src/story/committee_crops.py` into `img/story/committee/`, each with the face the same size and at the same height, so the faces line up. The year rail's hairline fills | Scrubbed by the section's own scroll position. Without the script or with reduced motion it is a plain list of editions |

- Tie motion to the section it belongs to, never to the length of the whole page.
- Browsers without scroll timelines must show everything in its final state. A zero-length animation with `both` fill does this, so test in such a browser.
- With `prefers-reduced-motion: reduce`, every animation is switched off and elements sit in their final state.
- The header condense and the first view's motion sit inside `@supports (animation-timeline: ...)`, because their end states (a small header, invisible hero text) would be wrong in a browser that can't run them. There the header stays full size and the first view stays still.
- **Fly-in from space (Google Earth Studio):** the home page's venue section (`#where`, after About) is a flight from space down to Marshgate, a video played by `flyin.js`. The footage comes from two Earth Studio projects on the INUGSC Google account, "INUGSC 2027 fly-in" (1920 by 1080) and "INUGSC 2027 fly-in portrait v2" (1080 by 1920), rendered as cloud videos and encoded by `src/flyin/encode.py` as `img/flyin/wide.mp4` (1600 by 900) and `img/flyin/tall.mp4` (810 by 1440, for phones), about 8 seconds each. The stage is pinned under the condensed header from the moment it comes into view, and the page moves past it: the section starts a screen early, under About, so About slides up off the stage, the stage stays for another 100svh of scrolling, and then Date and venue slides up over it. The stage itself never moves, so Google's attribution and the heading never cross. The flight is not tied to the scroll, which felt jerky: once About has gone and the whole stage is on view, the heading ("The venue", "UCL East, London") is left for a moment, then the video plays by itself and the heading lifts away. While it plays the page is held, because a single flick on a phone carried visitors straight past it: the page stays put (a fling that has carried it on is brought back) until the flight has ended and the buildings have been named, scrolling up lets go at once, and three separate attempts to scroll on skip it (spinning a mouse wheel without pausing counts as another attempt for every 700px, so about a second of spinning), not counting the scroll that arrived unless it goes on for more than a second. A "Skip" button is on show at the top right for as long as the page is held. Following a link on the page never holds it. Two labels name Marshgate and One Pool Street during the drift at the end. Arriving from below, the section shows the last frame; once About covers it again it resets, ready to play the next time. Nothing loads until the visitor has scrolled and the section is a screen and a half away; until the video plays it shows its first frame (`d_start`, `m_start`). Google's attribution is part of every frame and must stay legible while the footage shows: the posters crop towards it, and the script places the video so that it never leaves the stage. With reduced motion, Save-Data, no MP4 support, a browser that will not play it (Low Power Mode on iPhones), or before the script runs, the section is one screen showing the flight's last frame (`img/flyin/d_end`, `m_end`) under a deeper shade in the scrim's colour, which stops short of the attribution.

## Imagery

- Use real INUGSC photographs only, from the archive. Anyone identifiable must have given consent. Never use stock or AI-generated images.
- Use one photograph per band. Photos are full-bleed or fill a half, always rectangular, with no frames, borders or rounding.
- Photos keep their natural colour. When type sits on a photo, the flat navy scrim goes between them, and nothing else is added.
- Crops: 16:9 or taller for the first view, cover-fit for split halves, 4:5 for portraits and 3:2 for the gallery and past meetings.
- Format: AVIF, with WebP acceptable, at no more than 2400px on the long edge for full-bleed images. Lazy-load everything below the first view.
- Alt text describes the scene, for example "Delegates practising laparoscopic skills in the 2025 workshop".
- Archive photos live in `img/archive/<year>/`, named by subject, such as `img/archive/2025/suturing-workshop.avif`.

## Writing

- Use British English.
- Write dates as "30–31 January 2027", with an en dash between the days. Use en dashes only for ranges and never use em dashes.
- Write the venue as "Marshgate and One Pool Street, UCL East" (Marshgate, 7 Sidings Street, London E20 2AE).
- Widening participation runs at One Pool Street: write "One Pool Street, UCL East" (1 Pool Street, Queen Elizabeth Olympic Park, London E20 2AF).
- Write the conference as "INUGSC 2027" and the organiser as "UCL Surgical Society".
- Use numerals for statistics ("500+ delegates", "16 countries") and give the year of any figure that changes.
- Copy is plain and specific. No exclamation marks, emojis or "it's not X, it's Y" constructions.

## Responsive behaviour

| Width | Changes |
|---|---|
| Above 1340px | Full layout, 4rem gutter |
| 1181 to 1340px | 3rem gutter. Header links step down to 1rem with tighter gaps |
| 1001 to 1180px | 2.5rem gutter. Header links step down to 0.92rem and the lockup to 0.86rem |
| 1000px and below | The header (5.5rem, condensing to 4.25rem) collapses to a menu. Split sections stack with the photo first at 40vh. Details lists fold to one column. Bands use `section-mobile` and `gutter-mobile`. The first view's actions stack. The numbers form a two-by-two grid, and year seals and sponsor logos sit three to a row |

- Touch targets are at least 44px tall.
- Display sizes scale with the `clamp()` values in Typography. Never set a fixed pixel size for display type.
- Nothing on the page scrolls sideways at any width.

## Editing content

Speakers, workshops, sponsors, the committee and tickets live in plain text files (`speakers.txt`, `workshops.txt`, `sponsors.txt`, `people.txt` and `tickets.txt`), which the page reads in. See `README.md`.

### Committee page

`/committee/` lists the committee from `people.txt`, in the order the file gives (move a block to reorder). Portraits are square, 800 by 800 pixels, cropped so the face sits at the same size and height in every photo; never circles. The directors, marked `[Important]`, span two columns in the first row on desktop and fall into the ordinary grid on tablets and phones. The grid is four columns on desktop, three on tablets and two on phones, and hangs from the gutters; a last row that isn't full sits in the centre. A missing photo leaves a plain light-band square so the grid stays even.

- `generate_sponsors.js` builds the sponsor wall from `sponsors.txt`. If the file can't be read, the whole section hides rather than showing an empty heading.
- When `tickets.txt` says tickets are available, `check_for_tickets.js` reveals the hidden "Buy tickets" button in the first view (pointing it at the ticket link) and removes "Follow for ticket updates", so the first view still has one solid button.

**Files.** Every page uses `site.css` and `site.js`. The old `index.css`, `index.js` and `handle_pop_out_menus.js` were removed once the Widening Participation page was renovated.

**Versions.** GitHub Pages lets browsers keep a file for up to 10 minutes, so right after a merge a returning visitor can see the new page with the old stylesheet. To prevent that, each page links its CSS and JS with a version, such as `site.css?v=3e779b8d`.

- Whenever you change `site.css`, `site.js`, `generate_sponsors.js` or `check_for_tickets.js`, change that file's `v=` in both `index.html` and `wp/index.html`.
- Any new value works. We use the first 8 characters of `git hash-object <file>`.

## Working with this file

1. Read this file before writing any page or component, and build one component at a time.
2. Take every value from the tokens. If a value is missing, add it here first.
3. When unsure how to emphasise something, change the band before adding chrome.
4. Check the result against Don'ts, at phone width and with reduced motion on.
5. Run `npx @google/design.md lint DESIGN.md` after editing this file.

## Sources

- **Format:** Google Labs' DESIGN.md specification (alpha).
- **Page grammar:** adapted from the Apple analysis in VoltAgent's awesome-design-md collection (MIT licence). INUGSC replaces Apple's pill buttons, sans-serif display and product shadow with square corners, Libre Baskerville and no shadow at all.
- **Pairing of an editorial serif with a quiet sans:** from the Oura analysis in the same collection.
- **Content model:** from olympiad conference sites such as IChO's.
