# ORBIT - UI/UX Design Guidelines

## Visual Direction

### Design Philosophy
ORBIT embraces an editorial, premium aesthetic inspired by Awwwards excellence, Behance quality standards, and Pinterest's discovery experience — without copying their layouts. The platform feels like a curated creative magazine, not a generic dashboard.

### Color System

#### Primary Palette
- **ORBIT Primary**: `#1A1F36` — Deep navy for primary actions, navigation
- **ORBIT Secondary**: `#2D3748` — Medium dark for backgrounds, cards
- **ORBIT Accent**: `#EF4444` — Coral red for calls-to-action, highlights (used sparingly)
- **ORBIT Light Accent**: `#F6AD55` — Amber for secondary highlights

#### Neutral Palette
- **Snow**: `#FAFAFA` — Light backgrounds, cards (light mode)
- **Slate**: `#F1F5F9` — Elevated surfaces (light mode)
- **Charcoal**: `#2D3748` — Text primary (light mode)
- **Mellow**: `#4A5568` — Text secondary (light mode)
- **Warm Slate**: `#EDF2F7` — Subtle backgrounds (light mode)
- **Obsidian**: `#1A202C` — Dark mode background
- **Cool Slate**: `#2D3748` — Dark mode surfaces
- **Warm Slate Light**: `#4A5568` — Dark mode text secondary
- **Muted**: `#718096` — Muted text, borders

#### Status Colors
- **Success**: `#10B981` — Green for likes, follows, positive actions
- **Warning**: `#F59E0B` — Amber for warnings, pending items
- **Error**: `#EF4444` — Red for errors, destructive actions
- **Info**: `#3182CE` — Blue for information, links

### Typography

#### Type Scale (Rem-based)
- **Display 1**: `4rem` (64px) - Hero main headlines
- **Display 2**: `3rem` (48px) - Section headlines, project titles
- **Display 3**: `2rem` (32px) - Sub-headlines, category names
- **Body**: `1rem` (16px) - Body text, paragraph
- **Caption**: `0.875rem` (14px) - Captions, meta info
- **Small**: `0.75rem` (12px) - Tags, tags, small labels

#### Font Families
- **Headlines**: `Inter` or `DM Sans` — Modern, geometric, highly readable
- **Body**: `Inter` or `System Font Stack` — Optimized for screens
- **Numbers/Metrics**: `DM Mono` or `Fira Code` — For code/technical display

#### Typography Guidelines
- Line height: 1.5 for body, 1.3 for headlines
- Letter tracking: Slightly tighter for headlines (-0.02em)
- All headlines use sentence case or title case consistently
- Mobile-first typography scaling

### Spacing System

#### 8-Point Scale
- `0.25rem` (4px) - Tight spacing, borders
- `0.5rem` (8px) - Compact spacing
- `1rem` (16px) - Standard spacing
- `1.5rem` (24px) - Section spacing
- `2rem` (32px) - Large section spacing
- `3rem` (48px) - Major section spacing
- `4rem` (64px) - Page padding, hero gaps
- `6rem` (96px) - Extra large gaps

#### Horizontal Padding
- Desktop: `1.5rem` (24px) on each side
- Tablet: `1rem` (16px) on each side
- Mobile: `0.75rem` (12px) on each side, or edge-to-edge for hero

### Border Radius System

#### Rounded Scale
- `0.25rem` (4px) - Small inputs, borders
- `0.375rem` (6px) - Default buttons, mild corners
- `0.5rem` (8px) - Cards, standard components
- `0.75rem` (12px) - Avatar corners, moderated corners
- `1rem` (16px) - Fully rounded avatars, modals
- `2rem` (32px) - Chips, badges, quick corners

### Shadow System

#### Elevation Scale
- `shadow-sm`: `0 1px 2px 0 rgba(0, 0, 0, 0.05)` - Subtle elevation
- `shadow`: `0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05)` - Default card elevation
- `shadow-lg`: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)` - Featured cards
- `shadow-xl`: `0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)` - Modals, drawers

### Component Guidelines

#### Buttons

**Primary Button**
- Background: ORBIT Primary (`#1A1F36`)
- Color: Snow (`#FAFAFA`)
- Hover: Darker primary (`#161c2e`)
- Active: Even darker (`#131a26`)
- Transition: `background-color 0.2s ease`
- Disabled: `opacity: 0.7`, not clickable

**Secondary Button**
- Background: Transparent
- Color: ORBIT Primary
- Border: 1px solid ORBIT Primary
- Hover: Background ORBIT Primary, color Snow
- Active: Opacity 0.8
- Transition: all 0.2s ease

**Ghost Button**
- Background: Transparent
- Color: Charcoal (`#2D3748`)
- Border: 1px solid Muted (`#718096`)
- Hover: Background Muted, color Snow

#### Forms

**Input Fields**
- Background: Snow/Frost (`#FAFAFA` or `#F8FAFC`)
- Border: 1px solid Muted (`#718096`)
- Border Radius: 0.375rem (6px)
- Height: 3.5rem (56px)
- Padding: 0 1rem
- Focus: Border ORBIT Accent (`#EF4444`), box-shadow `0 0 0 3px rgba(239, 68, 68, 0.1)`
- Invalid: Border Error (`#EF4444`), box-shadow `0 0 0 3px rgba(239, 68, 68, 0.15)`

**Textarea**
- Same as input but height: 6rem (96px) minimum
- Resizable: Vertical only (optional)

**Select**
- Same border as input
- Arrow icon at end
- Option: Same as input background

#### Cards

**Standard Card**
- Background: Snow/Frost
- Border Radius: 0.5rem (8px)
- Box-shadow: `shadow` (default)
- Border: None unless specified
- Transition: all 0.2s ease

**Featured Card**
- Background: Snow/Frost
- Border Radius: 0.5rem (8px)
- Box-shadow: `shadow-lg`
- Hover: lift shadow, transition all 0.3s ease

**Project Card**
- Background: Snow/Frost
- Border Radius: 0.5rem (8px)
- Overflow: hidden for images
- Transition: transform 0.3s ease, box-shadow 0.3s ease
- Hover: transform `translateY(-4px)`, box-shadow `shadow-lg`

#### Navigation

**Top Navigation**
- Height: 4rem (64px)
- Background: Snow/Frost
- Box-shadow: `shadow-sm`
- Link color: Charcoal (`#2D3748`)
- Active link: ORBIT Primary (`#1A1F36`)
- Hover: Muted (`#718096`)

**Sticky Navigation**
- Fixed position
- Z-index: 100
- Background on scroll: rgba(250, 250, 250, 0.95) with backdrop blur

#### Avatars

**Initials Avatar**
- Background: ORBIT Primary or Secondary
- Color: Snow
- Display: Flex, center, justify-content-center
- Aspect ratio: 1:1
- Border Radius: 50%

**Letter Avatar**
- Same structure, first 2-3 letters of name
- Gradient background optional

### Layout Guidelines

#### Desktop Layouts
- Max width: 1200px for centered content
- Sidebar: 280px on left for creator dashboards
- Content area: fluid with max-width constraints
- Grid: 12-column system with 2rem gutter

#### Tablet Layouts
- Max width: 768px
- Grid: 6-column or fluid
- Navigation: Hamburger menu collapse
- Cards: 2-column grid minimum

#### Mobile Layouts
- Full-width everything
- Grid: 1-column
- Navigation: Hamburger menu
- Cards: 1-column stack
- Touch targets: Minimum 44px height/width

### Grid Systems

#### Project Grid (Desktop)
- 3-column grid with 2rem gutter
- Card aspect ratio: 16:10 or square for varied content
- Staggered heights for visual interest

#### Project Grid (Tablet)
- 2-column grid

#### Project Grid (Mobile)
- 1-column vertical stack

#### Creator Grid (Dashboard)
- 4-column grid for projects
- 2-column grid for collections

### Animation & Interaction Guidelines

#### Entrance Animations
- Page transitions: 300ms, ease-out, using Framer Motion
- Element stagger: 50ms between each child
- Use `variants` for coordinated animations

#### Scroll Reveals
- `variants` with `transition` based on viewport
- Use `whileInView` from Framer Motion
- Offset: 60px from viewport entrance

#### Micro-interactions
- Button hover: 150ms ease
- Card hover: 200ms ease with transform
- Input focus: 200ms smooth transition
- Like animation: 150ms scale bounce on heart click

#### Page Transitions
- Cross-fade between pages
- 300ms duration
- Respect `prefers-reduced-motion`
- Use `routeAnimation` variant from layout

#### Reduced Motion
- All non-essential animations disabled
- Only critical transitions remain
- Use CSS media query: `@media (prefers-reduced-motion: reduce)`

### Iconography

#### Icon Set
- **Primary**: Lucide React (consistent, geometric)
- **Size**: 
  - Inline: 1rem (16px), 1.25rem (20px) for buttons
  - Large: 1.5rem (24px) for section icons
  - Extra large: 2rem (32px) for hero graphics

#### Common Icons
- Search: `Search`, `Menu`, `User`, `Heart`, `Message`, `Plus`, `Filter`, `Download`, `Upload`, `Settings`, `Close`, `Arrow-left`, `Arrow-right`

### Accessibility Guidelines

#### Contrast Ratios
- Normal text: Minimum 4.5:1
- Large text: Minimum 3:1
- UI components: Minimum 3:1

#### Keyboard Navigation
- Tab order logical and consistent
- Focus visible: 2px offset with ORBIT Primary color
- Escape key closes modals, dropdowns, menus

#### Screen Reader Support
- ARIA labels on interactive elements
- Descriptive alt text for all images
- Logical heading hierarchy (h1 → h2 → h3)
- Landmarks: header, main, nav, footer

#### Focus Management
- Don't trap focus unless intentional (modals)
- Return focus to opener on modal close
- Clear focus styles on custom components

### Responsive Breakpoints

| Label | Width | Characteristics |
|-------|-------|-----------------|
| `2xl` | 1536px+ | Large desktop |
| `xl` | 1280px-1535px | Desktop |
| `lg` | 1024px-1279px | Large tablet |
| `md` | 768px-1023px | Tablet |
| `sm` | 640px-767px | Small tablet/mobile |
| `xs` | <640px | Mobile phones |

## Design Token Export

All design tokens should be available as CSS variables in `src/styles/variables.scss`:
```scss
:root {
  --color-primary: #1A1F36;
  --color-secondary: #2D3748;
  --color-accent: #EF4444;
  --color-success: #10B981;
  --color-error: #EF4444;
  --neutral-snow: #FAFAFA;
  --neutral-slate: #F1F5F9;
  --neutral-charcoal: #2D3748;
  --neutral-muted: #718096;
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-full: 9999px;
}
```

## Asset Library

### Image Ratios
- Hero: 16:9 or 4:3 varied
- Project cards: 16:10, 3:2, square (mixed)
- Avatars: 1:1
- Logos: Varied, max height 40px

### Placeholder Strategy
- LQIP (Low-Quality Image Placeholder) during load
- Gradient fallback with initials for avatars
- Skeletons for content during data fetch

## Design System Components Catalog

1. **Typography** - Headings, body, captions, code
2. **Colors** - Palette, status, gradients
3. **Spacing** - Margin, padding, gap utilities
4. **Border Radius** - All radius sizes
5. **Shadows** - All elevation sizes
6. **Buttons** - Primary, secondary, ghost, disabled
7. **Inputs** - Text, select, textarea, disabled
8. **Cards** - Standard, featured, project, elevated
9. **Avatars** - Initials, letter, image
10. **Modals** - Base, focused, fullscreen
11. **Navigation** - Top bar, sidebar, footer
12. **Badges/Chips** - Tags, status, category
13. **Alerts/Toasts** - Success, error, info, warning
14. **Tables** - Default, condensed, striped
15. **Progress Bars** - Default, striped, animated