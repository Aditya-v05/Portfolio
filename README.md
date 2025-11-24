# THE OPERATOR'S TERMINAL

A chic neo-brutalist portfolio site with high-end video game HUD aesthetics. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## FEATURES

### Core Features
- Custom crosshair cursor with smooth animations
- System boot preloader with terminal-style loading sequence
- HUD navigation with live clock and stats
- Animated hero section with letter-by-letter reveal
- Neo-brutalist project cards with hard shadows
- Asymmetrical Bento Grid layout
- Interactive skill tree with progress bars
- Full-screen menu overlay
- Responsive design (mobile-first)
- Accessibility support (reduced motion, ARIA labels)

### 🎮 Advanced Features (NEW!)

**Tier 1: Visual Glitch Effects**
- **GlitchText Component** - RGB chromatic aberration with character corruption
- **CRT Monitor Effect** - Authentic retro terminal overlay with scan lines
- **ASCII Loaders** - Retro terminal-style loading animations (spinner, progress, matrix)
- **Interactive Terminal** - Full command-line interface (Press `~` or `Ctrl+K`)

**Tier 2: Next-Level Interactions**
- **3D Parallax Cards** - Cards that tilt in 3D space with depth layers
- **Weapon Inventory Grid** - Game-style project showcase with rarity tiers
- **Magnetic Buttons** - Elements that pull toward your cursor

👉 **[View Full Feature Documentation](ADVANCED_FEATURES.md)**
👉 **[See Live Demo](/showcase)** - Visit `/showcase` after running the dev server

## TECH STACK

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React Icons

## SETUP

### Prerequisites

- Node.js 18+
- npm or yarn or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## CUSTOMIZATION

### Personal Information

Update the following in the respective files:

1. **Name & Role**:
   - [components/preloader/SystemBoot.tsx](components/preloader/SystemBoot.tsx#L25) - Boot sequence welcome message
   - [components/hud/TopBar.tsx](components/hud/TopBar.tsx#L42) - Header name
   - [components/hero/HeroSection.tsx](components/hero/HeroSection.tsx#L13) - Hero name
   - [app/layout.tsx](app/layout.tsx) - Metadata

2. **Accent Color**:
   - [tailwind.config.js](tailwind.config.js) - Change `accent` color values
   - Update hex color throughout CSS if needed

3. **Projects**:
   - [app/projects/page.tsx](app/projects/page.tsx#L14) - Replace project data with your own

4. **Social Links**:
   - [components/hud/BottomBar.tsx](components/hud/BottomBar.tsx#L15) - Update social media URLs

5. **Skills**:
   - [components/about/SkillTree.tsx](components/about/SkillTree.tsx#L25) - Update skill list

6. **About Content**:
   - [app/about/page.tsx](app/about/page.tsx) - Update bio and stats

### Color Themes

To change the accent color, modify `tailwind.config.js`:

```js
colors: {
  accent: {
    DEFAULT: '#39ff14', // Neon Green (current)
    // DEFAULT: '#ff4f00', // Safety Orange
    // DEFAULT: '#ffff00', // Cyber Yellow
    // DEFAULT: '#ff00ff', // Hot Pink
    muted: 'rgba(57, 255, 20, 0.6)', // Update this too
  },
}
```

Update hard shadow colors to match:

```js
boxShadow: {
  'hard-sm': '4px 4px 0px #39ff14', // Match your accent
  'hard-lg': '6px 6px 0px #39ff14',
  // ...
}
```

## PROJECT STRUCTURE

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with HUD
│   ├── page.tsx            # Home page
│   ├── projects/
│   │   └── page.tsx        # Projects page
│   ├── about/
│   │   └── page.tsx        # About page
│   └── globals.css         # Global styles
├── components/
│   ├── cursor/
│   │   └── CustomCursor.tsx
│   ├── hud/
│   │   ├── TopBar.tsx
│   │   └── BottomBar.tsx
│   ├── preloader/
│   │   └── SystemBoot.tsx
│   ├── hero/
│   │   ├── HeroSection.tsx
│   │   └── StatsBlock.tsx
│   ├── projects/
│   │   ├── BentoGrid.tsx
│   │   └── ProjectCard.tsx
│   ├── about/
│   │   └── SkillTree.tsx
│   └── ui/
│       └── Button.tsx
├── lib/
│   └── utils.ts
└── public/
```

## OPTIONAL ENHANCEMENTS

### Sound Effects

To add sound effects on interactions:

1. Install Howler.js:
```bash
npm install howler
npm install --save-dev @types/howler
```

2. Add sound files to `public/sounds/`

3. Create a hook:
```tsx
// hooks/useSound.ts
import { Howl } from 'howler'

export const useSound = (src: string) => {
  const sound = new Howl({ src })
  return () => sound.play()
}
```

4. Use in components:
```tsx
const playClick = useSound('/sounds/click.mp3')

<button onClick={() => {
  playClick()
  // ... other logic
}}>
```

### Konami Code Easter Egg

Add to `app/layout.tsx`:

```tsx
'use client'

useEffect(() => {
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
  let konamiIndex = 0

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === konamiCode[konamiIndex]) {
      konamiIndex++
      if (konamiIndex === konamiCode.length) {
        // Trigger easter egg - change theme
        document.documentElement.style.setProperty('--accent', '#ff00ff')
        konamiIndex = 0
      }
    } else {
      konamiIndex = 0
    }
  }

  window.addEventListener('keydown', handleKeyDown)
  return () => window.removeEventListener('keydown', handleKeyDown)
}, [])
```

## DEPLOYMENT

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Other Platforms

The site can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- Cloudflare Pages

Build command: `npm run build`
Output directory: `.next`

## PERFORMANCE TIPS

1. Optimize images using Next.js Image component
2. Use dynamic imports for heavy components
3. Enable compression in production
4. Implement page transitions carefully to avoid layout shift

## ACCESSIBILITY

The site includes:
- ARIA labels on interactive elements
- Semantic HTML structure
- Keyboard navigation support
- Reduced motion support via `prefers-reduced-motion`
- Custom cursor hidden on mobile/touch devices

## LICENSE

MIT License - feel free to use this template for your own portfolio.

## CREDITS

Design inspired by:
- NieR: Automata UI
- Cyberpunk 2077 HUD
- Neo-brutalist web design
- Swiss typography

---

**SYSTEM STATUS**: ONLINE | **VERSION**: 1.0.0 | **LAST UPDATE**: 2025
