---
name: Mathys Blonbou
description: Portfolio et vitrine freelance, simple en apparence, soigné à l'usage.
colors:
  warm-black: "#100e0d"
  warm-black-surface: "#181513"
  bone: "#f2ece5"
  dust: "#a0958a"
  ash: "#6c625a"
  ember-line: "#2a2522"
  brick: "#e8674b"
  brick-ink: "#160d09"
  paper: "#f7f3ee"
  paper-surface: "#efe9e2"
  soot: "#1f1915"
  clay-muted: "#6b5f55"
  clay-faint: "#9c8f84"
  paper-line: "#e2d9cf"
  brick-deep: "#b8432c"
  brick-deep-ink: "#fff8f4"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(52px, 9.4vw, 96px)"
    fontWeight: 600
    lineHeight: 0.94
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(30px, 4.4vw, 48px)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(22px, 2.6vw, 30px)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title-small:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(18px, 2vw, 22px)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13.5px"
    fontWeight: 500
  data:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12.5px"
    fontWeight: 400
    letterSpacing: "0em"
    fontFeature: "tnum"
rounded:
  hairline: "4px"
  pill: "999px"
  round: "50%"
spacing:
  gutter: "clamp(20px, 5vw, 56px)"
  page: "1080px"
  section: "clamp(96px, 14vw, 168px)"
  section-inner: "40px"
  head: "14px"
  row: "22px"
components:
  button-primary:
    backgroundColor: "{colors.brick}"
    textColor: "{colors.brick-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "46px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "46px"
  chip-outline:
    backgroundColor: "transparent"
    textColor: "{colors.dust}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  nav-link:
    textColor: "{colors.dust}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  nav-link-active:
    backgroundColor: "{colors.warm-black-surface}"
    textColor: "{colors.bone}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.dust}"
    rounded: "{rounded.round}"
    size: "34px"
---

# Design System: Mathys Blonbou

## Overview

**Creative North Star: "The Quiet Workbench"**

A calm, left-aligned single column on a warm near-black ground (or warm paper in light theme), where nothing looks designed until you move. Typography is plain and confident, structure comes from hairline rules rather than boxes, and the craft lives in small responses: a spotlight that follows the pointer across a faint dot grid, letters that rise in once, a rail that fills as you scroll, a nav indicator that glides, a theme switch that opens as a circle from its button.

Density is low and the vertical rhythm is generous between sections and tight inside them. The system is code-led and category-standard: it competes on finish, not on concept. Confirmed rejections: centered "Salut, moi c'est" heroes, card grids, decorative section numbers, terminal and neon developer cues.

**Key Characteristics:**
- Two themes, dark by default, following the system preference until the visitor chooses.
- One brick accent, reserved for actions, focus and live states.
- One sans family for all text; mono only for dates and data.
- Hairline rules instead of cards; no decorative shadows.
- Motion answers scroll and pointer, is visible-by-default, and switches off under reduced motion.

## Colors

Warm, low-chroma neutrals with a single brick accent; both themes share roles, only values change.

### Primary
- **Brick** (dark theme) / **Deep Brick** (light theme): primary button fill, hover color for every link and outline control, focus outline, text selection, the accent rule on service hover, the filled parcours rail, the live dot and the travelling frame in the OCPP diagram. **Brick Ink** / **Deep Brick Ink** is the text set on it.

### Neutral
- **Warm Black** / **Paper**: page ground, painted by the fixed backdrop and on `html`.
- **Warm Black Surface** / **Paper Surface**: the one raised tone, used for the active nav pill, media frames and diagram boxes.
- **Bone** / **Soot**: primary text.
- **Dust** / **Clay Muted**: secondary text, intros, labels, org lines, mono data, idle nav links.
- **Ash** / **Clay Faint**: faintest text tier, sparingly.
- **Ember Line** / **Paper Line**: every hairline rule, outline control border, idle underline, scrollbar thumb.
- Atmosphere tints (sidecar only): dot grid at 11% (dark) / 13% (light) of the text color, spotlight at 13% / 10% of the accent.

### Named Rules
**The One Brick Rule.** The accent marks what you can act on or what is live: actions, hover, focus, selection, progress. It never colors a heading at rest or fills a decorative area.

**The Same Roles, Two Grounds Rule.** Every color is a role token (`--bg`, `--surface`, `--fg`, `--muted`, `--faint`, `--line`, `--accent`, `--accent-fg`) redefined per theme. Components never reference a theme-specific value directly.

## Typography

**Display Font:** Schibsted Grotesk (with system-ui, -apple-system, Segoe UI, sans-serif)
**Body Font:** Schibsted Grotesk
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SFMono-Regular, Menlo), weights 400 and 500

**Character:** A sturdy, slightly newsy grotesk carries everything, tightened heavily at large sizes; the mono is a small, quiet data voice with tabular figures.

### Hierarchy
- **Display** (600, clamp 52 to 96px, 0.94, -0.04em): the name in the hero, once per site.
- **Headline** (600, clamp 30 to 48px, 1.05, -0.035em, balanced): section titles. Case-study titles use clamp 36 to 72px at weight 500.
- **Title** (600, clamp 22 to 30px, 1.15, -0.025em): featured project. Smaller titles at 21px (services), 19px (works), 18px (parcours steps), 600, -0.015 to -0.02em.
- **Lead** (400, clamp 18 to 22px, 1.5, max 34 to 36em): hero intro, section intros (muted, 17 to 19px), about text.
- **Body** (400, 16px, 1.6): running text; detail paragraphs 15.5px at 62ch, case text 17px at 56ch.
- **Label** (500, 13.5px, muted, sentence case): small inline labels such as "Déjà fait" and project categories. In sans, not mono, not uppercase.
- **Data** (JetBrains Mono 400, 12.5px, muted, tabular): dates, periods, tech lists, project meta, footer-scale facts.

### Named Rules
**The Mono Is Data Rule.** JetBrains Mono appears only on dates, periods, tech stacks and factual metadata. Labels, navigation and headings stay in the sans.

**The Label Follows Rule.** A small label never sits above a heading as an eyebrow; on narrow screens the work category reflows after the title.

## Layout

Single column, left-aligned, inside a container of 1080px plus a fluid gutter (clamp 20 to 56px, respecting safe-area insets). Sections stack with a large gap (clamp 96 to 168px); inside a section the head (title + intro, 14px apart) sits 40px above its content. The hero holds min(68vh, 620px) on larger screens and collapses to content height under 640px.

Inside sections, structure comes from rows and columns divided by hairlines: services as three equal columns separated by vertical rules (single column under 900px), works as a 150px / fluid / auto grid of ruled rows (stacked under 640px), facts as a 180px / fluid definition grid, featured project as a two-column text and diagram split (stacked under 900px), parcours as a 1.6fr / 1fr split. The sticky header is 64px tall; anchor scrolling offsets by 88px. Nav collapses under 720px.

## Elevation & Depth

Flat. There are no box-shadows anywhere. Depth comes from three things: the single surface tone, the sticky header which gains a translucent ground (bg at 78%, 14px blur, saturate 1.2) and a bottom hairline only once the page scrolls, and the atmosphere behind everything: a fixed backdrop with a 22px dot grid, masked to show fully only within a 420px circle around the pointer, a 520px warm spotlight in the accent tint, and fine fractal grain at 6% opacity in overlay.

### Named Rules
**The No-Card Rule.** Content is never boxed in a shadowed or filled card. Grouping is a hairline above, below or between.

**The Lit Ground Rule.** The only light in the system is the pointer spotlight on the ground. Surfaces themselves do not glow or lift.

## Shapes

Two shape families. Interactive controls are fully rounded: pill buttons, pill nav links and indicator, pill outline chips (999px), a circular theme toggle and circular status dots (50%). Content is square: rules are 1px straight lines, and the only rectangles (media frame, focus outline, skip link) carry a barely-there 4 to 6px radius. The parcours rail is a 1px vertical line with 9px hollow accent-ringed nodes. Arrows are a single drawn SVG (1.6 stroke, round caps) rotated for forward, external and back.

## Components

### Buttons
Calm, pill-shaped, tactile on press.
- **Shape:** fully rounded (999px), 46px tall, 22px side padding, weight 500, with an 8px gap for an optional arrow.
- **Primary:** brick fill with brick ink text. Hover lifts 1px and mixes 12% of the text color into the fill.
- **Secondary:** 1px line border on a 60% translucent ground; hover turns the border to full text color.
- **Active:** both scale to 0.97. Transitions use the house ease-out (0.25s transform, 0.2s color).

### Chips (outline controls)
- **Style:** transparent, 1px line border, pill, muted text at 13.5 to 14.5px (copy-email button, header CV link).
- **State:** hover turns text and border brick.

### Navigation
- **Style:** slim sticky header, brand at left in 600, section links muted in 14.5px pills (6px 12px).
- **Active:** a single surface-filled, line-bordered pill glides between links (0.45s ease-out on transform and width); the current link turns to full text color.
- **Mobile:** section links hidden under 720px; brand, CV and theme toggle remain.

### Links
- **Inline:** underlined with a 1px line-colored rule at 4px offset; hover turns text brick and the rule to current color.
- **Call to action link:** text color, 500, 1.5px brick underline at 5px offset; the trailing arrow nudges 4px right on hover.
- **Big email:** clamp 22 to 44px, 500, -0.03em, 1px underline at 8px offset, brick on hover.

### Rows and columns (in place of cards)
- **Service column:** 12px internal stack, 28px padding, vertical hairline between siblings; a 1px brick rule draws across the top from the left on hover (0.5s).
- **Featured project:** whole row is the link, top hairline, title turns brick on hover and the "read" arrow nudges.
- **Work and fact rows:** ruled bottom, 16 to 22px vertical padding, baseline-aligned grid.

### Theme Toggle (signature)
34px circular outline button; the icon morphs sun to moon (core radius grows, a bite slides in, rays rotate and fade, 0.5s). The theme change itself is a circular View Transition reveal expanding from the button.

### Pointer Backdrop (signature)
Fixed full-screen ground: dot grid revealed around the pointer, warm accent spotlight following it, grain overlay. Before the first pointer move, or without a fine pointer, the spotlight rests at the upper left at 70% opacity.

### Motion
One ease: `cubic-bezier(0.22, 1, 0.36, 1)`. One entrance: the hero name letter by letter (0.9s, 28ms stagger, rise from 0.35em and 8px blur), followed by role, lead and actions fading up. Section content rises 18px from a 6px blur as it enters view, scroll-driven and visible by default where unsupported. The parcours rail fills with scroll. All of it is off under reduced motion and under `?static`.

## Do's and Don'ts

### Do:
- **Do** express every color through the role tokens so both themes stay in lockstep.
- **Do** keep the accent to actions, hover, focus, selection and live states (The One Brick Rule).
- **Do** group content with 1px hairlines in the line color, in rows or ruled columns.
- **Do** use pill shapes (999px) for every interactive control and square edges for content.
- **Do** set dates, periods, tech lists and metadata in JetBrains Mono 12.5px muted with tabular figures, and nothing else.
- **Do** make motion respond to scroll or pointer, keep content visible without it, and disable it under reduced motion.
- **Do** use the drawn SVG arrow for forward, external and back affordances.

### Don't:
- **Don't** center the hero or open with a "Salut, moi c'est" greeting.
- **Don't** build card grids or add decorative box-shadows.
- **Don't** number sections decoratively.
- **Don't** use terminal, neon or code-editor cues as decoration.
- **Don't** place a small label or metadata line above a heading as an eyebrow.
- **Don't** add a second accent hue.
