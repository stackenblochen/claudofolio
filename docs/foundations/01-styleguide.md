# 01 — Styleguide

The rules for colour, type, layout, spacing, shape and motion. The values live in code and are never repeated in pages or components:

| What | Where |
|---|---|
| Tokens (colour, type, spacing, grid, radius, shadow, motion) | `src/styles/tokens.css` |
| Type roles, layout classes, sections, media helpers, reveal | `src/styles/base.css` |
| Gradients | `src/lib/gradients.ts` (CSS injected by `Base.astro`) |
| Mocks | `src/styles/mock.css` (see `04-mocks.md`) |
| Live reference | `/styleguide` (`src/pages/styleguide.astro`) |

**Rule zero:** pages and components use only semantic tokens and the classes from `base.css`. No hex values, no raw palette steps, no one-off sizes. A new visual need means a new token or module, not an override.

Root font size is 16 px; all tokens are `rem` or `px` at that base.

---

## 1. Themes

Dark is the default. The nav switch (`ThemeSwitch`) is an icon button in the desktop nav and, in the mobile menu, a label "Theme" above a segmented Dark | Light control (like shadcn Tabs; toggle buttons with `aria-pressed` in a labelled group); both set `data-theme="light"` on `<html>`; only `light` is stored in `localStorage`, and there is no system/auto mode.

- Semantic colour tokens use `light-dark(light, dark)`; `color-scheme` follows the theme.
- Components use only semantic tokens (`--bg-primary`, `--text-default`, `--text-strong`, `--accent-*` …), never palette steps (`--gray-*`) or hex.
- White-only SVG logos get `filter: var(--filter-logo)` (inverted in light mode). The confidential stamp is never filtered.
- Weights and letter spacing differ by theme (see 4.2): light mode needs more weight on a light page, and Geist gets wider as it gets bolder, so light mode is tightened by the same step.

## 2. Breakpoints

Write CSS **mobile-first** with `min-width`.

| Token | Range | Layout |
|---|---|---|
| `xs` | < 544 px | Everything stacks, full width, 20 px outer padding |
| `sm` | 544–767 px | Same as `xs` (header grows from 54 to 56 px) |
| `md` | 768–991 px | Fixed 656 px grid, text 9 cols, media 10 cols, header 64 px |
| `lg` | 992–1229 px | Fixed 896 px grid, text 9, media 10 |
| `xl` | ≥ 1230 px | Fixed 1170 px grid, text 8, media 10, gutter 30 px |

## 3. Layout grid

Fixed 12 columns. The grid (content area) has a fixed width per breakpoint; the outer padding sits around it. Below 768 px the grid is full width.

| Breakpoint | Grid | Columns × gutter | Outer (grid + padding) | Padding |
|---|---|---|---|---|
| xl ≥ 1230 | 1170 px | 12 × 70 + 11 × 30 | 1230 px | 30 px |
| lg ≥ 992 | 896 px | 12 × 60 + 11 × 16 | 956 px | 30 px |
| md ≥ 768 | 656 px | 12 × 40 + 11 × 16 | 716 px | 30 px |
| < 768 | 100 % | single column | 100 % | 20 px |

Layout classes (in `base.css`):

| Class | Use |
|---|---|
| `.container` | Outer width and side padding. Every section content sits in one |
| `.measure-text` | Reading width: **8 cols (xl) → 9 (lg, md) → 12 (below 768)** |
| `.measure-media` | Media width: **10 cols (md and up) → 12 (below 768)** |
| `.measure-wide` | Full grid width (12 cols). Embeds and some heroes |
| `.grid-12` + `.span-2 … .span-8` | Rows with several items from 768 px; stacks below |

Both measures resolve to whole-column widths and sit inside the container padding. Never set body copy wider than the text measure. All rows are centred; only the footer text is left-aligned.

| Usage | Columns |
|---|---|
| Reading column (text, story sections, overview) | text measure |
| Wide image, diagram, screenshot stack, mock | media measure (10) |
| Embed, full-bleed mock | 12 |
| Image pair | 5 + 5 |
| Image + text row | 3 + rest of the text measure |
| Project teaser | media measure up to 1229 px, 9 cols from 1230 px |

## 4. Colour

### 4.1 Palette

One cool (blue-violet) gray ramp, used by both themes, plus three signal colours. Palette steps are for `tokens.css` only; components use the semantic roles in 4.2.

| Step | Hex | Role |
|---|---|---|
| `gray-950` | `#0d0d12` | Dark page, strong text in light mode |
| `gray-900` | `#18181e` | Dark raised |
| `gray-800` | `#26272c` | Dark surface (a panel on a raised stage) |
| `gray-700` | `#34373d` | Dark card, dark borders |
| `gray-600` | `#4d505a` | |
| `gray-500` | `#6a6b7c` | Light-mode default text |
| `gray-400` | `#9a9aab` | Dark-mode default text |
| `gray-300` | `#c6c7d2` | Spare |
| `gray-200` | `#e0e1e8` | Light surface, card, borders |
| `gray-100` | `#eeeef3` | Light mobile menu |
| `gray-75` | `#f5f5f7` | Light page; light card on a white base |
| `gray-50` | `#fafafc` | Strong text in dark mode |

White and black appear only as the base of the standard context (the teaser sections) and as the light card colour of the grouped context. Signal colours: salmon `#fa8072` (`#d03a24` in light mode), green `#00ff32` (`#007a1d` in light mode). Selection is salmon with black text in both themes.

### 4.2 Semantic roles

**Backgrounds follow iOS.** Two contexts, each with primary, secondary and tertiary variants that convey a hierarchy: the base, a card on it, and something inside that card. The grouped context is the default for pages (a gray base with white cards). The standard context (`.section--pure`, the sections that hold the teasers) is a white / black base with gray cards. Components only use the three level tokens (`--bg-primary` …); the context decides the colour, so the same component looks right in both.

| Role | Grouped (default) | Standard (`.section--pure`) | Use |
|---|---|---|---|
| `--bg-primary` light / dark | gray-75 / gray-950 | white / black | The base: page or section background |
| `--bg-secondary` light / dark | white / gray-900 | gray-75 / gray-900 | A card on the base: teaser cards, raised sections, stages, charts |
| `--bg-tertiary` light / dark | gray-75 / gray-800 | white / gray-800 | Inside a card: schema groups and pills |

Other roles (the same in every context):

| Role | Light | Dark | Use |
|---|---|---|---|
| `--fill` | gray-200 | gray-700 | Small controls: hover pills, labels, theme switch, comparison cards |
| `--text-default` | gray-500 | gray-400 | Body, nav, captions, meta labels |
| `--text-strong` | gray-950 | gray-50 | Headings, leads, emphasis, links |
| `--border` | gray-200 | gray-700 | Every border and line, always 1 px: screenshots, media, cards, chart and schema lines |
| `--border-dark-mode` / `--border-light-mode` | transparent / gray-200 | gray-700 / transparent | A border in one mode only. Media either has a border (`.media-border`), has none, or has one only in the mode where it would otherwise bleed into the page (`.media-border--dark-mode` for a dark image, `--light-mode` for a light one) |
| `--accent-primary` | salmon-600 | salmon | Brand accent: link underlines, focus ring, nav underline, timeline dot, arrows, errors, negative marks, highlighted words |
| `--accent-positive` | green-700 | green | Positive marks (the "Solution" bullet) |
| `--accent-link` | = `--accent-primary` | | |
| `--bg-glass` | white 82 % | black 78 % | Mostly opaque fill for the nav pills, with a blur behind, so the text stays readable over light or dark screenshots |
| `--overlay-menu` | gray-100 | gray-900 | Mobile menu background (solid, not transparent) |
| `--overlay-thumb` | black 35 % | black 50 % | Reserved for thumbnail overlays |

**Contrast.** Default text (400) on dark is 7.0:1 on primary, 6.4:1 on secondary, 5.4:1 on tertiary and 4.4:1 on fill. Default text (500) on light is 4.8:1 on the page (primary), about 5.3:1 on a white card and 4.0:1 on fill. So: do not set default text on `--fill` below 18 px, and keep strong text for anything on a fill. Light-mode salmon (`#d03a24`) is 4.5:1 on the light page and light-mode green (`#007a1d`) is 5.1:1, so both pass for small text.

### 4.3 Gradients

Named `<intensity>-<tonality>`: intensity `soft` | `calm` | `active`, tonality `yellow` | `salmon` | `violet` | `blue` | `green` | `gray` (18 gradients; gray is cool and barely tinted), plus moods `morning` (soft-yellow), `day` (soft-blue), `meadow` (calm-green), `dusk` (calm-violet), `sundown` (active-salmon), `night` (active-blue), `fog` (soft-gray), `slate` (calm-gray), `graphite` (active-gray), `haze` (`faint-gray`: dark mode just above the card colour, light enough for dark mocks, light mode the same as fog). Shapes beyond linear, off-centre circles and ovals over the same two colours (the lighter one glows in the centre): `gradient--orb`, `--bloom`, `--horizon`, `--halo` on top of a gradient class, or `stage="dusk:orb"` in a mock. Use `class="gradient gradient--active-blue"`; tokens are `--gradient-active-blue-top` / `-bottom`. All are theme aware; text on top uses `--text-strong`. Source and recipes: `src/lib/gradients.ts`. The home stage keeps its own `--gradient-hero-*` tokens; `src/lib/pen.ts` holds the random hue pool of the home effect.

## 5. Typography

### 5.1 Families

| Role | Family | Notes |
|---|---|---|
| Body and UI | **Geist** (variable woff2, weights 300–800) | `--font-sans` |
| Headlines (`.t-title`, card titles) | **Clash Display** (woff2, Fontshare, free licence) | `--font-headline`; declared in `Base.astro`, files in `public/fonts/` |
| Spare highlight face | **Telma** | `--font-highlight`; not used for title highlights any more, kept for a quick switch back |
| Mono labels (schemas) | system mono stack | `--font-mono` |

### 5.2 Roles

Eight roles, applied with a class. The semantic level (`h1`, `h2` …) and the look are decoupled: one `h1` per page, `h2` for sections, `h3` for sub-headings, and the look comes from the class.

| Class | Size (mobile → desktop) | Line height | Weight (dark / light) | Letter spacing (dark / light) | Role |
|---|---|---|---|---|---|
| `.t-display` | 50 → 120 px | 56 → 108 px | 600 / 700 | 0 / −0.011em | Reserved display style |
| `.t-title` | 36 → 80 px | 46 → 100 px | 700 / 800 | −0.0025em / −0.0135em | H1: page and case titles |
| `.t-quote` | 30 → 56 px | 38 → 68 px | 700 / 800 | −0.0025em / −0.0135em | The design vision statement (`Quote`); highlights only coloured salmon |
| `.t-heading` | 26 → 34 px | 32 → 44 px | 700 | 0 | Section titles, company names |
| `.t-subheading` | 18 → 24 px | 26 → 32 px | 700 | 0 | Sub-headings, card titles, roles, intro paragraphs (About, Overview) |
| `.t-body` | 16 → 19 px | 25.6 → 28.5 px (phones below 768 px: 1.45 × the size, about 23.2 px at 16 px) | 300 / 400 | 0 / −0.007em | Paragraphs, lists, meta values |
| `.t-label` | 15 → 18 px | 24 → 26 px | 300 | 0 | Eyebrows, meta labels, dates, footer |
| `.t-caption` | = label | = label | 300, italic | | Image captions, `--text-default` |

All sizes are fluid (`clamp()`), so every step shrinks monotonically as the viewport narrows. Modifier: `.t-upper` (uppercase, +0.06em). Text colour: headings and strong text use `--text-strong`; body, nav and captions use `--text-default`. Bold inside text uses `--weight-emphasis` (600 dark / 700 light) and `--text-strong`.

### 5.3 Title with highlighted words

H1 titles are Clash Display; selected words turn salmon. In `PageHeader` and `CaseHero` the title text takes `*word*` markup (`highlight()` in `src/lib/site.ts`), which renders `<em>`; `.t-title em` keeps the face and weight of the headline and colours the word in `--accent-primary`. Titles in frontmatter may contain the markup; `plain()` strips it for `<title>`, labels and props that expect plain text.

- Highlight one word, two at most. Never a whole line.
- Weights and spacing follow 5.2.

### 5.4 Running text

`.prose` sets paragraph rhythm for text inside modules: `1.5em` between blocks, lists indented `1.4em` with `--space-2` between items, `strong` in the strong colour, links as text links (section 8). Numbered lists use `decimal-leading-zero` (01, 02, 03).

## 6. Spacing

| Token | px | Typical use |
|---|---|---|
| `--space-1` | 4 | Icon gaps |
| `--space-2` | 8 | List-item gap, label → value |
| `--space-3` | 12 | Heading → body inside a module |
| `--space-4` | 20 | Between modules in a section, grid row gap |
| `--space-5` | 30 | Gutter-sized gaps |
| `--space-6` | 40 | Between headline and subline on the stage |
| `--space-7` | 60 | |
| `--space-8` | 80 | |
| `--space-9` | 120 | |
| `--space-10` | 160 | |

Fluid section tokens: `--section-y` (48 → 96 px), `--chapter-gap` (80 → 160 px, between sections and from the last section to the Outcome (which is the last section); its own value, not tied to `--section-y`), `--hero-top` (60 → 160 px above the H1). Sections use `.section` (vertical padding `--section-y`); chapters sit in `.chapter-flow`. Spacing between modules comes from the parent layout, not from margins on each module.

Below 768 px `--section-y` and `--chapter-gap` are fixed and tighter (40 px and 56 px).

Section backgrounds: `.section--raised`, `.section--black` (page background), `.section--pure` (teaser sections).

## 7. Shape and elevation

| Token | Value | Use |
|---|---|---|
| `--radius-xs` | 4 px | The full-bleed cover of a project teaser (`.media-xs`), small marks (chart highlights), the focus ring |
| `--radius-s` | 8 px | Small media (`.media-s`); not used yet |
| `--radius-m` | 12 px | UI screenshots, mock windows, hero mockup (`.media-m`) |
| `--radius-l` | 16 px | Diagrams, image pairs, video, cards, embeds, stages (`.media-l`; 12 px below 768 px) |
| `--radius-pill` | 999 px | Labels (expertise pills) |
| `--shadow-screenshot` | 0 0 40 px, black 14 % light / 50 % dark | Screenshots and mocks (`.media-shadow`) |
| `--shadow-elevated` | 0 24 px 48 px −12 px, black 22 % light / 70 % dark | A card lifted on hover (project teaser) |
| `--filter-appshot` | One soft drop shadow (the 1 px outline is baked into the image) | Cutout covers and transparent PNG app shots (`.app-shot`) |

**Nested corners:** when the padding between two shapes is smaller than the outer radius, the inner shape takes the outer radius minus the padding, rounded to a token (the mocks: a 16 px stage holding 12 px windows). When the padding is at least the outer radius, the corners are too far apart to relate and any token works (the 4 px cover thumb inside a 16 px teaser with 30 px padding). Only the tokens above are used; no hard-coded radii. Doodles in the home stack use their own light drop shadow (`--doodle-shadow` in `DoodleStack`).

## 8. Links and interaction

Two kinds of link (plus nav and teaser), defined once in `base.css` (token `--accent-link` for the hovered underline):

| Element | Default | Hover / pressed |
|---|---|---|
| Text link (`.link`; every `<a>` inside `.prose`) | `--text-strong` with a 1 px underline in the same colour, offset 4 px | the underline becomes salmon and 2 px |
| Quiet link (`.link--quiet`, the footer) | `--text-default` with a 1 px underline in that colour | `--text-strong` and a 2 px salmon underline |
| Link that leaves the page (`href` starting with `http` or `mailto:`, or ending in `.pdf`; on both kinds) | as above, followed by a small arrow (↗) | as above |
| Nav item (desktop) | Pill with a blurred translucent background (`--bg-glass`, `backdrop-filter: blur(16px)`), `--text-strong`; current page on `--fill` | solid `--accent-primary`, white text in light mode, near-black in dark mode |
| Project teaser | the whole panel is the link | grows 1.5 %, border and a lifted shadow (`--shadow-elevated`) (pointer devices from 992 px, not with reduced motion) | |
| Focus | 2 px `--accent-primary` outline, 4 px offset (`:focus-visible`) on every interactive element | |
| Selection | salmon background, black text | |

### Button

Ghost pill (outline, no fill) for a page-level action or link (`.btn` in `base.css`, on an `<a>` or a `<button>`; add `.t-label` for the type). One style, no primary/secondary variants.

| State | Spec |
|---|---|
| Default | `--text-strong` text, 1 px `--text-strong` border, transparent |
| Hover | solid `--accent-primary` background and border, white text in light mode, near-black in dark mode |
| Focus | 2 px `--accent-primary` outline, 2 px offset |

Pill radius, `--space-3` / `--space-5` padding, `--weight-emphasis`. Several buttons sit in a row with a `--space-3` gap and wrap on small screens. Used under the home chat as the main navigation ("Work", "About me", "Contact", all anchors on the home page). Live reference: `/styleguide#button`.

### Icon button

One component for every label-less control (`.icon-btn` in `base.css`; never restyle it per component, only position it). Used by the Embed fullscreen button and the Video pause/play button.

| Aspect | Rule |
|---|---|
| Shape | 34 × 34 px round (`--radius-pill`), 18 px outline icon from `@tabler/icons` (`outline/…svg?raw`), no label |
| Default | transparent, icon `--text-default` |
| Hover | `--fill` background, icon `--text-strong` |
| Focus | the shared 2 px `--accent-primary` outline, 2 px offset |
| Over media (`.icon-btn--glass`) | `--bg-glass` with a 16 px blur, icon `--text-strong` (e.g. fullscreen mode) |
| Accessible name | required: `aria-label` states the action ("Pause video", "Enter fullscreen"). Never rely on the icon alone |
| Toggle | two icons: `.icon-btn__a` (default) and `.icon-btn__b`; `data-on` on the button swaps them. Update `aria-label` together with it ("Play video", "Exit fullscreen") |
| Placement | right-aligned under the media it controls (`.icon-btn--end` in a flex column, or absolutely positioned), `--space-2` below it; floats over the bottom-right corner when the media is fullscreen |
| Visibility | hidden (`hidden`) until a script knows the action works (no fullscreen API, no JS = no button) |

Live reference: `/styleguide#icon-button`.

No information is available on hover only.

## 9. Chrome

| Element | Spec |
|---|---|
| Header (`SiteHeader`) | W mark left on the home page and the styleguide; sub pages show a round back arrow instead (case studies go to the work list, other pages home). Text menu right ("Work", "About me", "Contact") in `.t-label` size `--text-nav-size` (14 → 16 px). On the home page the menu appears once the hero buttons are scrolled away. Height 54 / 56 / 64 px. Overlay menu below 768 px (`--overlay-menu`), also listing Home. Below 768 px the header hides on scroll down and returns on scroll up |
| Theme switch | Icon button in the desktop nav; "Theme" label above Dark / Light tabs in the mobile menu; see 1 |
| Footer (`SiteFooter`) | Wordmark above the text measure; copyright left, contact links (email, LinkedIn, CV) right; imprint and privacy on a second row |
| Loading bar | Salmon bar at the top of the viewport during navigation |
| Back to top | Round button with the rounded arrow (`BubbleArrow`), bottom right after one viewport of scrolling; solid salmon on hover |
| Page transition | Fade out, then fade in (`Base.astro`) |

## 10. Motion

| Effect | Spec |
|---|---|
| Section reveal | `.reveal`: scale 0.98 + 12 px rise + opacity, 700 ms `--ease-out`, on scroll-in (JS adds `.js` to `<html>`) |
| Home chat | Plays once on load: typing bubble, then the message, one after another; the navigation buttons fade in at the end |
| Teaser hover | See 8 (the former colour-split ripple is switched off, code kept in `src/lib/teaser-fx.ts`) |
| Page and loading | Fade, loading bar |

Everything respects `prefers-reduced-motion`: no reveal, no teaser hover zoom, the chat and its buttons shown at once; `--duration-reveal` becomes 0.

## 11. Graphic devices

- **Section number "— 01":** on its own line above every section heading (the Outcome included, "— 06"), Geist (`.t-number`: the body weight, 300 in dark and 400 in light mode; 24 px, 32 px from 992 px) in the accent colour, rendered by the component from the `number` prop (never typed into content). Other headings (Home, About) keep a plain em-dash marker.
- **Confidential stamp** (`Stamp`): always as delivered (white disc, black artwork), light and dark. Overlaps the hero image's bottom-right corner; decorative parts get `aria-hidden`, the stamp itself an accessible name.
- **Hand-drawn arrow** (`Arrow`): salmon, connects before/after or points to an embed. Decorative.
- **Challenge / Solution marks:** ● in `--accent-primary`, ► in `--accent-positive`, label in strong text.
- **Numbered outcome list:** `decimal-leading-zero`.
- **Doodles** (`DoodleStack`, `src/assets/doodles/`): an earlier home stage, kept in the code but not used on any page.
- **Card tints:** `--tint-yellow` … `--tint-gray`, named by `teaserTint` in a case study's frontmatter; see L1 in `02-modules.md`.

## 12. The styleguide page

`/styleguide` is part of the live site too (never indexed). It is a page of its own (logo and theme switch in the header; no back arrow and no main menu, `DocNav` takes its place). Its documentation uses the mono face, so it stands apart from the modules shown, and no divider lines: sections are set apart by generous space and numbers. `DocTitle` (number such as 3.2, group name, headline) opens each section; the first section of a group starts with a large numbered box with a 1 px `--border` outline, without colour; the box reaches out of the text column, so its text stays on the same line as every other headline. `.doc-sub` marks sub-sections, tables use alternating row fills. `DocNav` is a sticky two-row navigation (numbered groups, then the sections of the group in view). Headings, navigation and descriptions sit on the text measure; only media and wide demos go beyond it. All of it lives in `src/components/styleguide/` and is used nowhere else; a new section gets an entry in `sections.ts` (page order) and a `DocTitle`.
