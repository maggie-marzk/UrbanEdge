# Urban Edge - Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from luxury e-commerce leaders (Net-a-Porter, SSENSE, Mr Porter, Matches Fashion) combined with modern minimalist aesthetics. This high-end fashion platform requires a sophisticated visual language that emphasizes product photography while maintaining elegant restraint.

**Core Principles**:
- Photography-first: Product imagery drives the experience
- Breathing room: Generous whitespace creates luxury perception
- Refined simplicity: Minimal UI that doesn't compete with products
- Sophisticated hierarchy: Clear visual organization without ornamentation

## Typography System

**Font Selection**: Google Fonts via CDN
- **Primary (Headings)**: Playfair Display (serif, elegant) - 400, 500, 600, 700
- **Secondary (Body/UI)**: Inter (sans-serif, clean) - 400, 500, 600

**Type Scale**:
- Hero Headlines: text-6xl md:text-7xl lg:text-8xl (Playfair Display, font-medium)
- Page Titles: text-4xl md:text-5xl (Playfair Display, font-medium)
- Section Headers: text-3xl md:text-4xl (Playfair Display, font-normal)
- Product Names: text-xl md:text-2xl (Inter, font-medium)
- Body Text: text-base (Inter, font-normal)
- Small Text/Labels: text-sm (Inter, font-normal)
- Micro Copy: text-xs (Inter, font-medium, uppercase, tracking-wider)

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24, 32
- Micro spacing (between related items): 2, 4
- Component internal padding: 6, 8
- Section padding vertical: 16, 20, 24, 32
- Large gaps/margins: 12, 16, 20

**Grid System**:
- Container: max-w-7xl mx-auto px-4 md:px-6 lg:px-8
- Product Grids: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8
- Feature Sections: grid-cols-1 md:grid-cols-2 gap-12 md:gap-16

**Responsive Breakpoints**:
- Mobile-first approach
- md: 768px (tablet)
- lg: 1024px (desktop)
- xl: 1280px (large desktop)

## Component Library

### Navigation
**Header**: Sticky header with blur backdrop
- Logo: Left-aligned, text-2xl Playfair Display
- Navigation: Center-aligned horizontal menu (hidden on mobile, hamburger icon)
- Actions: Right-aligned (Search icon, Account icon, Cart with count badge)
- Height: h-16 md:h-20
- Padding: px-4 md:px-6 lg:px-8

**Mobile Menu**: Full-screen overlay
- Slide-in from right
- Large text links: text-2xl Playfair Display
- Stack vertically with py-4 spacing

### Hero Section
**Homepage Hero**: Full-viewport immersive experience
- Large lifestyle photography showcasing clothing
- Centered overlay content with blurred button backgrounds
- Headline: Playfair Display, text-5xl md:text-7xl, font-medium
- Subheading: Inter, text-lg md:text-xl
- CTA: Primary button with backdrop-blur-sm bg-opacity treatment
- Height: min-h-screen

### Product Display

**Product Grid Cards**:
- Aspect ratio: aspect-[3/4] for product images
- Image: Full-bleed, object-cover
- Info below image: Product name (text-lg), Category (text-sm uppercase tracking-wide), Price (text-base font-medium)
- Hover: Subtle scale transform (hover:scale-105 transition-transform)
- Spacing: space-y-3

**Product Detail Page**:
- Two-column layout (md:grid-cols-2)
- Left: Image gallery with main image + thumbnail grid below (grid-cols-4 gap-2)
- Right: Product info sticky on scroll
  - Product name: text-3xl md:text-4xl Playfair Display
  - Price: text-2xl font-medium
  - Description: text-base leading-relaxed max-w-prose
  - Size selector: Grid of size buttons (grid-cols-4 gap-2)
  - Add to cart: Full-width button

**Size Selector Buttons**: 
- Square buttons: h-12 w-12
- Border treatment for selection state
- Text: text-sm font-medium

### Shopping Cart

**Cart Drawer**: Slide-out panel from right
- Width: max-w-md on desktop, full-width on mobile
- Header: "Shopping Bag" text-2xl Playfair Display
- Items: Image thumbnail (w-24 aspect-square), product details, quantity controls
- Footer: Subtotal + Checkout button (sticky bottom)

**Cart Item**:
- Grid layout: grid-cols-[96px_1fr_auto]
- Quantity controls: Small +/- buttons with number display
- Remove: Small text button (text-sm underline)

### Forms & Inputs

**Input Fields**:
- Height: h-12
- Padding: px-4
- Border: border
- Focus: ring treatment
- Labels: text-sm font-medium mb-2

**Buttons**:
- Primary: h-12 px-8 font-medium tracking-wide
- Secondary: h-12 px-8 font-medium tracking-wide (border treatment)
- Text: text-sm font-medium underline
- All: rounded-none (sharp corners for sophisticated look)

### Category/Filter Section

**Filters Sidebar** (Desktop):
- Sticky positioning
- Width: w-64
- Accordion-style filter groups
- Checkboxes for multi-select
- Price range slider

**Filters Drawer** (Mobile):
- Slide-up drawer
- Filter groups with expand/collapse

### Footer

**Multi-section footer**:
- Grid: grid-cols-1 md:grid-cols-4 gap-8
- Sections: About Urban Edge, Customer Service, Quick Links, Newsletter
- Newsletter: Input field + Subscribe button
- Social icons: Horizontal row, spacing-x-6
- Bottom bar: Copyright, Payment icons, Legal links

## Images

**Hero Section**: 
- Large lifestyle image featuring models in Urban Edge clothing
- Urban/city setting or minimalist studio backdrop
- High contrast, professional photography
- Dimensions: Full viewport width, minimum 1920x1080

**Product Images**:
- Clean studio shots on seamless backdrop
- Multiple angles per product (front, back, detail, worn)
- Consistent aspect ratio: 3:4 portrait
- High resolution: minimum 800x1066 per image

**Category Banners**:
- Wide format: 16:9 aspect ratio
- Featured collection imagery
- Lifestyle shots or flat-lay styling

**Additional Imagery**:
- About section: Brand story image, studio/atelier shots
- Featured collections: Large format editorial-style photography
- Lookbook sections: Mixed grid of portrait and landscape imagery

## Animations

Use sparingly for polish:
- Smooth transitions: transition-all duration-300 ease-in-out
- Hover states: subtle scale or opacity changes
- Page transitions: Fade-in on load
- Cart drawer: Slide animation (translate-x)
- Mobile menu: Slide animation
- No scroll-triggered animations to maintain sophistication

## Key Layout Patterns

**Homepage Flow**:
1. Hero (full viewport with CTA)
2. Featured Categories (3-column grid on desktop)
3. New Arrivals (4-column product grid)
4. Brand Story (2-column: image + text)
5. Instagram/Social Feed (grid showcase)
6. Newsletter Signup (centered, py-24)

**Collection Pages**:
- Breadcrumb navigation
- Collection hero banner
- Filter sidebar + product grid
- Pagination or infinite scroll

**Checkout Flow** (Mock):
- Progress indicator
- Form sections with clear hierarchy
- Order summary sticky sidebar
- Trust badges and security indicators

This design creates a premium, editorial feel that positions Urban Edge as a high-end destination while maintaining excellent usability for e-commerce functionality.