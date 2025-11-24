# THE OPERATOR'S TERMINAL - Architecture Overview

## SYSTEM ARCHITECTURE

```
┌─────────────────────────────────────────────────────────────────┐
│                        ROOT LAYOUT                              │
│                      (app/layout.tsx)                           │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  • Google Fonts (Oswald, JetBrains Mono)                  │  │
│  │  • Global Metadata                                        │  │
│  │  • SEO Configuration                                      │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              PERSISTENT COMPONENTS                       │   │
│  │  ┌───────────────────────────────────────────────────┐   │   │
│  │  │  CustomCursor (z-index: 9999)                     │   │   │
│  │  │  • Crosshair SVG                                  │   │   │
│  │  │  • Hover state detection                          │   │   │
│  │  │  • Smooth follow animation                        │   │   │
│  │  │  • Mobile detection & hide                        │   │   │
│  │  └───────────────────────────────────────────────────┘   │   │
│  │                                                           │   │
│  │  ┌───────────────────────────────────────────────────┐   │   │
│  │  │  SystemBoot (z-index: 9999, first visit only)    │   │   │
│  │  │  • Terminal boot sequence                         │   │   │
│  │  │  • LocalStorage check                             │   │   │
│  │  │  • Auto-dismiss animation                         │   │   │
│  │  └───────────────────────────────────────────────────┘   │   │
│  │                                                           │   │
│  │  ┌───────────────────────────────────────────────────┐   │   │
│  │  │  TopBar (z-index: 50, fixed top)                 │   │   │
│  │  │  ┌──────────────┬──────────────────────────────┐ │   │   │
│  │  │  │  V_ADITYA    │  COORDINATES | TIME: HH:MM:SS│ │   │   │
│  │  │  │  (Home Link) │  (Live updating clock)       │ │   │   │
│  │  │  └──────────────┴──────────────────────────────┘ │   │   │
│  │  └───────────────────────────────────────────────────┘   │   │
│  │                                                           │   │
│  │  ┌───────────────────────────────────────────────────┐   │   │
│  │  │  BottomBar (z-index: 50, fixed bottom)           │   │   │
│  │  │  ┌───────────────────────┬────────────────────┐  │   │   │
│  │  │  │  COMMS: [GitHub] [LI] │  MENU [☰]          │  │   │   │
│  │  │  │         [Email]        │  (Toggle overlay)   │  │   │   │
│  │  │  └───────────────────────┴────────────────────┘  │   │   │
│  │  │                                                   │   │   │
│  │  │  ┌─────────────────────────────────────────────┐ │   │   │
│  │  │  │  Full-Screen Menu Overlay (z-index: 60)    │ │   │   │
│  │  │  │  • HOME                                     │ │   │   │
│  │  │  │  • MISSION ARCHIVE                          │ │   │   │
│  │  │  │  • OPERATIVE DOSSIER                        │ │   │   │
│  │  │  │  [ESC] TO CLOSE                             │ │   │   │
│  │  │  └─────────────────────────────────────────────┘ │   │   │
│  │  └───────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    MAIN CONTENT AREA                     │   │
│  │                  (pt-20 pb-24 padding)                   │   │
│  │                                                          │   │
│  │              {children} - Page-specific content          │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## PAGE ROUTING STRUCTURE

```
┌──────────────────────────────────────────────────────────────┐
│                         APP ROUTER                           │
└──────────────────────────────────────────────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌────────────────┐   ┌──────────────────┐
│   / (Home)    │   │  /projects     │   │   /about         │
│  page.tsx     │   │   page.tsx     │   │   page.tsx       │
└───────────────┘   └────────────────┘   └──────────────────┘
        │                    │                    │
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌────────────────┐   ┌──────────────────┐
│  HeroSection  │   │  BentoGrid     │   │  SkillTree       │
│  • Name anim  │   │  • ProjectCard │   │  • Categories    │
│  • StatsBlock │   │  • Asymmetric  │   │  • Skill nodes   │
│  • CTA Button │   │  • Responsive  │   │  • Level bars    │
└───────────────┘   └────────────────┘   └──────────────────┘
```

## COMPONENT HIERARCHY

### Home Page (/)
```
app/page.tsx
├── HeroSection
│   ├── Motion animations (letter reveal)
│   ├── StatsBlock
│   │   ├── Operative stats
│   │   ├── Level bars
│   │   └── Online status
│   └── Button (CTA to /projects)
└── Intro Section
    └── Text content
```

### Projects Page (/projects)
```
app/projects/page.tsx
├── Page Header
├── BentoGrid
│   └── ProjectCard[] (x3 featured + additional)
│       ├── Rarity badge
│       ├── Image/placeholder
│       ├── Title & description
│       ├── Tags
│       └── External link
└── Stats Footer
    └── Mission statistics
```

### About Page (/about)
```
app/about/page.tsx
├── Page Header
├── Bio Section
│   ├── Lore (story)
│   └── Quick Stats (location, etc.)
├── SkillTree
│   ├── WEAPONS category
│   │   └── Language skills
│   ├── GEAR category
│   │   └── Framework skills
│   └── BUFFS category
│       └── Soft skills
└── Philosophy Section
    └── Principles cards
```

## DATA FLOW

```
┌─────────────────────────────────────────────────────────────┐
│                      STATIC DATA                            │
└─────────────────────────────────────────────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌────────────────┐   ┌──────────────────┐
│  Projects     │   │   Skills       │   │   Personal Info  │
│  Array        │   │   Array        │   │   Constants      │
│               │   │                │   │                  │
│  • title      │   │  • name        │   │  • Name          │
│  • desc       │   │  • category    │   │  • Role          │
│  • tags       │   │  • level       │   │  • Location      │
│  • rarity     │   │  • icon        │   │  • Social links  │
│  • link       │   │                │   │                  │
└───────────────┘   └────────────────┘   └──────────────────┘
        │                    │                    │
        └────────────────────┼────────────────────┘
                             │
                             ▼
                    ┌────────────────┐
                    │   Components   │
                    │   (Props)      │
                    └────────────────┘
```

## STATE MANAGEMENT

### Client-Side State
```
CustomCursor
├── isHovering (boolean)
├── isMobile (boolean)
├── cursorX (MotionValue)
└── cursorY (MotionValue)

SystemBoot
├── isVisible (boolean)
└── bootSequence (number)

TopBar
├── time (string)
└── mounted (boolean)

BottomBar
└── isMenuOpen (boolean)

SkillTree
└── activeNode (number | null)
```

### LocalStorage
```
SystemBoot
└── 'has_visited_terminal' → 'true' | null
    (Prevents showing boot sequence on return visits)
```

## STYLING SYSTEM

```
┌─────────────────────────────────────────────────────────────┐
│                    TAILWIND CONFIG                          │
│  • Custom colors (accent, background, foreground)           │
│  • Custom fonts (display, mono)                             │
│  • Custom shadows (hard-sm, hard-lg)                        │
│  • Custom animations (blink, glitch, scan)                  │
└─────────────────────────────────────────────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌────────────────┐   ┌──────────────────┐
│  Global CSS   │   │  Utility       │   │  Component       │
│  • Scrollbar  │   │  Classes       │   │  Styles          │
│  • Cursor     │   │  • neo-border  │   │  • Inline via    │
│  • Resets     │   │  • neo-shadow  │   │    className     │
│  • Selection  │   │  • terminal-   │   │  • Conditional   │
│               │   │    text        │   │    via cn()      │
└───────────────┘   └────────────────┘   └──────────────────┘
```

## ANIMATION STRATEGY

### Framer Motion Animations
```
Page Load
├── SystemBoot (opacity, scale)
├── HeroSection
│   ├── Name (stagger letters, slide in)
│   ├── Tagline (fade in, delay)
│   └── StatsBlock (scale in, delay)
├── Scroll-based
│   ├── ProjectCard (whileInView)
│   └── SkillTree (progressive reveal)
└── Interactions
    ├── Button hover (translate, shadow)
    ├── Card hover (lift effect)
    └── Menu (overlay fade + content scale)
```

### CSS Animations
```
Keyframes
├── terminal-blink (cursor █)
├── glitch (position shift)
└── scan (scan line movement)
```

## RESPONSIVE BREAKPOINTS

```
Mobile First Approach

• xs:  <640px   - Mobile (default)
• sm:  ≥640px   - Large mobile
• md:  ≥768px   - Tablet
• lg:  ≥1024px  - Desktop
• xl:  ≥1280px  - Large desktop
• 2xl: ≥1536px  - Ultra-wide

Layout Changes:
├── HeroSection: Stack → Side-by-side (lg)
├── BentoGrid: Stack → Asymmetric Grid (md)
├── SkillTree: Stack → 3 columns (md)
├── TopBar: Hide COORDINATES (sm)
└── Navigation: Full menu always
```

## ACCESSIBILITY FEATURES

```
Semantic HTML
├── <nav> for navigation
├── <main> for content
├── <section> for sections
└── <article> for cards

ARIA Labels
├── Navigation links
├── Social links
├── Interactive elements
└── Menu states

Keyboard Support
├── Tab navigation
├── Enter/Space activation
└── Escape to close menu

Motion Preferences
└── @media (prefers-reduced-motion: reduce)
    • Disable animations
    • Instant transitions
    • Static elements
```

## PERFORMANCE OPTIMIZATIONS

```
Next.js Features
├── App Router (React Server Components)
├── Automatic code splitting
├── Font optimization (next/font)
├── Image optimization (next/image) - ready
└── Static generation

Framer Motion
├── useInView (viewport animations)
├── AnimatePresence (mount/unmount)
└── Motion values (60fps transforms)

Bundle Optimization
├── Tree-shaking
├── Minification
└── Compression (production)
```

## DEPLOYMENT CHECKLIST

```
Pre-deployment
├── [ ] Update all personal information
├── [ ] Add real project data
├── [ ] Replace placeholder images
├── [ ] Update social links
├── [ ] Test on multiple devices
├── [ ] Run lighthouse audit
└── [ ] Check console for errors

Build
├── npm run build
├── Check bundle size
├── Test production build locally
└── Verify all routes work

Deploy
├── Push to GitHub
├── Connect to Vercel
├── Configure environment variables (if any)
└── Deploy
```

## SECURITY CONSIDERATIONS

```
Implemented
├── No sensitive data in client-side code
├── External links use rel="noopener noreferrer"
├── No inline event handlers
└── Safe localStorage usage

Recommendations
├── Add CSP headers (Content Security Policy)
├── Enable HTTPS only
├── Add rate limiting for contact forms (if added)
└── Regular dependency updates
```

## FUTURE ENHANCEMENTS

```
Potential Additions
├── Blog/Articles section
├── Project detail pages
├── Contact form
├── Dark/Light theme toggle
├── Multiple color theme presets
├── 3D elements (Three.js)
├── WebGL effects
├── Analytics integration
├── CMS integration
└── Search functionality
```

---

**ARCHITECTURE VERSION**: 1.0.0
**LAST UPDATED**: 2025-11-24
**STATUS**: PRODUCTION READY
