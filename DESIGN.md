# Design Brief

## Direction

Industrial Professional — A construction dashboard built for clarity, focus, and safety-inspired visual hierarchy.

## Tone

Utilitarian with refined edges. Dark-mode-first for reduced eye strain on job sites. No playfulness; every element serves function.

## Differentiation

Construction orange accent (high-visibility, safety-inspired) cuts through dark slate interface; structural card depth zones guide user attention from info → action → alerts.

## Color Palette

| Token       | OKLCH           | Role                                    |
| ----------- | --------------- | --------------------------------------- |
| background  | 0.12 0 0        | Deep charcoal, main surface             |
| foreground  | 0.94 0 0        | Near-white text, high contrast          |
| card        | 0.16 0 0        | Elevated container surface              |
| primary     | 0.72 0.09 254   | Slate blue, controls & secondary CTA   |
| accent      | 0.62 0.24 44    | Construction orange, primary action    |
| destructive | 0.65 0.19 22    | Alert red, critical system state       |

## Typography

- Display: Space Grotesk — headings, navigation, high-hierarchy text
- Body: Plus Jakarta Sans — form labels, descriptions, data table content
- Scale: h1 `text-3xl font-bold`, h2 `text-xl font-semibold`, body `text-sm font-normal`, meta `text-xs`

## Elevation & Depth

Cards sit on `bg-card` (0.16 OKLCH) above `bg-background` (0.12 OKLCH), creating subtle depth. Single `shadow-sm` (xs) on cards; no stacked shadows. Border `border-border` (0.25 OKLCH) adds definition.

## Structural Zones

| Zone       | Background     | Border           | Notes                                                |
| ---------- | -------------- | ---------------- | ---------------------------------------------------- |
| Header     | card (0.16)    | border-b         | White text, tight padding, no right-side decoration |
| Sidebar    | card (0.16)    | border-r         | Collapses to icon-only on mobile; active state bold |
| Content    | background     | —                | Alternates `bg-background` + `bg-card` per section  |
| Form      | card (0.16)    | border all-sides | Consistent input height, label above field          |

## Spacing & Rhythm

`gap-4` between major sections, `gap-2` within form groups. Padding: `p-4` for cards, `p-6` for page sections. Micro-spacing: `gap-1` for inline elements. No large gaps; visual rhythm from section alternation.

## Component Patterns

- Buttons: Primary (orange, `btn-primary`) for main action, secondary (border) for alternatives. `hover:opacity-90` on accent, `hover:bg-muted` on secondary.
- Cards: `card-elevated` utility — `bg-card`, `border`, `rounded-lg`, `shadow-sm`. No inner gradients.
- Badges: `.badge-critical` (red), `.badge-warning` (yellow), `.badge-info` (blue). Icon-optional, text-first.
- Forms: Labels above inputs. Input: `bg-input` (0.25 OKLCH), `border-border`, `rounded-md`. Focus: `ring-2 ring-accent`.

## Motion

Entrance: Fade + subtle slide (fade-in over 0.2s on page load). Hover: `transition-smooth` (all 0.3s) on buttons/links. Decorative: None; loading states use Tailwind `animate-pulse` only.

## Constraints

- Max chart colors: 5 (chart-1 to chart-5; orange, blue, teal, red, purple for data variety).
- Sidebar: Always visible on desktop (lg+), collapse to icon-only on mobile (sm/md).
- Dark mode only; no light mode toggle.
- No custom shadows beyond `shadow-sm`; no blur or glow effects.

## Signature Detail

Construction orange accent applied sparingly — only primary CTAs, active nav states, and critical alerts — creating visual focus without visual noise.
