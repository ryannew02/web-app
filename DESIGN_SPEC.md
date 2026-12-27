# DESIGN_SPEC.md — Outdoorsy Visual System Reverse-Engineered for [Your Site Name]

> **Purpose:** This document reverse-engineers the visual design system from the three provided Outdoorsy screenshots and maps it to our own site's content, copy, and structure. **No code has been written yet.** This is a planning/spec artifact.

---

## Site Overview

| Attribute | Value |
|---|---|
| **My Site Name** | [Your Site Name] |
| **My Purpose / Audience** | [1–2 sentences on what your site is for, e.g., "A platform that lets travelers discover and book RVs and campsites across the United States."] |
| **My Core Sections / Content** | See Section 4 (Section-by-Section Blueprint) for the full component breakdown. |

---

## 1. Color Palette

The reference site uses a **light, airy, nature-forward palette**. White dominates the body; deep forest green anchors the footer; warm amber/terracotta serves as the primary accent for CTAs; and dark charcoal handles body text.

### Palette Table

| Role | Hex | Tailwind Utility (v4) | Usage |
|---|---|---|---|
| **Background (body)** | `#FFFFFF` | `bg-white` | Page-wide background |
| **Surface / Cards** | `#FFFFFF` (cards on white) | `bg-white` | Card backgrounds, nav bar |
| **Primary Accent (CTA)** | `#C26D4A` (warm terracotta/amber) | Custom: `bg-[#C26D4A]` / `hover:bg-[#B06040]` | "Become a host" button, highlighted CTA |
| **Secondary Accent** | `#2B4C44` (deep forest green) | Custom: `bg-[#2B4C44]` | Footer background |
| **Text — Primary** | `#1A1A1A` (near-black) | `text-gray-900` | Headings, body text |
| **Text — Muted** | `#6B7280` (medium gray) | `text-gray-500` / `text-gray-400` | Subtitles, rental counts, descriptions |
| **Text — On Dark** | `#FFFFFF` | `text-white` | Footer links, text on image overlays |
| **Text — On Accent** | `#FFFFFF` | `text-white` | White text on terracotta buttons |
| **Border / Divider** | `#E5E7EB` | `border-gray-200` | Section dividers, card borders |
| **Search / Input Border** | `#D1D5DB` | `border-gray-300` | Search bar outline |
| **Selected Filter Tab** | `#1A1A1A` (dark fill) | `bg-gray-900` | Active filter state |
| **Unselected Filter Tab** | Transparent, `#D1D5DB` border | `border-gray-300` | Inactive filter state |
| **Star / Rating** | `#10B981` (emerald green) | `text-emerald-500` | Star icons in ratings |
| **Badge / Tag bg** | `#F3F4F6` (light gray) | `bg-gray-100` | "All New" / "Super Host" tags |

### Notes on Tailwind v4 Custom Colors

Tailwind v4 uses CSS custom properties for colors. Add these to `src/index.css`:

```css
@import "tailwindcss";

@theme {
  --color-accent: #C26D4A;
  --color-accent-hover: #B06040;
  --color-footer: #2B4C44;
}
```

Then use `bg-accent`, `text-footer`, etc.

---

## 2. Typography & Hierarchy

The reference site uses a **serif font for headings** (giving an editorial, travel-magazine feel) and a **clean sans-serif for body text**. This contrast creates visual hierarchy and warmth.

### Font Recommendations

| Role | Font Family | Example |
|---|---|---|
| **Headings (H1–H4)** | Serif — `Playfair Display`, `Merriweather`, or `Georgia` (system fallback) | "Find the best RV rentals…" |
| **Body / UI text** | Sans-serif — `Inter`, `system-ui`, or `Roboto` | Descriptions, labels, navigation |
| **Numbers / Data** | Sans-serif (same as body) | Rental counts, prices |

### Type Scale

| Element | Size (desktop) | Weight | Line Height | Tracking | Example |
|---|---|---|---|---|---|
| **H1 (Hero section title)** | `text-4xl` → `md:text-5xl` | `font-bold` (700) | `leading-tight` (1.15) | Default | "Find the best RV rentals near Lakeland, FL" |
| **H2 (Section titles)** | `text-3xl` → `md:text-4xl` | `font-bold` (700) | `leading-snug` (1.25) | Default | "Book an Outdoorsy signature stay" |
| **H3 (Card titles)** | `text-xl` → `text-2xl` | `font-bold` (700) | `leading-tight` | Default | "Yosemite, CA" (on image overlay) |
| **H4 (Card subtitles)** | `text-sm` | `font-medium` (500) | `leading-normal` | Default | "Maine" (state under park name) |
| **Body text** | `text-base` | `font-normal` (400) | `leading-relaxed` (1.625) | Default | Description paragraphs |
| **Small / Muted** | `text-xs` → `text-sm` | `font-normal` (400) | `leading-normal` | Default | Rental counts ("6,292 RV rentals") |
| **Price** | `text-base` | `font-bold` (700) | `leading-normal` | Default | "$335/night" |
| **Nav links** | `text-sm` | `font-medium` (500) | `leading-normal` | Default | "RV Rentals", "Car Rentals" |
| **Button text** | `text-sm` → `text-base` | `font-semibold` (600) | `leading-normal` | Default | "Book now", "Search" |

### Tailwind v4 Font Families

Add to `src/index.css`:

```css
@theme {
  --font-serif: 'Playfair Display', 'Merriweather', Georgia, serif;
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
}
```

Then use `font-serif` on headings and `font-sans` on body/UI elements.


---

## 3. Layout & Spacing

### Container & Grid

| Property | Value |
|---|---|
| **Max container width** | `max-w-7xl` (1280px) — matches the reference site's content width |
| **Section vertical padding** | `py-12` (mobile) → `py-20 sm:py-28` (desktop) for major sections; `py-16` for intermediate sections |
| **Horizontal padding** | `px-4 sm:px-6 lg:px-8` on all sections |
| **Grid columns (desktop)** | 3-column for listing cards, 4-column for promo cards, 6–8 column for state/destination grids |
| **Grid columns (tablet)** | 2-column for listing cards, 2-column for promo cards |
| **Grid columns (mobile)** | 1-column for listing cards, 1-column stacked for promo cards |

### Border Radius

| Element | Radius |
|---|---|
| **Buttons (CTA)** | `rounded-lg` (8px) or `rounded-full` (pill) |
| **Cards** | `rounded-xl` (12px) |
| **Filter tabs** | `rounded-full` (pill) |
| **Search bar** | `rounded-full` (pill) |
| **Metric badges** | `rounded-full` (pill) |
| **Nav logo area** | `rounded-lg` (8px) |

### Shadows

| Element | Shadow |
|---|---|
| **Cards on hover** | Subtle lift — no shadow, just border color change to `border-gray-300` |
| **Search button** | None visible (flat dark circle) |
| **Promo cards** | None (full-bleed images) |
| **Listing cards** | None (clean flat design) |

### Glass / Gradient Effects

| Effect | Usage |
|---|---|
| **Image overlay gradient** | Dark-to-transparent gradient on park/stay cards: `bg-gradient-to-t from-black/60 via-black/20 to-transparent` (bottom-up) |
| **Image strip overlay** | Light gray semi-transparent button: `bg-white/80` |
| **Footer** | Solid `bg-[#2B4C44]` — no gradient, no glass |
| **Hero search area** | Clean white background — no gradient |

### Spacing Rhythm

| Gap | Value |
|---|---|
| **Between cards in grid** | `gap-6` (24px) |
| **Between filter tabs** | `gap-2` (8px) |
| **Between nav links** | `gap-8` (32px) |
| **Between sections** | `py-20 sm:py-28` (80–112px) |
| **Inside cards (padding)** | `p-4` (16px) for listing cards; full-bleed for image cards |


---

## 4. Section-by-Section Blueprint

This section maps the reference site's visual rhythm to our own content. Each section is described as a component with its layout, copy placeholders, and interactive elements.

---

### 4.1 Navbar

**Layout:** Fixed top bar, white background, full width.

| Element | Description |
|---|---|
| **Logo** | Left-aligned, serif font, "Outdoorsy" style wordmark. Replace with `[Your Site Name]` |
| **Tab navigation** | Centered: "RV Rentals", "Car Rentals", "Campgrounds" → Replace with our 3 main categories |
| **CTA button** | Right-aligned: "Become a host" in terracotta accent → Replace with our equivalent CTA (e.g., "List Your RV") |
| **Utility icons** | Rightmost: hamburger menu (mobile), user/profile icon |

**Responsive behavior:**
- Desktop: all links visible in a horizontal row.
- Mobile (< md): hamburger icon reveals a slide-down menu with all links + CTA.

**Tailwind classes:** `fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200`

---

### 4.2 Hero Search Bar

**Layout:** Centered pill-shaped search input with a dark circular "Search" button.

| Element | Description |
|---|---|
| **Search bar** | Wide pill input with placeholder: `Try "Family of 4 with a dog, California coast road trip"` → Replace with our context-appropriate placeholder |
| **Search button** | Dark circle (`bg-gray-900`) with white "Search" text, right-aligned inside the pill |
| **ChatGPT pill** | Small pill below search: "Plan with ChatGPT" → Replace with our AI assistant CTA |

**Tailwind classes:** `max-w-5xl mx-auto px-4 sm:px-6`

---

### 4.3 Promo / Feature Cards Row

**Layout:** 4 cards in a horizontal row, each with a full-bleed background image, overlay text, and a white CTA button.

| Card | Overlay Text | CTA Button |
|---|---|---|
| 1 | "Less set up. More quality time." | "Get it delivered" |
| 2 | "Pick it up & hit the road" | "Pick it up" |
| 3 | "All New — We've got those too." | "Rent a car" |
| 4 | "Insurance for Cybercab is here" | "Get covered" |

**Replace with our 4 value propositions.**

**Card structure:**
- Image: `object-cover` covering the full card area
- Overlay: `bg-gradient-to-t from-black/50 to-transparent` on the bottom half
- Text: White, serif for the headline, sans-serif for subtext
- Button: White pill, `rounded-full`, dark text

**Grid:** `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4`

---

### 4.4 Main Section Heading + Subheading

**Layout:** Left-aligned (not centered), generous top/bottom padding.

| Element | Description |
|---|---|
| **H2** | Serif font, large, dark text: "Find the best RV rentals near Lakeland, FL" → Replace with our location-aware or value-prop heading |
| **Subheading** | Sans-serif, muted gray, max-width ~2xl: descriptive sentence |

---

### 4.5 Filter Tabs

**Layout:** Horizontal scrollable row of pill-shaped tabs below the heading.

| Tab | State |
|---|---|
| "Popular" (heart icon) | Selected: dark fill (`bg-gray-900`), white text |
| "Camper van", "Pets", "Value", "Vintage", "Small trailer", "Cars" | Unselected: transparent fill, gray border, gray text |

**Behavior:** Clicking a tab highlights it (dark fill). On mobile, tabs are horizontally scrollable.

**Tailwind:** `flex gap-2 overflow-x-auto pb-2`

---

### 4.6 Listing Cards (RV / Property Cards)

**Layout:** 3-column grid on desktop, 2 on tablet, 1 on mobile.

Each card contains:

| Element | Description |
|---|---|
| **Image carousel** | Primary image with dot indicators below; "Highly rated" badge top-left; heart icon (wishlist) top-right with count |
| **Title** | Bold, truncated to 2 lines: e.g., "Luxury 2025 Grand Design Lineage 25ft Class C for Florida Adventures" |
| **Subtitle** | Muted, smaller: "Class C · Sleeps 3 · 25 ft" |
| **Location** | Muted: "St. Petersburg, FL" |
| **Price** | Bold, prominent: "$335/night" |
| **Rating** | Star icon (emerald) + score + count: "5.0 (6)" |

**Card styling:** `rounded-xl overflow-hidden border border-gray-200 bg-white`

**Image strip:** Below the main image, a row of thumbnail dots indicates carousel position.

---

### 4.7 "View All" CTA Button

**Layout:** Centered dark pill button below the listing grid.

| Property | Value |
|---|---|
| **Text** | "View all rentals" |
| **Style** | `bg-gray-900 text-white rounded-full px-8 py-3 font-semibold text-sm` |


---

### 4.8 National Parks / Destinations Section

**Layout:** Section heading + subtitle + horizontal-scrolling card carousel with arrow navigation.

| Element | Description |
|---|---|
| **H2** | Serif: "Explore rentals near National Parks" |
| **Subtitle** | Sans-serif, muted: "Cruise to epic locations in the comfort of an RV rental. From $45/night" |
| **Carousel** | Horizontal scroll with left/right arrow buttons visible on hover |

---

### 4.9 National Park Cards (Full-Bleed Image Cards)

**Layout:** 3 cards side-by-side, horizontally scrollable.

Each card contains:

| Element | Description |
|---|---|
| **Hero image** | Full-bleed landscape photo (e.g., starry sky at Acadia, red rocks at Grand Canyon) |
| **Gradient overlay** | Bottom-up dark gradient for text legibility |
| **Park name** | Large serif heading: "Acadia", "Grand Canyon", "Zion" |
| **State** | Smaller sans-serif subtitle: "Maine", "Arizona", "Utah" |
| **"Book now" button** | White pill, positioned below the text |
| **Image strip** | Row of 3–4 thumbnail images + a "+78" count button (light gray) |

**Card styling:** `rounded-xl overflow-hidden relative` (no border, full-bleed image)

---

### 4.10 "View All Parks" Button

**Layout:** Centered dark pill button between sections.

Same style as 4.7: `bg-gray-900 text-white rounded-full px-6 py-3 font-semibold text-sm`

---

### 4.11 Signature Stays Section

**Layout:** Section heading + subtitle (with arrow navigation) + 3 large stay cards with descriptions below.

| Element | Description |
|---|---|
| **H2** | Serif: "Book an Outdoorsy signature stay" |
| **Subtitle** | Sans-serif: "Experience the outdoors your way: from RV camping to rustic cabins and luxury glamping." |
| **Stay cards** | Same structure as park cards but with a description paragraph below each card |

**Each card includes:**
- Full-bleed image with gradient overlay
- Location name (serif): "Yosemite, CA"
- "Book now" button (white pill)
- Thumbnail image strip with "View all" button
- Description paragraph (sans-serif, muted) below the card

---

### 4.12 Popular Destinations Grid

**Layout:** Section heading + multi-column grid of city/state pairs with rental counts.

| Element | Description |
|---|---|
| **H3** | Serif: "Popular RV Rental Destinations" |
| **Grid** | 6–8 columns on desktop, 4 on tablet, 2 on mobile |
| **Each cell** | City/state name (link, dark text, medium weight) + rental count (muted, smaller) |

**Example cells:**
- "Atlanta, GA" / "751 RV rentals"
- "Denver, CO" / "1,278 RV rentals"
- "San Francisco, CA" / "1,447 RV rentals"

---

### 4.13 State-by-State Directory

**Layout:** Same grid pattern as Popular Destinations but for all 50 states + DC.

| Element | Description |
|---|---|
| **H2** | Serif: "Search RVs by State" |
| **Grid** | 6–8 columns on desktop, 4 on tablet, 2 on mobile |
| **Each cell** | State name (link, dark text) + rental count (muted) |

---

### 4.14 Footer

**Layout:** Full-width dark green (`bg-[#2B4C44]`) section with multiple columns.

| Column | Content |
|---|---|
| **Left** | "Plan with ChatGPT" outline button, "Language & currency" link, social media icons (Instagram, Facebook, YouTube, Pinterest, LinkedIn), App Store + Google Play badges, Travel Good Housekeeping award badge |
| **Column 2** | "Outdoorsy" links: Where it all began, Careers, Stories and news, Travel journal, About |
| **Column 3** | "Guest travel" links: Group bookings, Gift cards, Delivery, Car rentals, National park guides, One-way rentals, Road trip guides, RV parks & campsites, Guide to all RV types |
| **Column 4** | "Hosting" links: Become an RV host, Wheelbase demo, Affiliate program, RV insurance, Host iOS app, Host Android app |
| **Column 5** | "Support" links: How it works, Help center, Contact us, Give us feedback, LLM info |

**Footer styling:**
- Links: `text-white/80 hover:text-white`
- Social icons: White SVG icons
- App badges: Standard Apple/Google badges (dark theme versions)
- Column spacing: `grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8`


---

## 5. Interactive Elements

### 5.1 Hover States

| Element | Hover Effect |
|---|---|
| **Nav links** | `hover:text-gray-900` (darkens from muted gray) |
| **Filter tabs (unselected)** | `hover:border-gray-900 hover:text-gray-900` |
| **Listing cards** | `hover:border-gray-300` (border brightens); optional `hover:shadow-md` |
| **Park/stay cards** | Subtle scale: `hover:scale-[1.02]` with `transition-transform` |
| **All text links** | `hover:text-gray-900` (darkens) or `hover:text-accent` for accent links |
| **Footer links** | `hover:text-white` (brightens from muted) |
| **CTA buttons (terracotta)** | `hover:bg-accent-hover` (darker terracotta) |
| **"Book now" buttons** | `hover:bg-gray-100` (slightly off-white) |

### 5.2 Mobile Menu Behavior

| State | Behavior |
|---|---|
| **Closed** | Hamburger icon (3 horizontal lines), menu area `max-h-0 overflow-hidden` |
| **Open** | Hamburger transforms to X (rotate-45 + rotate-minus_45 on bars), menu slides down to `max-h-96` with `transition-all duration-300` |
| **Links inside** | Full-width pill buttons, `hover:bg-gray-100` |

### 5.3 Filter Tab Interaction

| State | Behavior |
|---|---|
| **Default** | Transparent fill, gray border, gray text |
| **Hover** | Darker border, darker text |
| **Selected** | Dark fill (`bg-gray-900`), white text, no visible border |
| **Active click** | No ripple — instant state change |

### 5.4 Image Carousel / Horizontal Scroll

| Element | Behavior |
|---|---|
| **Listing card carousel** | Dot indicators below image; swipe on mobile; click dots to navigate |
| **Park card image strip** | Horizontal scrollable thumbnails; "+N" button shows more; "View all" button for signature stays |
| **Section carousels** | Horizontal scroll with left/right arrow buttons visible on hover; `overflow-x-auto` with `scroll-snap-type x mandatory` |
| **Arrow buttons** | Circular, white bg, shadow, positioned on left/right edges |

### 5.5 Wishlist / Heart Icon

| State | Behavior |
|---|---|
| **Default** | Outline heart icon, gray |
| **Hover** | Heart fills with red/pink |
| **Clicked / Saved** | Filled heart, red color, count updates |

### 5.6 Search Bar

| State | Behavior |
|---|---|
| **Default** | Light gray border, placeholder text centered |
| **Focused** | Border darkens to `border-gray-500`, subtle ring |
| **Submit** | Dark circular "Search" button on the right side |

### 5.7 "Plan with ChatGPT" Button

| State | Behavior |
|---|---|
| **Default** | Pill shape, white bg, dark outline, dark text |
| **Hover** | Light gray bg fill, `hover:bg-gray-100` |


---

## Appendix: Reference-to-Our-Site Mapping Summary

| Reference Element | Our Equivalent |
|---|---|
| "Outdoorsy" wordmark | `[Your Site Name]` — serif wordmark |
| "RV Rentals" / "Car Rentals" / "Campgrounds" tabs | Our 3 main navigation categories |
| "Become a host" CTA | Our equivalent CTA (e.g., "List Your RV") |
| Hero search placeholder | Context-appropriate search prompt |
| 4 promo cards | Our 4 value propositions |
| "Find the best RV rentals near…" heading | Our location-aware or value-prop heading |
| Filter tabs (Popular, Camper van, Pets…) | Our equivalent filter categories |
| RV listing cards | Our property/RV listing cards |
| "View all rentals" button | Our "View all" CTA |
| National park cards | Our destination/exploration cards |
| "Book an Outdoorsy signature stay" section | Our equivalent featured stays section |
| Popular destinations grid | Our popular locations grid |
| State-by-state directory | Our equivalent directory |
| Dark green footer | Our footer (same structure, adapted content) |

