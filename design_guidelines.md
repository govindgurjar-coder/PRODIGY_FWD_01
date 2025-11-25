# Design Guidelines: Secure User Authentication System

## Design Approach
**System Selected:** Modern SaaS Design System (Linear/Notion-inspired)
**Rationale:** Authentication systems prioritize trust, clarity, and efficiency. A clean, minimal approach with strong typography and clear hierarchy builds user confidence.

## Typography
- **Primary Font:** Inter or IBM Plex Sans via Google Fonts
- **Headings:** Font weight 600-700, sizes: 2xl (forms), 3xl (page titles), 4xl (dashboard welcome)
- **Body Text:** Font weight 400, base size for form labels and instructions
- **Input Fields:** Font weight 400, matching body size for consistency
- **Error Messages:** Font weight 500, text-sm, paired with error icons

## Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, and 8 for consistency
- Form spacing: gap-6 between form fields
- Section padding: p-8 for cards, p-6 for compact areas
- Page margins: Container with max-w-md for auth forms, max-w-6xl for dashboard

## Core Components

### Authentication Pages (Login/Register)
- Centered layout with single-column form
- Card component: max-w-md, rounded-lg borders, subtle shadow
- Form structure: Stacked inputs with clear labels above each field
- Input fields: Full-width, rounded borders, adequate padding (p-3)
- Primary button: Full-width, substantial height (h-12), positioned at form bottom
- Secondary links: Text links below form for "Already have account?" / "Need to register?"
- Logo/Brand placement: Centered above form card
- Background: Subtle gradient or minimal pattern (non-distracting)

### Dashboard Layout
- Sidebar navigation (left-aligned, w-64)
  - Logo at top with p-6
  - Navigation items with py-3 px-4, rounded corners on hover
  - User profile section at bottom
- Main content area (flex-1)
  - Top bar: User greeting, role badge, logout button (right-aligned)
  - Content grid: 2-3 column card layout for dashboard widgets
  - Cards: Rounded, bordered, p-6, hover lift effect

### Admin-Only Sections
- Clear visual hierarchy distinguishing admin features
- Badge component indicating "Admin Only" with distinct styling
- Separated sections or bordered containers for privileged content
- Table layout for user management (if implemented)

### Form Components
- Input fields with:
  - Label (text-sm, font-medium, mb-2)
  - Input container (border, rounded, focus ring)
  - Icon support (email icon, password lock icon, positioned left)
  - Error state with red accent and helper text below
- Password field with show/hide toggle icon (right-aligned)
- Checkbox for "Remember me" (optional login feature)

### Alert/Notification System
- Toast-style notifications: Fixed position top-right
- Success: Green accent, checkmark icon
- Error: Red accent, warning icon
- Auto-dismiss after 4 seconds
- Stacked if multiple alerts appear

### Navigation & Headers
- Top navigation: Minimal header with logo (left), user menu (right)
- Breadcrumbs on dashboard pages for multi-level navigation
- Mobile: Hamburger menu collapsing sidebar navigation

## Component Library

**Buttons:**
- Primary: Solid fill, font-medium, px-6 py-3
- Secondary: Border only, transparent background
- Danger: For logout/delete actions

**Cards:**
- Standard: Rounded borders, subtle shadow, white background
- Interactive: Hover state with slight elevation increase

**Forms:**
- Consistent input height (h-12)
- Error states with inline validation feedback
- Submit buttons disabled during processing

**Icons:**
- Use Heroicons via CDN
- Icon size: 20px (w-5 h-5) for inline, 24px (w-6 h-6) for prominent actions

**Role Badges:**
- Pill-shaped (rounded-full)
- Compact sizing (px-3 py-1, text-xs)
- Positioned near username displays

## Animations
Minimal and purposeful only:
- Form submission: Button loading state with spinner
- Page transitions: Simple fade-in on dashboard load
- Toast notifications: Slide-in from top-right
- No scroll animations or decorative effects

## Images
**No hero images required.** This is a functional authentication system where clarity and form usability take priority over visual imagery. Focus remains on clean form design and intuitive dashboard layouts.