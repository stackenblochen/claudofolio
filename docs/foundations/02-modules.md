# 02 — Modules

Every content module has a stable ID and one Astro component in `src/components/`. Content goes in through props and slots, never through style overrides. Case-study components (StorySection, Figure & co.) are available in MDX without imports (see `src/pages/projects/[id].astro`).

Breakpoints: **xs** < 544 · **sm** 544–767 · **md** 768–991 · **lg** 992–1229 · **xl** ≥ 1230. Spans are out of 12 columns; "stack" means 100 % width, one item under another. Type, colour and spacing names refer to `01-styleguide.md`.

## Overview

| ID | Module | Component | Used on |
|---|---|---|---|
| **G — Global** | | | |
| G1 | Site header and overlay menu | `SiteHeader` (+ `ThemeSwitch`) | all |
| G3 | Footer | `SiteFooter` | all |
| G4 | Back to top, loading bar | `BackToTop`, `LoadingBar` | all |
| **H — Heroes** | | | |
| H1 | Home hero (chat and navigation buttons) | `HomeHero` | Home |
| H2 | Case hero, backdrop | `CaseHero variant="backdrop"` | Case studies |
| H3 | Case hero, mockup | `CaseHero variant="mockup"` | Case studies |
| H4 | Page header (title, intro) | `PageHeader` | Imprint, Privacy, Styleguide |
| **T — Text** | | | |
| T3 | Section title | `SectionTitle` | Home, Other projects |
| T7 | Outcome (closing story section) | `StorySection` with `closing` | Case studies |
| T9 | Overview | `Overview` | Case studies |
| T10 | Story section | `StorySection` | Case studies |
| T8 | Career entry | `CareerEntry` inside `Timeline` | Home (`AboutSections`) |
| **I — Media** | | | |
| I1 | Figure (single image, stack or pair) | `Figure` | Case studies |
| I4 | Before → after | `Comparison` | Case studies |
| I5 | Image + text row | `ImageText` | Case studies |
| I6 | Video | `Video` | Case studies |
| I7 | Interactive embed | `Embed` | Case studies |
| I8 | Annotations | `Stamp`, `Arrow` | Case studies |
| I9 | Device mock | `Mock` | see `04-mocks.md` |
| I10 | Diagram (stage for schemas, charts, maps) | `Diagram` + `Schema` + parts, `PositioningMap`, `SpectrumStrips` | see `05-schemas.md` |
| I11 | Screen gallery | `ScreenGallery` | Case studies (optional) |
| I12 | Media text (subheadline + text above media) | `MediaText` | Case studies |
| I13 | Media row (media side by side) | `MediaRow` | Case studies |
| I14 | Quote (the vision statement) | `Quote` | Design vision |
| I15 | Principles (numbered columns) | `Principles` | Design vision |
| I16 | Experience list (icon, title, text) | `ExperienceList` | Home (`AboutSections`) |
| I17 | Image grid (equal images, 3 columns) | `ImageGrid` | Case studies |
| I19 | Photo wall (two-column bento of photos) | `PhotoWall` | Case studies |
| I18 | Gallery (lightbox: zoom, browse, caption) | `Gallery` + `gallery` on images | Case studies |
| I20 | Statement flow (statement cards) | `StatementFlow` | Case studies |
| **L — Collections** | | | |
| L1 | Project teasers (bento, rows) | `ProjectGrid`, `ProjectCardBento`, `ProjectCard` | Home |
| L2 | Other projects | `ProjectGrid` with `exclude` | Case studies |
| L3 | Expertise label | `Label` | Not shown at present |
| **O — Other** | | | |
| O1 | Contact block | `ContactBlock` | Home |
| O2 | Portrait | `Portrait` | Home (`AboutIntro`) |
| O3 | Password gate | `Protected` | Case studies |
| O4 | Coming soon page | `ComingSoon` | Live release only |

Images always go through `Img` (local files in `src/assets/` → AVIF/WebP with srcset; plain URLs render a lazy `<img>`). Always write `alt`; use `alt=""` for decoration.

---

## G — Global

### G1 Site header
The W mark (left) on the home page, the W mark also on the styleguide, a round glass back arrow on sub pages (case studies go to `/#selected-work`, other pages home). Text menu (right): "Work", "About me", "Contact" (`NAV` in `src/lib/site.ts`, all anchors on the home page), then the theme switch. Menu items are pills in strong text at `--text-nav-size` on a blurred background (`--bg-glass`); hover is solid salmon, the current page sits on `--fill`. On the home page the menu stays hidden while the hero's own buttons are on screen. Sticky and transparent over the hero; height 54 (xs) / 56 (sm) / 64 px (md and up). Below 768 px the header hides on scroll down and returns on scroll up, and the menu opens as a full-screen overlay (`--overlay-menu`) with Home, the three items and the Dark / Light tabs.

### G3 Footer
On the text measure: the wordmark on top, then "© year Wolfgang Lattermann. All rights reserved." left and the contact links (email, LinkedIn, CV) right, then Imprint and Privacy on their own row. Quiet links. Values come from `SITE` in `src/lib/site.ts`; empty values hide their link.

### G4 Back to top and loading bar
`BackToTop` appears after one viewport of scrolling. `LoadingBar` is a salmon bar at the top of the viewport during navigation.

---

## H — Heroes

### H1 Home hero
A chat on the text measure that fills the first screen (`100svh`): bottom aligned on phones, centred vertically from 768 px, over a faded photo background. The portrait (green "available" dot) stays at the bottom edge; four light bubbles with dark text (both themes) appear one after another, each after a typing bubble, with a 👋 reaction on the first. The last bubble has a tail. From 768 px the picture hangs left of the text measure, so the bubbles line up with the section headings. When the chat has played, the main navigation fades in below it as `.btn` pills ("Work", "About me", "Contact"). Reduced motion or no JS: everything is shown at once. `HomeHeroShader` and `DoodleStack` are earlier stage variants, kept but unused.

### H2 Case hero, backdrop
Full-cover background image (dimmed), H1 bottom-aligned, stamp below. H1 on the media measure.

### H3 Case hero, mockup
H1 on the full grid width, then the cover image on the media measure (radius 12), with the stamp overlapping its bottom-right corner (shown when the case study is `protected`; `CaseHero` prop `confidential`). Same component as H2, selected with `variant`.

`CaseHero` props: `title` (sentence case, ≤ 8 words, `*word*` highlight markup), `labels` (optional expertise labels as a centred eyebrow on top of the H1; the `CaseStudy` layout does not pass them, so case studies show no eyebrow), `variant: 'mockup' | 'backdrop'`, `image`, `imageAlt`, `background`, `confidential`, `fill` (frontmatter `coverFill`: a full-bleed photo cover on all 12 columns, rounded), `align: 'center' | 'left'` and `dim` (backdrop only; frontmatter `heroAlign`, `heroDim`), `glow` (mockup only; frontmatter `heroGlow: true`: the soft halo of the project teasers, a lighter gray with a trace of salmon, behind the hero image; not available for the backdrop variant, which has its own filled background). Padding above the H1 is `--hero-top`.

### H4 Page header
H1 (`.t-title`, text measure) and optional intro paragraphs in the default slot: `.t-subheading` at weight 400, strong colour, text-wrap `pretty`. Props: `eyebrow`, `title` (`*word*` highlight markup).

---

## T — Text modules

### T3 Section title
`.t-heading` title with the salmon dash above it (`.t-number`, like the section numbers in the case studies) and the chapter gap above (`chapter`, used by every section title on Home: "Selected work", "About me", "Experience", "Career", "Education", and by "Other projects"; the Contact block matches). Without `chapter` (the styleguide) there is no dash and less space above. Semantic level configurable.

### Case study structure (T9, T10, T7, I11)
Every case study uses one layout, `layouts/CaseStudy.astro`. Order: hero (`CaseHero`: title, cover; no label eyebrow) → `Overview` → numbered `StorySection`s (the MDX body) → optional `ScreenGallery` (MDX) → other projects. Hero and Overview come from the frontmatter; the sections, the Outcome included, are written in the MDX. No full-width dividers: the space between sections is `--chapter-gap`. `status` decides where it is built; `comingSoon: true` swaps it for the Coming soon page (O4) in the live release. Media (screenshots, mocks, schemas, embeds) is different for every case study and always goes in a section's `media` slot.

### T9 Overview
From `lead` and the meta, stacked on the centred text measure (8 / 9 cols): h2 "Project overview", the lead paragraphs in the same style as the About me intro (`.t-subheading` at weight 400, strong colour, `text-wrap: pretty`), then role, team and timeline as a row (only with at least three of role, team, timeline, platforms; two with `showMeta: true`). Props: `title`, `sentences`, `meta`; the default slot takes custom paragraphs.

### T10 Story section
Props `number` ("01", then "02" …), `title`, `id`. "— 01" in `.t-number` (Geist, body weight, 32 px on desktop, `--accent-primary`), then an h2 in `.t-heading`, then up to three beats: The problem, The decision, The outcome (slots `problem`, `decision`, `outcome`; labels in `.t-body`, sentence case, strong colour, emphasis weight; text in the default colour; no dividers). All on the centred text measure (8 / 9 cols). A section that does not fit the three beats uses the default slot instead, which renders plain paragraphs. Media goes in the `media` slot and runs on the media measure below the text. Subheadings inside a section are plain markup: a `div.measure-text.prose` with an `h3.t-subheading`.

### T7 Outcome
A normal `StorySection` at the end of the MDX with `closing` (title "Outcome", `number` = the one after the last section) and an ordered list (markdown `1. …`) as its content. `closing` gives less space above (0.5 × `--section-y`) than below (1.5 ×). An ordered list in a section without the three beats is shown as 01, 02, 03 with salmon numbers (`--accent-primary`). Usually three points, any number works; each starts with the result and at least one has a number or concrete artefact.

### I11 Screen gallery
Optional, after the story sections. `title`, `intro`, `note` (uppercase), `items` (`src`, `alt`, `title`, `category`, `wide`). Cards two per row from 768 px (one on phones); `wide: true` takes the full row. Images like `Figure` (radius 12, border, shadow).

### T8 Career entry
A timeline item: bullet on a vertical line, optional logo (own height per logo, decorative), company and role (both `.t-subheading`, strong colour), dates (`.t-label`, default colour), body. Use inside `<Timeline>`, which provides the grid container.

---

## I — Media

Shared rules: radius 16 (diagrams, squares, video, embeds; 12 below 768 px) or 12 (UI screenshots); border where the image edge would dissolve into the dark background; shadow on screenshots. All media sit inside the grid padding.

### I1 Figure
`Figure`: one or more images with an optional caption (`.t-caption`, ≤ 8 words: short, precise, descriptive and professional, a label for what the image shows, no feature lists, no second clause, no promotional wording, no trailing period needed) and natural height, for screenshots, diagrams, boards and documents alike. `src` + `alt` for one image, or `images` for several.
- **`layout`:** `stack` (default) puts the images one under the other with one caption; `pair` puts two side by side (5 + 5 columns from 768 px, stacked below).
- **`kind`:** `screenshot` (default) = radius 12, border and shadow; `image` = radius 16, plain (photos, documents, boards); `appshot` = transparent PNG app shots (outline instead of border and shadow).
- **`border`:** `true` (default for screenshots) = both themes, `"dark-mode"` / `"light-mode"` = only in that mode, `false` = none (default for images).
- **`size`:** `wide` = media measure (default), `text` = text measure, `full` = 12 cols.

### I14 Quote
`Quote`: one big statement in `.t-quote` (30 → 56 px, Geist bold) on a card (`--bg-secondary`, radius 16, generous padding) on the media measure, with an optional small label (`.t-label`) above. `*word*` is only coloured salmon (the quote has no highlight face, unlike titles); `\n` starts a new line. For the design vision statement; use it once per page.

### I15 Principles
`Principles`: a short numbered list (`items`: `title`, `text`) as cards (`--bg-secondary`, radius 16), three columns from 992 px (laptop), one full-width card per row below. Each card has the number in a label, the title in `.t-body` in the strong colour at the emphasis weight (like the `ImageText` titles) and one sentence in the regular text colour. Follows a `MediaText` that introduces it (20 px below), after a `Quote`.

### I13 Media row
`MediaRow`: puts media side by side on the media measure: two `Mock`s of size `half` or `pair`, three of size `third`. Stacked on phones. Replaces hand-built `div.grid-12` rows.

### I4 Then → now
Two cards (`--fill`, radius 16) with the red hand-drawn arrow (`arrow-red-down.svg`) overlapping both. No text inside the cards; the sides only get accessible names. Each side is a slot (`before`, `after`), typically `<Mock size="cover" layout="set" shadow="soft">`, which fills the whole card; set the card background with the mock's `stage` (`var(--fill)` for then, a gradient for now). A plain image works too (`before`, `after` props).

### I5 Image + text row
Insights, principles, any short finding with an illustration. Lives in the text measure: illustration across 3 columns, title (strong colour, not bold) and text across the rest, top aligned. Stacks below 768 px (image about 60 % wide). Repeat for 3 items.

### I6 Video
`Video`: MP4 (H.264) plus optional WebM, with a poster. Muted, `playsinline`, no autoplay unless it is a short loop (≤ 30 s, ≤ 8 MB). Radius 16, border. A loop (`loop`) has no native controls: it plays while at least 25 % of it is in view (script `lib/video-loop.ts`, loaded by the case-study layout) and has a pause/play icon button (see Icon button, 01-styleguide section 8) below it, at the right of the optional centred `caption` (same row, `.media-bar`). The button always shows the real state (pause icon while playing, play icon whenever the video is not playing, also when it paused itself out of view); a video the user stopped stays stopped until played again.

### I7 Interactive embed
`Embed`: an iframe to a self-contained demo in `public/demos/<slug>/`, 12 cols, fixed height, radius 16, lazy, with a `title`. **The text is always visible.** **Tablet and mobile (below 992 px) always show a placeholder instead of the iframe:** the `poster` image (required) with `note` as its caption (default "Interactive demo, best viewed on desktop."). **Desktop and laptop** show the live demo with a fullscreen icon button (see Icon button, 01-styleguide section 8) under it (Fullscreen API on the demo box, Esc or the same button exits; hidden where fullscreen is unavailable) and an optional `caption` below it; that caption is hidden on tablet and mobile, where the note replaces it.

### I8 Annotations
`Stamp` (confidential, see the styleguide) and `Arrow` (the salmon hand-drawn arrow, default `arrow-red-down.svg`, decorative). Both overlap neighbouring blocks with negative margins inside the component only, reduced by half below 768 px.

### I12 Media text
`MediaText`: an optional `h3` `.t-subheading` with a short text, in the media slot, introducing the media that follows (the text measure, 12 px between heading and text). Starts a new group: see the rhythm rules in `03-page-rules.md`. A `Diagram` with a `title` is the same block with a chart attached.

### I9 Mock and I10 Diagram
Device frames, and one frame for every schema, chart or map. Rules and options in `04-mocks.md` and `05-schemas.md`.

---

## L — Collections

### L1 Project teasers
`ProjectGrid` has two variants (`variant`, default `bento`). Feed it from `getProjects()` → `toCard()`. Sections holding teasers use `.section--pure`.

**Bento** (`ProjectCardBento`): on the text measure, one column below 768 px, two from 768 px. A card (`--bg-secondary`, radius 16) holds a 4:3 image panel and below it the title (Clash Display, two lines from 768 px) with the company logo at the right, quiet at 35 % opacity (`COMPANY_LOGOS` in `src/lib/projects.ts`). No labels, no summary. A cut-out cover or mock sits centred in the panel; `coverFill` fills it edge to edge. `teaserTint` puts the faded stage photo behind a cut-out cover, a different area per tint name.

**Rows** (`ProjectCard`, `variant="rows"`): one panel per row, 12 cols on mobile, 10 up to 1229 px, 9 from 1230 px. A full media-width panel. From 1230 px two equal columns, 320 px high: text left (the company logo on top, small and pure white (black in light mode), from `COMPANY_LOGOS` in `src/lib/projects.ts`; the expertise labels are not shown on the teaser; then the title in Clash Display (600 in dark mode, 700 in light mode), summary of at most three lines (about 70 characters, so it fits the narrowest wide card); the whole panel is the link, with no separate text link; 40 px padding above and below), cover right in a 16:10 area that is as high as the column allows (30 px padding) and centred horizontally. A cut-out cover (transparent background, e.g. a window with a phone) sits whole inside it, with the screenshot shadow and a 1 px outline in one mode only, following the shape of the content, not the image edges. The outline shows in dark mode (a dark motif); `coverOutline: light` in the frontmatter shows it in light mode instead (a light motif), `coverOutline: none` removes it and the shadow (the design vision card). A full-bleed cover (`coverFill: true` in the frontmatter; `teaserImage` and `teaserAlt` give the card and the link preview their own image while `cover` stays the hero) fills the area with 4 px rounded corners (`--radius-xs`) and a dark-mode outline only. Sizes to change: the `--teaser-h`, `--teaser-copy-top`, `--teaser-copy-bottom` and `--teaser-thumb-pad` variables at the top of `ProjectCard.astro`; the gap between cards is in `ProjectGrid.astro`. Title 20 px, 24 px from 992, 28 px from 1230. 992–1229 px: 5/7 columns, 320 px, summary cut to three lines. 768–991 px: no summary, height follows the cover. Below 768 px the logo and title sit on top of the cover, 20 px padding, no summary.

From 992 px with a fine hovering pointer (and no reduced motion) the card grows by 1.5 % and gets a border and a shadow while hovered; the border also shows on keyboard focus. The whole panel is the link. On touch, below 992 px and with reduced motion the teaser stays plain. The former colour-split ripple on hover is switched off; its code is kept in `src/lib/teaser-fx.ts` (see the note at its top to re-enable it).

### L3 Expertise label
Not shown on teasers or case heroes at present; the component stays available. `Label`: a small pill with a Tabler icon and an expertise name ("Product Design", "Design Systems", "Design Vision", "Research", "Prototyping"). A project carries one to three (frontmatter `labels`), shown under the title on its teaser and on top of the H1 in the case hero (`LabelList` renders the row). Text is a step below the body size (14 px, 15 px from 992), weight 400 in `--text-strong`, on `--fill`, radius `--radius-pill`; the icon is an outline Tabler icon (MIT) in `--accent-primary`. Names live in `src/lib/label-names.ts`, icons in `src/lib/labels.ts` (`@tabler/icons`, file names under `outline/`, browse https://tabler.io/icons). To add an expertise: add the name to the first file and its icon to the second; the content schema picks it up.

### L2 Other projects
The same grid under a dash and heading "Other projects", showing all other case studies. Pass `{ exclude: current.id }`; the current project never appears.

---

## O — Other

### O1 Contact block
Dash, heading, short invitation (slot), then email / LinkedIn / CV rows. Values come from `SITE`; empty values are hidden.

### O4 Coming soon
`ComingSoon`: a centred placeholder (headline, one sentence, link back to the work list), `noindex`. With frontmatter `comingSoon: true` only the live release builds it instead of the case study; dev and staging show the full page.

### O2 Portrait
Square photo at half the text measure (4 of 8 columns on wide desktops), radius 16.

### O3 Password gate
`Protected` wraps a case study. With `enabled`, the slot is rendered at build time and encrypted (AES-GCM, key from PBKDF2); the page ships only the ciphertext and a form, and the browser decrypts after the right password (remembered for the tab). The password comes from `CASE_STUDY_PASSWORD` at build time (`src/lib/lock.ts`); `astro dev` always uses the test password `dev`, a build never does. Image and demo files remain reachable by URL; only page content is encrypted.

---

## Responsive behaviour summary

| Rule | Behaviour |
|---|---|
| Column stacking | Every multi-column row stacks below 768 px |
| Reading width | 8 cols at xl, 9 at lg/md, 12 below |
| Media width | 10 cols from 768 px, 12 below |
| Wide-figure radius | 16 → 12 px below 768 px |
| Section padding | Fluid (`--section-y`, `--chapter-gap`, `--hero-top`) |
| Decorative overlaps | Kept, reduced by half below 768 px |
| Interactive embeds | Below 992 px replaced by poster + note; the text stays |
| Home hero | Chat bottom aligned on phones, centred from 768 px |
| Mobile parity | All text is visible at every breakpoint; only media may be swapped |

### I16 Experience list
`ExperienceList`: `items` (`icon`, `title`, `text`) at the text measure, no box: two columns from 768 px, one below. `icon` is a file name under `@tabler/icons/outline` (without `.svg`), shown 24 px in `--accent-primary` (salmon, like the label icons); the title is `.t-body` in the strong colour at the emphasis weight, the text `.t-body`. Used on the home page under the "Experience" section title.

### I19 Photo wall
`PhotoWall`: a two-column bento of photos on the media measure, for the start of a case study between the overview and the first section. `columns` is two arrays of tiles (`src`, `alt`); each column stacks its tiles with the usual gap (16 px, 24 px from 768 px), two columns at every width. A tile is at least square: a landscape photo is zoomed in to the tile ratio (`position`, CSS object-position, picks what stays visible), a portrait photo keeps its own ratio; `ratio` (height / width) overrides the tile shape so the columns end at about the same height; `bg: 'white'` puts a cut-out on plain white. Radius 12, no outline, no captions.

### I20 Statement flow
`StatementFlow`: cards (`--bg-secondary`, radius 16) on the text measure with a salmon title and one large statement each, two per row from 768 px at equal height. `groups` is a list of `{ items: [{ title, text }] }`. Goes in a section's `media` slot.

### I17 Image grid
`ImageGrid`: `items` (`src`, `alt`) on the media measure, 3 columns from 768 px (`columns` 2–4), 2 below. Images of the same ratio use the screenshot look (radius 12, border, shadow); with `ratio` (e.g. `"3 / 2"`, or the ratio of the images so they fill it) each image is fitted into a tile of that ratio (`--bg-secondary`, 1 px outline drawn outside the tile, radius 12), so mixed ratios and transparent images line up like a gallery. An item can set `bg: 'white'` to sit on plain white in both themes (illustrations drawn for a white page). No captions. Starts a new group like `MediaText` (extra space above when it follows other media).

### I18 Gallery
The lightbox for case-study images; `Gallery` sits once in the `CaseStudy` layout and has no props. Switch it on per image with `gallery` on `Figure` (the `caption` shows in the gallery too), `ImageGrid` (all items; an item's `caption`), `Mock` (the screenshot opens without its device frame), `Diagram` (the live drawing opens as a copy 1600 px wide, so it stays sharp when zoomed; the caption, else the title, is its caption), `ImageText` (the title is the caption) and `ScreenGallery` (the title is the caption). A gallery image is a button; clicking it opens the full-resolution image (up to 3200 px wide, from the original) uncropped on a dark background, with the caption small below it. Dark mode only, whatever the site theme.

- **Zoom:** from fit to screen (never above 100 %) up to 100 % (the image's own pixels). Buttons, `+` `-` `0`, wheel or pinch at the pointer; a click or tap on the image toggles fit / 100 %; drag to pan when zoomed (the hand cursor only shows where the image can be dragged).
- **Browse:** all gallery images of the page in page order: arrow buttons, ← →, swipe at fit size. The counter shows the position. The close button or Esc closes it; clicking the image or the space around it does not.
- Icons are Tabler (`@tabler/icons/outline`). Works inside password-protected case studies (the trigger list is read when it opens).
