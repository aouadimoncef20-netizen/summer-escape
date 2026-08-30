# 🗺️ Summer Escape Travel — Complete Development Roadmap

> Generated from full codebase audit across 40 files (35 components, 9 hooks, 4 data files, 2 CSS files).
> Each item is tagged with priority (🔴 Critical / 🟡 Important / 🟢 Enhancement) and category.

---

## PHASE 1 — Foundation & Critical Fixes
_Things that are broken, misleading, or legally required. Do these first._

### 1.1 Bug Fixes
- [ ] **`FAQ.jsx` line 14** — `columns` prop is dead code (always renders `'1fr'`). Fix the conditional or remove the prop.
- [ ] **`site.js`** — `featured` package references "Mediterranean Odyssey" (Italy/Greece) — destinations the agency doesn't sell. Replace with a real package.
- [ ] **`site.js`** — `emailAlt: 'help@travel.com'` is a placeholder domain. Fix to match the real brand.
- [ ] **`site.js`** — Phone `+213 (0) 555 123 456` uses US fiction prefix. Replace with real number.
- [ ] **`ErrorBoundary.jsx`** — "Reload Page" button only clears React state, doesn't actually reload. Use `window.location.reload()`.
- [ ] **`destinations.js` line 204** — Verify the `kids\'` escape is correct (was fixed by agent).
- [ ] **`App.jsx` SEO** — `dest.about?.intro` doesn't exist (about is an array). Fix meta description fallback for destinations.
- [ ] **`Contact.jsx`** — Social links all `href="#/"` — placeholders. Either add real URLs or hide them.

### 1.2 Legal & Compliance
- [ ] Add **Privacy Policy** page (required — contact form + newsletter collect emails)
- [ ] Add **Terms & Conditions** page
- [ ] Add **Cookie Policy** page
- [ ] Add cookie consent banner (GDPR/ePrivacy compliance)
- [ ] Add `footer` links to legal pages in `site.js`

### 1.3 SEO — Open Graph & Twitter Cards
- [ ] Add `og:title`, `og:description`, `og:image`, `og:url`, `og:type` meta tags to every route
- [ ] Add `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image` meta tags
- [ ] Add destination-specific OG images (at least one per destination)
- [ ] Set `document.title` for 404 page: "Page Not Found — Summer Escape Travel"

### 1.4 SEO — Structured Data (JSON-LD)
- [ ] Add `Organization` schema (company name, logo, address, phone, social)
- [ ] Add `FAQPage` schema on every page that has FAQs
- [ ] Add `BreadcrumbList` schema for navigation
- [ ] Add `TouristTrip` / `TravelAction` schema for packages
- [ ] Add `LocalBusiness` schema for the Algiers office

### 1.5 Data Completeness
- [ ] Add `seoTitle` and `seoDescription` fields to each destination in `destinations.js`
- [ ] Add `alt` text to all image references in data files
- [ ] Add `tags` / `categories` to destinations (beach, adventure, culture, family)
- [ ] Add `coordinates` (lat/lng) to destinations for future map integration
- [ ] Add `slug` field separate from `id` to destinations
- [ ] Fix `reviewsCount` — change from string "2.4k reviews" to number, format in component
- [ ] Fix inconsistent `duration` between destination-level and package-level
- [ ] Make `relatedDestinations()` smarter (same continent, similar price, complementary)
- [ ] Add real social profile URLs to `site.js`
- [ ] Deduplicate footer links (3 items all point to `/contact`)

---

## PHASE 2 — Accessibility (a11y)
_Make the site usable by everyone. WCAG 2.1 AA compliance._

### 2.1 Reduced Motion (HIGH PRIORITY)
Add `prefers-reduced-motion` handling to **9 components** that currently have none:

- [ ] **`AnimatedSection.jsx`** — Check `useReducedMotion()`, skip animation, show content immediately
- [ ] **`TextReveal.jsx`** — Show full text immediately, no character/word animation
- [ ] **`SmoothReveal.jsx`** — Show content immediately
- [ ] **`StaggerReveal.jsx`** — Show all children immediately
- [ ] **`MagneticButton.jsx`** — Disable cursor-follow effect
- [ ] **`ImageParallax.jsx`** — Show image at final position, no scale/translate
- [ ] **`DestinationExplorer.jsx`** — Show content immediately, no parallax
- [ ] **`HorizontalScroller.jsx`** — Pause auto-scroll
- [ ] **`ParallaxHero.jsx`** — Already partial; complete the scroll indicator guard

**Strategy:** Add a `useReducedMotion()` check at the top of each component. When true, set `isVisible = true` immediately (skip IO), skip transforms, and let CSS `@media (prefers-reduced-motion)` handle the rest.

### 2.2 ARIA Landmarks & Semantics
- [ ] Wrap each page's content in `<main>` (currently only App.jsx has it)
- [ ] Add `role="main"` or ensure `<main>` is present on NotFound page
- [ ] Add `aria-roledescription="carousel"` to `HorizontalScroller` instances
- [ ] Add `aria-label` to the floating scroll ring
- [ ] Add `aria-describedby` on form fields linked to error messages
- [ ] Add `aria-invalid` + `aria-errormessage` on form validation errors
- [ ] Add `aria-live="polite"` on filter results count ("Showing X packages")
- [ ] Add `role="list"` / `role="listitem"` on itinerary timeline items

### 2.3 Keyboard Navigation
- [ ] Add **focus trap** in `BookingModal.jsx` (currently only Escape key works)
- [ ] Add **focus trap** in Navbar mobile menu
- [ ] Ensure all interactive elements have visible `:focus-visible` outlines
- [ ] Add keyboard navigation for HorizontalScroller (arrow keys)
- [ ] Ensure FAQ accordion supports arrow key navigation between questions

### 2.4 Screen Reader Support
- [ ] Add `aria-label` on the scroll indicator in Home hero (custom `<div>`)
- [ ] Add `aria-label` on destination explorer dot navigation
- [ ] Add `aria-label` on image parallax containers
- [ ] Add `<caption>` to comparison table in Packages page
- [ ] Add `scope="col"` / `scope="row"` on table headers

---

## PHASE 3 — Dark Mode
_The CSS variable architecture is perfectly set up for this — just needs the overrides._

### 3.1 Dark Mode Token System
- [ ] Add `prefers-color-scheme: dark` media block in `index.css` redefining all color tokens
- [ ] Add `[data-theme="dark"]` manual toggle override
- [ ] Add `[data-theme="light"]` guard (light wins when explicitly chosen)
- [ ] Define dark palette: swap surfaces (white→dark gray), text (dark→light), keep brand colors

### 3.2 Dark Mode Toggle
- [ ] Create `ThemeToggle.jsx` component (sun/moon icon button)
- [ ] Add to Navbar (right side, before CTA button)
- [ ] Store preference in `localStorage`
- [ ] Read `localStorage` on mount, apply `data-theme` attribute to `<html>`
- [ ] Respect `prefers-color-scheme` as default when no stored preference

### 3.3 Dark Mode Fixes
- [ ] Test all gradient backgrounds in dark mode (many use light colors)
- [ ] Test glassmorphism effects (need darker backgrounds to work)
- [ ] Test all card shadows (may need stronger shadows in dark mode)
- [ ] Test image overlays (gradient overlays may need darker stops)
- [ ] Test form inputs (white backgrounds → dark backgrounds)
- [ ] Test the BookingModal in dark mode
- [ ] Test the SplashScreen in dark mode
- [ ] Fix DestinationExplorer gradient overlays for dark mode

---

## PHASE 4 — Animation & Effects Consolidation
_Unify the 4 overlapping reveal systems and add missing polish._

### 4.1 Reveal Component Consolidation
Currently 4 overlapping reveal components exist:
| Component | Used In | IO | Direction | Extras |
|---|---|---|---|---|
| `Reveal` | About, Contact, Home (older sections) | ✅ | 6 directions | CSS class-based |
| `AnimatedSection` | All pages (newer sections) | ✅ | 7 animations | Inline style-based |
| `SmoothReveal` | Home, Destinations, Packages, About, Contact | ✅ | 4 directions | Lightweight |
| `StaggerReveal` | All pages | ✅ | 5 directions | Staggered children |

**Plan:**
- [ ] **Consolidate into 2 components**: `Reveal` (single element) + `StaggerReveal` (group)
- [ ] Merge `AnimatedSection` and `SmoothReveal` into `Reveal` — add all animation variants
- [ ] Add `prefers-reduced-motion` handling to the unified `Reveal`
- [ ] Add `will-change` cleanup after animation completes (currently set permanently)
- [ ] Update all page imports to use unified components
- [ ] Delete `AnimatedSection.jsx`, `SmoothReveal.jsx` after migration

### 4.2 Counter Consolidation
- [ ] **Merge `Counter.jsx` and `ScrollCounter.jsx`** into one `Counter.jsx`
- [ ] Add configurable `easing` prop (exponent), default to 4th power
- [ ] Add configurable `threshold` prop
- [ ] Delete `ScrollCounter.jsx` after migration

### 4.3 Duplicate CTA Helper
- [ ] Extract the `Cta` button helper from both `CTASection.jsx` and `PageHero.jsx` into a shared `CtaButtons.jsx` component
- [ ] Update both consumers

### 4.4 `useParallax` Location
- [ ] Move `useParallax.js` from `src/components/` to `src/hooks/`
- [ ] Update all imports

### 4.5 New Animations & Effects
- [ ] **Page transition variations** — Different transition styles per route (slide left for forward, slide right for back, fade for same-section)
- [ ] **Text scramble effect** — On hero titles, characters randomize before settling (like a decode effect)
- [ ] **Cursor trail** — Subtle particle trail following the cursor on desktop
- [ ] **Magnetic card tilt** — Cards tilt toward cursor in 3D (upgrade current `Tilt` to be cursor-aware, not just gyroscopic)
- [ ] **Smooth scroll snapping** — CSS scroll-snap on horizontal scrollers with momentum
- [ ] **Parallax depth layers** — Multiple parallax layers in hero sections (foreground, midground, background moving at different speeds)
- [ ] **Gradient mesh background** — Animated gradient mesh on the home hero (CSS `@keyframes` with multiple radial gradients)
- [ ] **Number morphing** — Counter numbers morph between values with a digit-by-digit flip effect
- [ ] **Scroll-linked color shifts** — Section background colors shift subtly as you scroll through (hue rotation)
- [ ] **Card flip** — Package cards flip to show details on hover (3D transform)
- [ ] **Sticky sections** — Certain sections (like "How It Works") pin to viewport while content scrolls through
- [ ] **Image reveal wipe** — Images revealed with a diagonal clip-path wipe instead of fade
- [ ] **Cursor hotspot** — Elements glow when cursor is nearby (radial gradient following mouse)
- [ ] **Loading skeletons** — Shimmer-animated skeleton placeholders for images and content

---

## PHASE 5 — Component Improvements
_Fix individual components that need work._

### 5.1 Components Needing Fixes
- [ ] **`ImageParallax.jsx`** — Use project's `Img` component instead of raw `<img>` (for WebP support)
- [ ] **`HorizontalScroller.jsx`** — Add `onTouchMove` / `onTouchEnd` handlers (touch drag currently broken)
- [ ] **`ParallaxHero.jsx`** — Replace `setScrollY` on rAF with `useRef` + direct DOM manipulation (60fps state updates kill performance)
- [ ] **`BookingModal.jsx`** — Add loading/success/error state management; integrate with `leads.js` properly
- [ ] **`BookingContext.jsx`** — Memoize context value with `useMemo`; add `isSubmitting`/`error`/`success` states; add `clearBooking()`
- [ ] **`FAQ.jsx`** — Fix or remove the `columns` prop dead code
- [ ] **`Stars.jsx`** — Consider half-star support (currently `Math.round` rounds up, 4.6 shows 5 stars)
- [ ] **`Gallery.jsx`** — Replace `onMouseEnter`/`onMouseLeave` inline handlers with CSS `:hover`
- [ ] **`Footer.jsx`** — Add `rel="noopener noreferrer"` on external links
- [ ] **`TestimonialCard.jsx`** — Fix double-quote rendering (decorative `"` + inline `"{text}"`)

### 5.2 New Components to Build
- [ ] **`Skeleton.jsx`** — Reusable shimmer skeleton (lines, circles, rectangles)
- [ ] **`Toast.jsx`** — Notification toast for form success/error feedback
- [ ] **`LazyImage.jsx`** — Enhanced `Img` with blur-up placeholder, IntersectionObserver, and retry on error
- [ ] **`ScrollSpy.jsx`** — Hook/component that tracks which section is currently in view (for side navigation)
- [ ] **`Breadcrumbs.jsx`** — Proper accessible breadcrumb with JSON-LD (currently inline in page heroes)
- [ ] **`SearchModal.jsx`** — Global search overlay (Cmd+K / Ctrl+K) to search destinations, packages, pages
- [ ] **`ThemeProvider.jsx`** — Context provider for dark/light theme with `useTheme()` hook
- [ ] **`LoadingBar.jsx`** — Top loading bar during route transitions (like Next.js NProgress)
- [ ] **`CookieConsent.jsx`** — GDPR cookie consent banner with accept/reject options
- [ ] **`MapView.jsx`** — Interactive map component (Google Maps or Mapbox) for destination pages

---

## PHASE 6 — Performance & Optimization
_Make it fast._

### 6.1 Image Optimization
- [ ] Add `loading="lazy"` to ALL images below the fold
- [ ] Add explicit `width` and `height` attributes to prevent CLS (Cumulative Layout Shift)
- [ ] Add `srcSet` / `sizes` for responsive images (at least hero images)
- [ ] Convert all `.jpg` / `.png` references to use the `toWebp()` pipeline
- [ ] Add blur-up placeholder images (tiny inline base64 or CSS gradient)
- [ ] Preload the hero image (`<link rel="preload" as="image">`)
- [ ] Add `<picture>` element with WebP + JPEG fallback for all gallery images

### 6.2 Bundle Optimization
- [ ] Lazy-load below-fold sections (e.g., `DestinationExplorer` on Home is heavy)
- [ ] Add `React.memo()` to pure presentational components (`DestinationCard`, `HotelCard`, `TestimonialCard`, `Stars`, `PackageCard`)
- [ ] Add `useMemo` to filtered/sorted arrays in `Packages.jsx` (currently recalculates every render)
- [ ] Add `useCallback` to event handlers passed as props
- [ ] Consider `React.lazy` for heavy components like `BookingModal`, `DestinationExplorer`
- [ ] Code-split CSS if possible (critical above-fold vs below-fold)

### 6.3 Scroll Performance
- [ ] Replace `will-change: transform` usage with explicit transform only during animation
- [ ] Ensure all scroll handlers use `passive: true`
- [ ] Use `IntersectionObserver` instead of scroll listeners where possible (already mostly done)
- [ ] Batch DOM reads/writes to avoid layout thrashing
- [ ] Use `content-visibility: auto` on below-fold sections for paint optimization

### 6.4 Print Styles
- [ ] Add `@media print` block in `index.css`:
  - Hide navbar, footer, scroll progress, back-to-top, splash screen, booking modal, floating ring
  - Show full content without animations
  - Set proper page breaks between sections
  - Force background colors/images for hero sections
  - Add page header/footer with URL and date

---

## PHASE 7 — UX & Form Improvements
_Make interactions smooth and trustworthy._

### 7.1 Form Validation UX
- [ ] Create shared `useFormValidation` hook with rules (required, email, phone, minLength)
- [ ] Add inline error messages under each field (not just a single chip)
- [ ] Add `aria-invalid` and `aria-describedby` on invalid fields
- [ ] Add red border + shake animation on invalid fields
- [ ] Add green checkmark on valid fields
- [ ] Improve email regex (current `.+@.+\..+` is too weak)
- [ ] Add phone number format validation

### 7.2 Loading & Error States
- [ ] Add `try/catch` around ALL `submitLead()` calls (Home Newsletter, Contact Form, BookingModal)
- [ ] Show loading spinner + disabled state during submission
- [ ] Show error message with retry option on failure
- [ ] Add timeout handling (abort controller for fetch)
- [ ] Add skeleton loading states for destination detail page sections

### 7.3 Booking Flow
- [ ] Connect `BookingContext` to `leads.js` — `submitBooking()` should call `submitLead()`
- [ ] Add booking confirmation screen with summary + reference number
- [ ] Add email confirmation to submitter after booking
- [ ] Persist booking progress in `localStorage` (resume later)
- [ ] Add step indicator (1/4, 2/4, etc.) in the modal
- [ ] Add "Save & Continue Later" option

### 7.4 Lead Capture
- [ ] Add honeypot field (hidden input that bots fill, humans don't)
- [ ] Add submission cooldown (prevent double-submit within 30s)
- [ ] Add client-side validation in `submitLead()` before sending
- [ ] Add CSV/JSON export on `/leads` admin page
- [ ] Add lead status tracking (new/contacted/converted)
- [ ] Add duplicate detection by email

### 7.5 Flash Sale Timer
- [ ] Decide: make it real (connect to actual sale data) or remove it
- [ ] If keeping: add "Sale Ends" date from data, not hardcoded timer
- [ ] Add "Sale Ended" state when timer reaches 0
- [ ] Add urgency indicators (red pulsing, "Only X hours left")

### 7.6 Micro-interactions
- [ ] Button press scale effect (`:active { transform: scale(0.97) }`)
- [ ] Input focus glow ring animation
- [ ] Success checkmark animation (SVG path draw) after form submission
- [ ] Card hover lift with shadow transition
- [ ] Link underline slide-in on hover
- [ ] Chip/tag selection bounce animation
- [ ] Rating star fill animation on hover
- [ ] Counter number flip animation

---

## PHASE 8 — Page-by-Page Enhancements
_Per-page improvements beyond what the audit found._

### 8.1 Home Page (648 lines → split into sections)
- [ ] **Split into sub-components**: `HeroSection`, `WhyUsSection`, `DestinationsShowcase`, `FeaturedPackage`, `OffersSection`, `HowItWorksSection`, `TestimonialsSection`, `GallerySection`
- [ ] Add **search bar** in hero (destination autocomplete)
- [ ] Add **season/weather indicator** ("It's currently 28°C in Bali")
- [ ] Add **live visitor counter** ("X people are planning trips right now")
- [ ] Add **destination quick-compare** (select 2-3, see side-by-side)
- [ ] Add **sticky "Book Now" CTA** that appears after scrolling past the hero
- [ ] Add **back-to-top scroll progress** in the floating ring
- [ ] Add **social proof ticker** ("Ahmed just booked Bali • 2 hours ago")

### 8.2 Destinations Page (153 lines)
- [ ] Add **filter/sort controls** (by price, rating, duration, continent)
- [ ] Add **map view** toggle (grid vs. map)
- [ ] Add **search** by destination name
- [ ] Fix duplicate rendering (horizontal scroller + grid both render all cards)
- [ ] Add **skeleton loading** state (future-proof for API data)

### 8.3 Destination Details Page (433 lines)
- [ ] Fix **hardcoded image map** (`bookingImage` lookup) — move to destination data
- [ ] Add **scroll-to-section** behavior for `#packages` anchor links
- [ ] Add **scroll-margin-top** handling for sticky navbar offset
- [ ] Add **image lightbox** for gallery section (click to enlarge, swipe through)
- [ ] Add **sticky sidebar** with quick-info + booking CTA while scrolling content
- [ ] Add **share buttons** (WhatsApp, Facebook, Twitter, copy link)
- [ ] Add **"Compare with similar"** button
- [ ] Add **weather widget** for the destination
- [ ] Add **travel tips section** (packing list, visa info, health/safety)
- [ ] Make **itinerary collapsible** (expand/collapse each day)
- [ ] Add **PDF download** button for itinerary

### 8.4 Packages Page (421 lines)
- [ ] Fix **comparison table accessibility** (`<caption>`, `scope` attributes)
- [ ] Add `useMemo` for filtered packages
- [ ] Add **price alert** subscription (email when price drops)
- [ ] Add **"Customize This Package"** CTA
- [ ] Add **group booking calculator** (price per person → total for N travelers)
- [ ] Add **availability calendar** (date picker showing open/closed dates)
- [ ] Add **package comparison** (select 2 packages, side-by-side view)

### 8.5 About Page (298 lines)
- [ ] Unify animation system (remove mix of `Reveal` + `AnimatedSection` + `SmoothReveal`)
- [ ] Add `loading="lazy"` on team images
- [ ] Add **team member modal/detail** (click for full bio, expertise, fun fact)
- [ ] Add **timeline** of company milestones (not just current stats)
- [ ] Add **partner logos** section (airlines, hotels, insurance)
- [ ] Fix **hardcoded strings** ("Est. 2012", "Algiers, Algeria") — move to data

### 8.6 Contact Page (374 lines)
- [ ] Add **try/catch** around `submitLead()` in `ConsultationForm`
- [ ] Replace map placeholder with **Google Maps embed** or Mapbox
- [ ] Add **live chat widget** (or at minimum, WhatsApp floating button)
- [ ] Add **office photos** (currently just a map image)
- [ ] Add **team availability** ("Available for calls Mon-Fri 9am-6pm")

### 8.7 NotFound Page (126 lines)
- [ ] Add **search input** (users who land here often typed the wrong URL)
- [ ] Add `<main>` landmark
- [ ] Replace inline `onMouseEnter`/`onMouseLeave` with CSS classes
- [ ] Memoize particles array with `useMemo` (or define outside component)

### 8.8 New Pages
- [ ] **Blog / Travel Tips** — Content marketing for SEO (articles, destination guides, packing lists)
- [ ] **Gallery** — Full-screen photo gallery with lightbox
- [ ] **Testimonials** — Dedicated reviews page with filtering
- [ ] **Careers** — Join our team page
- [ ] **Press** — Media kit, press coverage
- [ ] **Partners** — Hotel/airline partnerships

---

## PHASE 9 — CSS Architecture & Design System
_Clean up and extend the design system._

### 9.1 CSS File Splitting
Split `index.css` (925 lines) into logical files:
- [ ] `tokens.css` — All CSS custom properties (colors, typography, spacing, motion)
- [ ] `base.css` — Resets, typography, body, links, scrollbar
- [ ] `components.css` — Buttons, cards, chips, badges, forms, inputs
- [ ] `layout.css` — Container, grid, split, flex utilities
- [ ] `animations.css` — All @keyframes, .reveal, scroll effects, float, glow
- [ ] `navbar.css` — Navbar, mobile menu
- [ ] `footer.css` — Footer styles
- [ ] `pages.css` — Hero, journey path, bento grid, masonry, timeline
- [ ] `responsive.css` — All media queries consolidated

### 9.2 Design Token Extensions
- [ ] Add `--success`, `--warning` semantic color tokens
- [ ] Add `--z-*` z-index scale variables (currently ad-hoc: 900, 999, 1000, 1500, 2000, 3000)
- [ ] Add `--transition-*` timing tokens (currently hardcoded `0.3s`, `0.2s` everywhere)
- [ ] Add `--shadow-*` scale for consistent elevation
- [ ] Add `--gradient-*` tokens for reusable gradients
- [ ] Add `--font-*` tokens for specific use cases (headline, body, mono)

### 9.3 Responsive Improvements
- [ ] Add explicit 480px and 640px breakpoints (small phones)
- [ ] Add intermediate 2-column layout for `.bento-grid` on tablets
- [ ] Add `.grid-6` intermediate 4-column for tablets (currently jumps 2→3→6)
- [ ] Improve mobile navigation (currently hamburger → full-screen overlay)
- [ ] Test and fix horizontal scroller on small phones
- [ ] Test booking modal on small screens
- [ ] Fix comparison table responsiveness (currently only horizontal scroll)

### 9.4 Missing CSS Utilities
- [ ] Add `.input:disabled` visual state
- [ ] Add `.input.error` / `.input.success` states (red border / green border)
- [ ] Add `textarea` custom styling (resize control, min-height)
- [ ] Add button touch feedback (`:active` states for `.btn`, `.chip`, `.badge`)
- [ ] Remove duplicate `:focus-visible` rules (lines 453 vs 906 in index.css)
- [ ] Add `.sr-only` utility class for screen-reader-only text
- [ ] Add `.truncate` utility for text overflow with ellipsis

---

## PHASE 10 — Architecture & Code Quality
_Long-term maintainability._

### 10.1 Code Organization
- [ ] Create barrel exports (`components/index.js`) for simpler imports
- [ ] Move `useParallax.js` from `src/components/` to `src/hooks/`
- [ ] Extract shared utilities to `src/utils/` (date formatting, price formatting, string helpers)
- [ ] Create `src/config/` for EmailJS config, analytics IDs, API endpoints
- [ ] Group related components into directories: `src/components/ui/`, `src/components/layout/`, `src/components/sections/`

### 10.2 Missing `key` Props (20+ instances across all pages)
- [ ] `Home.jsx` — Add keys to TestimonialCard maps
- [ ] `DestinationDetails.jsx` — Add keys to experiences, food, reviews maps
- [ ] `About.jsx` — Add keys to values, process, team, testimonials maps
- [ ] `Contact.jsx` — Add keys to cards, advantages, social maps
- [ ] `Packages.jsx` — Verify all package card keys
- [ ] `Gallery.jsx` — Use image src as key instead of index

### 10.3 State Management
- [ ] Add `useMemo` to filtered/sorted arrays in `Packages.jsx`
- [ ] Add `useCallback` to handlers passed as props to child components
- [ ] Memoize `BookingContext` value with `useMemo`
- [ ] Consider `useReducer` for complex form state in `ConsultationForm` and `BookingModal`

### 10.4 TypeScript Migration (Future)
- [ ] Add TypeScript configuration (`tsconfig.json`)
- [ ] Convert `types.ts` for all data shapes (Destination, Package, FAQ, Review, etc.)
- [ ] Convert components one by one (start with leaf components: `Stars`, `Img`, `SectionHeading`)
- [ ] Add prop validation to all components

### 10.5 Testing (Future)
- [ ] Add Jest + React Testing Library
- [ ] Unit tests for all hooks
- [ ] Unit tests for utility functions (leads.js, data helpers)
- [ ] Component tests for critical paths (booking flow, contact form, navigation)
- [ ] Accessibility tests with `jest-axe`

### 10.6 Analytics & Monitoring
- [ ] Add Google Analytics 4 (GA4) or Plausible on route changes
- [ ] Add `useEffect` in `Seo` component to track page views
- [ ] Add error monitoring (Sentry or similar)
- [ ] Add performance monitoring (Core Web Vitals)

---

## PHASE 11 — Content & Images
_Fill in the placeholder content._

### 11.1 Images Needed
- [ ] Replace all placeholder images with real travel photography
- [ ] Add hero images for each destination
- [ ] Add team member photos (currently using placeholder)
- [ ] Add office/company photos
- [ ] Add food/cuisine photos for each destination
- [ ] Add experience/activity photos
- [ ] Add gallery images (6 per destination minimum)
- [ ] Add blog article featured images

### 11.2 Copywriting
- [ ] Review and polish all destination descriptions
- [ ] Add real testimonials (currently fabricated 5-star reviews)
- [ ] Write blog articles for SEO
- [ ] Write travel guides per destination
- [ ] Write FAQ answers that are actually helpful (some are generic)

### 11.3 Social Media
- [ ] Add real social media profile URLs
- [ ] Add social sharing images (1200x630 OG images per page)
- [ ] Add Open Graph image for each destination

---

## Implementation Order (Recommended)

```
Phase 1 (Week 1)    → Critical fixes, legal, SEO meta tags
Phase 2 (Week 1-2)  → Accessibility (reduced motion, ARIA, keyboard)
Phase 3 (Week 2)    → Dark mode
Phase 4 (Week 2-3)  → Animation consolidation
Phase 5 (Week 3)    → Component fixes + new components
Phase 6 (Week 3-4)  → Performance optimization
Phase 7 (Week 4)    → UX & form improvements
Phase 8 (Week 4-5)  → Page-by-page enhancements
Phase 9 (Week 5)    → CSS architecture cleanup
Phase 10 (Week 5-6) → Architecture & code quality
Phase 11 (Ongoing)  → Content, images, copywriting
```

---

**Total items: ~230+**
**Estimated effort: 6-8 weeks full-time**
