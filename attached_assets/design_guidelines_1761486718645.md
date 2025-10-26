# RehabVerse Application - Design Guidelines

## Design Approach: Healthcare-Optimized Design System

**Foundation**: Material Design 3 principles adapted for healthcare contexts, prioritizing clarity, accessibility, and trust-building while maintaining a modern, approachable aesthetic.

**Key Principles**:
- Clinical Precision: Clear information hierarchy for medical data
- Calming Presence: Soft, reassuring visual language
- Accessible First: WCAG 2.1 AA compliance minimum
- Role Clarity: Distinct visual identities for therapist vs. patient interfaces

---

## Typography System

**Font Families**:
- Primary: Inter (Google Fonts) - for UI elements, labels, body text
- Display: Plus Jakarta Sans (Google Fonts) - for headings, hero sections

**Type Scale**:
- Display Large: 3xl/4xl - Dashboard welcome headers
- Heading 1: 2xl - Page titles
- Heading 2: xl - Section headers, card titles
- Heading 3: lg - Subsections, therapy session names
- Body Large: base - Primary content, therapy descriptions
- Body: sm - Secondary information, timestamps
- Caption: xs - Metadata, helper text

**Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)

---

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section margins: mb-8, mb-12
- Card spacing: gap-4, gap-6
- Form field gaps: space-y-4

**Grid Structure**:
- Container: max-w-7xl with px-4 to px-8
- Dashboard columns: 12-column grid
- Therapist view: 3-column layout (sidebar, main, patient panel)
- Patient view: 2-column layout (schedule, content)
- Mobile: Single column stack

**Breakpoints**:
- Mobile: base (< 768px)
- Tablet: md (768px - 1024px)
- Desktop: lg (1024px+)

---

## Component Library

### Authentication Pages
**Login/Signup**: Centered card layout (max-w-md), split-screen aesthetic with illustration/image on left (hidden on mobile), form on right
- Logo placement: Top center of form card
- Social auth buttons: Full width, stacked, with provider icons
- Divider: "or continue with email" between social and form
- Form fields: Generous spacing (space-y-4), clear labels above inputs
- Primary CTA: Full-width button at bottom
- Footer links: Small, centered (terms, privacy, help)

### Navigation
**Therapist Dashboard**:
- Fixed sidebar (w-64): Vertical navigation, profile section at top, main nav items, settings at bottom
- Top bar: Search, notifications, quick actions, profile dropdown
- Icons: Heroicons for all navigation items

**Patient Dashboard**:
- Simplified top navigation: Logo left, main nav center, profile right
- Mobile: Hamburger menu with overlay drawer

### Dashboard Components
**Welcome Section**: 
- Therapist: Name greeting, quick stats row (total patients, active sessions today, pending reviews)
- Patient: Personalized welcome, today's progress circle, upcoming session card

**Therapy Schedule Calendar**:
- Weekly view grid showing assigned sessions
- Day cards with time slots, color-coded by therapy type
- Each session card: Time, therapy name, game/exercise thumbnail, status badge
- "Start Session" button for active sessions

**Patient Roster (Therapist)**:
- Card-based grid (3 columns desktop, 2 tablet, 1 mobile)
- Patient cards: Avatar/initial, name, assigned therapies count, last session date, quick action buttons
- Search and filter bar above grid

**Therapy Routine Builder (Therapist)**:
- Left panel: Exercise library with search/filter
- Center: Drag-and-drop schedule builder (timeline view)
- Right panel: Exercise details and parameters
- Bottom: Save/assign actions

**Progress Tracking**:
- Line charts for performance metrics over time
- Achievement badges display
- Milestone cards with completion percentages

### Form Elements
**Input Fields**:
- Floating labels or top-aligned labels
- Border style with focus states
- Helper text below field
- Error states with icons and red accent
- Required field indicators (asterisk)

**Buttons**:
- Primary: High contrast, rounded-lg
- Secondary: Outlined variant
- Sizes: sm, base, lg for context-appropriate usage
- Icons: Leading or trailing based on context

**Cards**:
- Subtle shadow (shadow-sm)
- Rounded corners (rounded-lg)
- Padding: p-6
- Hover state: Slight shadow elevation for interactive cards

**Modals/Dialogs**:
- Backdrop overlay with blur
- Centered modal with max-w-2xl
- Close button top-right
- Action buttons bottom-right

### Data Display
**Tables**:
- Striped rows for readability
- Sticky header
- Row hover states
- Action column with icon buttons
- Pagination at bottom

**Status Badges**:
- Rounded-full with px-3 py-1
- Icon + text combination
- Color-coded: Success (completed), Warning (in progress), Neutral (scheduled), Error (missed)

---

## Images & Visual Assets

**Hero Section** (Authentication Pages):
- Split-screen layout with image/illustration occupying 50% width on desktop
- Image content: Supportive therapy imagery - hands performing exercises, therapist-patient interaction, or abstract wellness illustrations
- Treatment: Subtle gradient overlay to ensure text legibility if overlaid

**Dashboard Illustrations**:
- Empty states: Friendly illustrations for "No sessions scheduled" or "No patients assigned"
- Onboarding: Step-by-step visual guides for first-time users

**Therapy Game Thumbnails**:
- Square aspect ratio (1:1)
- Consistent size across cards (w-16 h-16 for small previews, w-32 h-32 for detailed views)
- Source: Game screenshots or custom iconography representing each therapy type

**Profile Avatars**:
- Circular, fallback to initials with soft background colors
- Sizes: xs (w-8), sm (w-10), base (w-12), lg (w-16), xl (w-20)

---

## Icons
**Library**: Heroicons (outline for general UI, solid for emphasis)
- Navigation: Home, Calendar, Users, Settings, ChartBar
- Actions: Play, Pause, Check, Plus, Edit, Trash
- Status: CheckCircle, ExclamationCircle, Clock, XCircle
- Medical: Heart, ClipboardList, BeakerFlask

---

## Accessibility Specifications

**Contrast**: Minimum 4.5:1 for body text, 3:1 for large text
**Focus Indicators**: Visible 2px outline with offset on all interactive elements
**Form Labels**: Always associated with inputs, never placeholder-only
**Alt Text**: Descriptive text for all images and icons
**Keyboard Navigation**: Logical tab order, skip links for main content
**Screen Reader**: ARIA labels for icon-only buttons, status announcements for dynamic updates
**Touch Targets**: Minimum 44×44px for all interactive elements

---

## Animation Guidelines
**Use Sparingly**: Only for meaningful feedback
- Transitions: 200ms ease for hover states, 300ms for modals
- Loading states: Subtle spinner or skeleton screens
- Success confirmations: Brief check animation (500ms)
- NO: Scroll animations, decorative movements, auto-playing elements

---

## Role-Based Visual Differentiation

**Therapist Interface**:
- Accent: Professional teal/blue tones
- Density: Information-dense layouts with more data per screen
- Navigation: Full sidebar with expanded options

**Patient Interface**:
- Accent: Warm, encouraging purple/blue tones
- Density: Spacious layouts with larger touch targets
- Navigation: Simplified with focus on today's tasks
- Motivational elements: Progress celebrations, encouraging copy

---

## Production Quality Standards
- Pixel-perfect alignment using spacing primitives
- Consistent component sizing across similar elements
- Professional medical imagery (no stock clichés)
- Polish: Smooth state transitions, loading feedback, error handling
- Comprehensive: All user flows fully designed (empty states, error states, success states)