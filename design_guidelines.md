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
- Day cards with time slots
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
- Error states with icons
- Required field indicators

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
- Success (completed), Warning (in progress), Neutral (scheduled), Error (missed)

---

## Images & Visual Assets

**Dashboard Illustrations**:
- Empty states: Friendly illustrations for "No sessions scheduled" or "No patients assigned"
- Onboarding: Step-by-step visual guides

**Therapy Game Thumbnails**:
- Square aspect ratio (1:1)
- Consistent size across cards (w-16 h-16 for small previews, w-32 h-32 for detailed views)

**Profile Avatars**:
- Circular, fallback to initials with soft backgrounds
- Sizes: xs (w-8), sm (w-10), base (w-12), lg (w-16), xl (w-20)

---

## Icons
**Library**: Heroicons (outline for general UI, solid for emphasis)
- Navigation: Home, Calendar, Users, Settings, ChartBar
- Actions: Play, Pause, Check, Plus, Edit, Trash
- Status: CheckCircle, ExclamationCircle, Clock, XCircle

---

## Accessibility & Animation

**Contrast**: Minimum 4.5:1 for body text, 3:1 for large text
**Focus Indicators**: Visible 2px outline with offset on all interactive elements
**Touch Targets**: Minimum 44×44px for all interactive elements
**Animation**: Use sparingly - 200ms ease for hover states, 300ms for modals, brief success confirmations (500ms)

---

## Role-Based Visual Differentiation

**Therapist Interface**: Information-dense layouts with full sidebar navigation
**Patient Interface**: Spacious layouts with larger touch targets, simplified navigation, motivational elements with progress celebrations