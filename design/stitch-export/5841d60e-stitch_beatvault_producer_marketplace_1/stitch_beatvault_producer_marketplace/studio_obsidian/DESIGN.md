---
name: Studio Obsidian
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#383939'
  surface-container-lowest: '#0d0e0e'
  surface-container-low: '#1a1c1c'
  surface-container: '#1f2020'
  surface-container-high: '#292a2a'
  surface-container-highest: '#343535'
  on-surface: '#e3e2e2'
  on-surface-variant: '#bac9cd'
  inverse-surface: '#e3e2e2'
  inverse-on-surface: '#2f3130'
  outline: '#859397'
  outline-variant: '#3c494c'
  surface-tint: '#1bd9f6'
  primary: '#8cebff'
  on-primary: '#00363e'
  primary-container: '#00d4f0'
  on-primary-container: '#005764'
  inverse-primary: '#006877'
  secondary: '#a0c9ff'
  on-secondary: '#003259'
  secondary-container: '#005592'
  on-secondary-container: '#9fc9ff'
  tertiary: '#ffd4cb'
  on-tertiary: '#591c10'
  tertiary-container: '#ffad9d'
  on-tertiary-container: '#81392c'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#a2eeff'
  primary-fixed-dim: '#1bd9f6'
  on-primary-fixed: '#001f25'
  on-primary-fixed-variant: '#004e5a'
  secondary-fixed: '#d2e4ff'
  secondary-fixed-dim: '#a0c9ff'
  on-secondary-fixed: '#001c37'
  on-secondary-fixed-variant: '#00497f'
  tertiary-fixed: '#ffdad3'
  tertiary-fixed-dim: '#ffb4a5'
  on-tertiary-fixed: '#3d0702'
  on-tertiary-fixed-variant: '#773124'
  background: '#121414'
  on-background: '#e3e2e2'
  surface-variant: '#343535'
typography:
  display-hero:
    fontFamily: Outfit
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Outfit
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Outfit
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Outfit
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Outfit
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Outfit
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  title-lg:
    fontFamily: Outfit
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: 0em
  body-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0em
  body-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-numeric:
    fontFamily: Outfit
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-sm:
    fontFamily: Geist
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 0.75rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The visual identity embodies an elevated studio luxury aesthetic tailored for high-end audio engineering, digital beat marketplaces, and creative software. It bridges the precision of technical workstation environments (DAWs, modular audio gear) with the immersive, media-centric polish of modern streaming platforms. The interface must communicate surgical precision, infinite dynamic range, and premium creative confidence.

### Target Audience & Emotional Impact
Designed for sound designers, modern music producers, recording engineers, and label A&R scouts. The design system evokes:
- **Immersive Focus:** An ultra-dark, low-distraction canvas that reduces eye strain during marathon studio sessions.
- **Electrified Precision:** Vivid, luminous cyan feedback that gives tactile, immediate validation to sound triggers, active tracks, and commerce interactions.
- **Tactile High Fidelity:** Sleek, brushed surfaces, hairline micro-dividers, and luminous states mimicking bespoke studio audio rack-units.

### Style Archetype: Elevated Technical Luxury
The style combines minimal, dark-mode-first architecture with glassmorphic depth, razor-thin borders, and focused ambient light. It rejects flat utilitarianism in favor of deep obsidian layers, glowing indicators, crisp geometric titling, and micro-engineered typographic hierarchies.

## Colors

The color palette is architected on an ultra-deep obsidian baseline (`#050606`), engineered specifically to make visual audio waveforms, spectral displays, and cover art dominate the viewport without optical friction.

### Palette Architecture & Roles

- **Primary (`#00D4F0`):** Electric studio cyan. Reserved strictly for primary callouts, playback states, audio metering peaks, active transport toggles, and critical purchase pathways.
- **Secondary (`#82BBFF`):** Atmospheric sky blue. Applied to secondary interactive elements, informational tags, auxiliary audio waveforms, and collaborative presence indicators.
- **Tertiary (`#FF9E8B`):** Warm sunset coral. Used strategically for sample pack genre badges, licensing highlights, limited drops, and promotional callouts.
- **Canvas & Surface Tiering:**
  - `Background (#050606)`: Deep abyss canvas. The foundation layer.
  - `Surface Tier 1 (#181A1B)`: Primary elevated containers, persistent audio transport docks, modal dialogs, and card backgrounds.
  - `Surface Tier 2 (#1E2122)`: Inset waveform visualizers, track table alternate rows, search bars, and utility controls.
  - `Line / Hairline Borders (#262B2C)`: Neutral 1px separation lines defining structural boundaries.
- **Text & Foreground (Ink):**
  - `Ink High-Contrast (#F6F8F9)`: Track titles, prices, critical values, and active labels.
  - `Ink Muted (#AAAFB0)`: Producer credits, BPM/key metadata, secondary metrics, and timestamps.
- **Semantic Feedback:**
  - `Success (#61DF84)`: Stem download complete, license secured, system connected.
  - `Warning (#FFC047)`: Audio clipping threshold, expiring exclusive reserve.
  - `Danger (#FF676F)`: Track deletion, failed payment, license revocation.

## Typography

The typographic system utilizes a deliberate tension between the modern geometric presence of **Outfit** for structural titles and impactful numbers, and the precise, monoline engineering of **Geist** for dense audio metadata, license parameters, and system UI.

### Typographic Hierarchy Rules
- **Display & Headlines (Outfit):** Set with tight tracking (`-0.03em` to `-0.015em`) to produce a clean, sculpted feel. Applied to artist titles, release names, hero pricing, and section mastheads.
- **Body & Workstation Reading (Geist):** Optimized for low-light legibility and dense tabular displays. Delivers clear distinction between numerals, glyphs, and technical variables (e.g., sample rates, kilobits per second, BPM, and musical key notations).
- **Tabular & Numeric Displays:** All BPM indicators, timestamps (03:42), audio loudness (LUFS), and licensing fees utilize `label-numeric` set in Outfit or Geist with tabular figures enabled (`font-variant-numeric: tabular-nums`) to prevent horizontal jitter during live audio scrub and dynamic playback.

## Layout & Spacing

The layout model establishes a balanced, media-first grid that supports fluid horizontal discovery carousels, structured tabular beat listings, and persistent utility controls.

### Grid Architecture
- **Desktop (>= 1280px):** 12-column responsive fluid grid with `margin: 2rem` and `gutter: 1.5rem`. Max-content width constrained to `1600px` for high-resolution displays.
- **Tablet (768px - 1279px):** 8-column grid with `margin: 1.5rem` and `gutter: 1rem`. Side navigation collapses to an icon dock.
- **Mobile (< 768px):** 4-column layout with `margin: 1rem` and `gutter: 0.75rem`. Audio player docks flush to bottom screen boundaries with safe-area hardware insets.

### Spatial Rhythms
Spacing adheres to a strict 4px/8px module:
- `space-xs (4px)`: Micro-gaps between audio format badges (WAV, MP3, STEMS) and icon-to-text baselines.
- `space-sm (8px)`: Padding inside compact inputs, playlist row vertical insets, chip clusters.
- `space-md (16px)`: Standard card padding, media metadata gutters, track list vertical separation.
- `space-lg (24px)`: Panel insets, modal internal padding, widget division.
- `space-xl (40px)`: Vertical spacing between distinct catalog sections, carousel rows, and pricing matrices.

## Elevation & Depth

Depth is established through dark surface stacking, subtle ambient lighting, and razor-sharp hairlines, rather than traditional drop shadows.

### Surface Tiers & Stacking
1. **Tier 0 (Canvas Base - `#050606`):** The ground plane. Pure background where ambient artwork glow dissipates.
2. **Tier 1 (Surface Deck - `#181A1B`):** Standard container plane for beat cards, catalog panels, and playlist groups. Surrounded by a 1px border of `#262B2C`.
3. **Tier 2 (Elevated Active / Floating - `#1E2122`):** Dropdown menus, contextual popovers, active drag states, and hovering beat items. Elevated with an ambient shadow: `0 12px 32px -4px rgba(0, 0, 0, 0.7)`.
4. **Tier 3 (Persistent Master Controls):** The global audio player bar and modal viewports float above standard layers. Uses frosted surface layering with `backdrop-filter: blur(16px)` over an 85% alpha `#181A1B` fill, pinned with a top edge highlight of `1px solid rgba(255, 255, 255, 0.08)`.

### Ambient Accent Glows
Interactive audio elements employ luminous cyan energy:
- **Active / Playing State Glow:** Primary action triggers project a tight cyan luminescent aura: `box-shadow: 0 0 20px rgba(0, 212, 240, 0.35)`.
- **Waveform Active Envelope:** Played sections of audio waveforms emit an internal glow effect alongside high-opacity fills.

## Shapes

The geometric architecture is built on a `roundedness: 2` scale, pairing smooth 8px corners with extended radii on cards, panels, and pills to balance ergonomic software design with sleek consumer electronics.

### Radius System
- **Base Element Corner (`rounded-md: 0.5rem / 8px`):** The core primitive. Applied to text inputs, table cell hover highlights, inline badges, and buttons.
- **Container Corner (`rounded-lg: 1rem / 16px`):** Used for beat pack cards, track detail drawers, audio visualizer modules, and modal containers.
- **Hero & Floating Modules (`rounded-xl: 1.5rem / 24px`):** Applied to featured hero banners, floating master transport decks, and checkout panels.
- **Full Radius (`rounded-full: 9999px`):** Reserved for playback play/pause circular buttons, tag pills, user avatar indicators, and scrubber thumb handles.

## Components

### Buttons & Interactive Controls
- **Primary Action (Buy / License / Master Play):**
  - Background: `#00D4F0`, Text: `#001A1F` (Outfit Medium, 14px), Radius: `0.5rem`.
  - Hover: Opacity brightness increased; glow effect active (`box-shadow: 0 0 16px rgba(0, 212, 240, 0.4)`).
  - Active: Scale down to `0.98`.
- **Secondary Action (Add to Cart / Stems Preview):**
  - Background: `transparent`, Border: `1px solid #262B2C`, Text: `#F6F8F9`.
  - Hover: Border color transitions to `#82BBFF`, subtle surface tint of `rgba(130, 187, 255, 0.08)`.
- **Icon / Transport Triggers:**
  - Round circular controls (36px to 48px). Neutral state: `#1E2122` background with `#F6F8F9` icon. Active playing state: `#00D4F0` background with `#001A1F` icon.

### Track Rows & Audio Lists
- **Structure:** 64px height single-row container on desktop with hairline border-bottom (`#262B2C`).
- **Columns:** Artwork (44px square, `rounded-md`), Play trigger overlay, Track Title (`#F6F8F9`) + Artist (`#AAAFB0`), BPM & Key pills, Mini Waveform Scrubber (adaptive width), Price / Quick Buy pill button.
- **Hover & Active States:** Row background shifts to `#1E2122` on hover. When track is actively playing, row background becomes `#003038` with a 2px left border accent in `#00D4F0`.

### Audio Waveform Scrubber
- Consists of dense vertical bars representing amplitude data.
- **Unplayed Section:** `#262B2C` or `#1E2122`.
- **Played Section:** Solid `#00D4F0` with subtle vertical gradient.
- **Hover Indicator:** Scrub head displays exact minute:second marker in a floating tooltip pill (`#181A1B` with `#F6F8F9` text).

### Chips & Filter Pills
- Compact metadata triggers (e.g., `Trap`, `140 BPM`, `F Minor`, `Royalty-Free`).
- Background: `#181A1B`, Border: `1px solid #262B2C`, Typography: `Geist 12px`, Text: `#AAAFB0`.
- Selected State: Background `#003038`, Border `#00D4F0`, Text `#00D4F0`.

### Cards (Beat Packs, Producer Kits, Presets)
- Surface: `#181A1B`, Border: `1px solid #262B2C`, Radius: `1rem` (`rounded-lg`).
- Internal layout: Top 1:1 aspect media artwork container with subtle zoom on card hover. Bottom body area with item title, creator, genre badge, audio sample play overlay, and price tier anchor.

### Input Fields & Search
- Background: `#1E2122`, Border: `1px solid #262B2C`, Radius: `0.5rem`, Text: `#F6F8F9`, Placeholder: `#AAAFB0`.
- Focus State: Border color `#00D4F0`, subtle focus halo `0 0 0 1px #00D4F0`. Includes prefix icon slot for search glass or harmonic key picker.

### Persistent Audio Dock (Master Transport)
- Fixed bottom shelf spanning viewport width minus screen margins, or floating 16px above bottom screen margin.
- Glassmorphic surface (`#181A1B` at 90% opacity, `backdrop-filter: blur(16px)`), top boundary `1px solid #262B2C`.
- Integrates current track cover art, title, play/pause/skip buttons, interactive full-width scrubber, volume slider, and instant "License Now" checkout pill.