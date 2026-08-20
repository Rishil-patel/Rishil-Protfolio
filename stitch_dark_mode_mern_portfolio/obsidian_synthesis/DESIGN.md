---
name: Obsidian Synthesis
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#bdc8d1'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#87929a'
  outline-variant: '#3e484f'
  surface-tint: '#7bd0ff'
  primary: '#8ed5ff'
  on-primary: '#00354a'
  primary-container: '#38bdf8'
  on-primary-container: '#004965'
  inverse-primary: '#00668a'
  secondary: '#c0c1ff'
  on-secondary: '#1000a9'
  secondary-container: '#3131c0'
  on-secondary-container: '#b0b2ff'
  tertiary: '#becee4'
  on-tertiary: '#233143'
  tertiary-container: '#a3b2c7'
  on-tertiary-container: '#364557'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c4e7ff'
  primary-fixed-dim: '#7bd0ff'
  on-primary-fixed: '#001e2c'
  on-primary-fixed-variant: '#004c69'
  secondary-fixed: '#e1e0ff'
  secondary-fixed-dim: '#c0c1ff'
  on-secondary-fixed: '#07006c'
  on-secondary-fixed-variant: '#2f2ebe'
  tertiary-fixed: '#d4e4fa'
  tertiary-fixed-dim: '#b9c8de'
  on-tertiary-fixed: '#0d1c2d'
  on-tertiary-fixed-variant: '#39485a'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 64px
    fontWeight: '800'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-sm:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  code-label:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  section-gap-desktop: 120px
  section-gap-mobile: 64px
  grid-margin: 24px
  grid-gutter: 24px
  container-max-width: 1200px
---

## Brand & Style

The brand identity centers on the "Architect of Logic"—a MERN stack developer who balances structural precision with creative execution. The design system targets technical recruiters, engineering managers, and potential collaborators who value clarity, performance, and modern web standards.

The visual style is **Tech-Minimalist with Glassmorphic accents**. It utilizes a "Deep Space" aesthetic characterized by layered obsidian surfaces, subtle light leaks, and a high-fidelity developer feel. The UI should evoke a sense of a high-end IDE or a sophisticated dashboard, utilizing "code-snippet" decorations and monospace accents to lean into the developer persona without sacrificing professional elegance.

## Colors

The palette is strictly dark-mode, rooted in deep oceanic blacks and charcoals to reduce eye strain and provide a premium canvas for vibrant accents.

- **Primary (Electric Cyan):** Used for critical actions, active states, and highlighting key technical skills.
- **Secondary (Indigo):** Used for decorative gradients, secondary CTA logic, and category tagging.
- **Backgrounds:** `#020617` serves as the base layer, while `#0f172a` is used for elevated cards and containers to create depth.
- **Accents:** Utilize the Primary and Secondary colors in gradients (e.g., `linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)`) for high-impact visual elements like icons or section headers.

## Typography

The typography system relies on a dual-font approach. **Inter** provides high readability for long-form content and professional headings. **JetBrains Mono** is introduced as a functional accent font for metadata, technical tags, and simulated code blocks to reinforce the developer aesthetic.

- **Scale:** High contrast between display titles and body text to guide the user through the project narrative.
- **Weight:** Use SemiBold (600) and Bold (700) for headlines to ensure they pop against the dark background.
- **Styling:** Headings should occasionally use a subtle text-gradient from `text_high_contrast` to `text_muted` to add a metallic, high-end feel.

## Layout & Spacing

This design system follows a **Fluid Grid** model with a max-width of 1200px. 

- **Columns:** A 12-column grid for desktop, 8-column for tablet, and 4-column for mobile.
- **Rhythm:** An 8px base unit drives all padding and margins. 
- **Section Breaks:** Use large vertical spacing (120px+) between major sections (Work, Skills, About) to allow the "Obsidian" background to act as a negative-space breather.
- **Adaptive Strategy:** On mobile, margins should be reduced to 16px-24px, and stacked layouts should replace multi-column grids for project cards.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Glassmorphism**. Shadows are used sparingly; instead, depth is created by the brightness of the surface.

- **Level 0 (Base):** `#020617` - The core application background.
- **Level 1 (Cards/Navigation):** `#0f172a` with a 1px border of `rgba(255, 255, 255, 0.05)`.
- **Level 2 (Hover States/Modals):** Glassmorphism effect. Use a background blur of 12px-20px combined with a semi-transparent fill of `#1e293b80`. 
- **Edge Highlights:** Apply a very thin (1px) "inner glow" or top-border on cards using the primary accent color at 20% opacity to simulate light hitting the edge of a screen.

## Shapes

The shape language is "Softly Technical." We avoid the extreme roundness of consumer apps and the harsh sharpness of legacy enterprise software.

- **Cards and Containers:** Use `rounded-lg` (1rem) for a modern, approachable feel.
- **Buttons and Chips:** Use `rounded-md` (0.5rem) to maintain a slightly more rigid, structured appearance.
- **Decorative Elements:** Code snippet boxes should use `rounded-sm` (0.25rem) to mimic the look of an editor tab.

## Components

### Buttons
- **Primary:** Gradient background (Cyan to Indigo), white text, no border. Subtle outer glow on hover using the primary color.
- **Secondary:** Ghost style. Transparent background with a 1px border of `text_muted`. Text color shifts to `primary_color` on hover.

### Project Cards
- Elevated surface (`Level 1`) with a subtle `Level 2` backdrop blur on the metadata overlay. 
- Image displays should have a `0.05` opacity white overlay to dim the brightness and maintain a cohesive dark aesthetic.

### Technical Chips
- Small, monospace text using `JetBrains Mono`. 
- Background: `rgba(56, 189, 248, 0.1)` with a `primary_color` border at 30% opacity.

### Inputs & Form Fields
- Dark background (`#020617`), 1px border (`#1e293b`). 
- Focus state: Border color changes to `primary_color` with a 2px outer glow.

### Code Snippets
- Used as decorative backgrounds or info-blocks. 
- Syntax highlighting colors should follow the "Night Owl" or "One Dark" theme to stay consistent with the developer aesthetic.