# Design Brief

**Purpose & Tone**: Modern, editorial social platform optimizing for content clarity, human connection, and scannability. Refined minimalism with warm intent — clean grids, generous whitespace, strong typography hierarchy.

## Palette

| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| Primary | `0.55 0.15 220` (teal) | `0.65 0.14 220` | CTAs, active states, engagement |
| Accent | `0.62 0.12 50` (warm coral) | `0.68 0.11 50` | Highlights, notifications, secondary |
| Destructive | `0.58 0.2 22` (red) | `0.65 0.18 22` | Delete, unfollow, clear rejection |
| Background | `0.975 0 0` (cream) | `0.13 0 0` (near black) | Page surface |
| Card | `0.995 0 0` | `0.16 0 0` | Content containers, lifted |
| Muted | `0.92 0 0` | `0.2 0 0` | Disabled, secondary text, dividers |

## Typography

| Role | Font | Usage |
|------|------|-------|
| Display | Bricolage Grotesque | Headlines, user names, feature callouts |
| Body | Inter | Posts, comments, navigation, body text |
| Mono | JetBrains Mono | Code snippets, timestamps |

## Structural Zones

| Zone | Treatment | Border | Background |
|------|-----------|--------|------------|
| Header | Navigation bar, logo, auth button | bottom border `border-border/40` | `bg-card` elevated |
| Feed/Content | Card grid (1–2 columns responsive) | `border-border/40` on cards | `bg-background` |
| Post Card | Avatar, name, content, engagement metrics | `border-border/40` | `bg-card` elevated |
| Sidebar/Discovery | User list, follow buttons | Subtle border | `bg-muted/20` alt rows |
| Footer | Links, legal, copyright | top border | `bg-muted/30` |

## Shape Language

- **Radius**: `0.5rem` (8px) for refined feel — not minimal, not excessive
- **Spacing**: 16px base unit (`p-4`), 8px micro (`gap-2`), 24px macro (`space-y-6`)
- **Shadows**: Card elevation via `shadow-sm` + `border-border/40` — no heavy glow
- **Borders**: `1px` on cards and structure, `/40` opacity on secondary surfaces

## Component Patterns

- **Post Card**: Avatar + name (headline) | content (body) | engagement metrics (text-body-sm, muted)
- **Button States**: Primary teal for action, accent coral for secondary, destructive red for delete
- **Input Fields**: `bg-input` border, focus ring in primary teal
- **Engagement**: Like button uses accent coral when active, heart icon, count in muted text

## Motion & Transitions

- **Base Transition**: `transition-smooth` class (0.3s cubic-bezier) on interactive elements
- **Feed Load**: Staggered fade-in for post cards (no bounce)
- **Hover States**: Subtle scale (1.02) + shadow increase on cards

## Constraints

- No gradients (solid colors only)
- No full-page blur or glassmorphism
- No animated backgrounds
- High contrast for accessibility (WCAG AA+)
- Responsive mobile-first (`sm:`, `md:`, `lg:` breakpoints)

## Signature Detail

**Card-based feed with clear visual rhythm**: Each post is a contained surface with avatar prominence, content in readable measure (60–70 characters), and engagement metrics clearly separated below. Minimal borders + subtle shadows create layering without visual noise. The feed breathing (whitespace, card gaps) is the signature — it makes content feel valuable and readable.
