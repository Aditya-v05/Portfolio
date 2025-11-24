# THE OPERATOR'S TERMINAL - Implementation Guide

## QUICK START

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open http://localhost:3000
```

## COMPLETED DELIVERABLES

### Core Configuration ✅
- [tailwind.config.js](tailwind.config.js) - Custom theme with neo-brutalist design tokens
- [app/layout.tsx](app/layout.tsx) - Root layout with fonts, HUD, and cursor
- [app/globals.css](app/globals.css) - Global styles, custom scrollbar, cursor styles
- [lib/utils.ts](lib/utils.ts) - Utility functions (cn helper, localStorage, etc.)

### Components ✅

#### Cursor & Preloader
- [components/cursor/CustomCursor.tsx](components/cursor/CustomCursor.tsx) - Crosshair cursor with hover states
- [components/preloader/SystemBoot.tsx](components/preloader/SystemBoot.tsx) - Terminal-style boot sequence

#### HUD Navigation
- [components/hud/TopBar.tsx](components/hud/TopBar.tsx) - Top bar with name and live clock
- [components/hud/BottomBar.tsx](components/hud/BottomBar.tsx) - Bottom bar with social links and menu

#### Hero Section
- [components/hero/HeroSection.tsx](components/hero/HeroSection.tsx) - Animated hero with name reveal
- [components/hero/StatsBlock.tsx](components/hero/StatsBlock.tsx) - Game-style stats panel

#### Projects
- [components/projects/ProjectCard.tsx](components/projects/ProjectCard.tsx) - Neo-brutalist project card
- [components/projects/BentoGrid.tsx](components/projects/BentoGrid.tsx) - Asymmetrical grid layout

#### About
- [components/about/SkillTree.tsx](components/about/SkillTree.tsx) - Interactive skill tree with progress bars

#### UI Elements
- [components/ui/Button.tsx](components/ui/Button.tsx) - Reusable neo-brutalist button

### Pages ✅
- [app/page.tsx](app/page.tsx) - Home page with hero
- [app/projects/page.tsx](app/projects/page.tsx) - Mission Archive (projects)
- [app/about/page.tsx](app/about/page.tsx) - Operative Dossier (about)

## CUSTOMIZATION CHECKLIST

### Essential Updates (Do These First)

#### 1. Personal Information
- [ ] Update name in [components/preloader/SystemBoot.tsx:25](components/preloader/SystemBoot.tsx)
- [ ] Update name in [components/hud/TopBar.tsx:42](components/hud/TopBar.tsx)
- [ ] Update name in [components/hero/HeroSection.tsx:13](components/hero/HeroSection.tsx)
- [ ] Update metadata in [app/layout.tsx:25](app/layout.tsx)
- [ ] Update location in [components/hud/TopBar.tsx:48](components/hud/TopBar.tsx)

#### 2. Social Links
- [ ] Update GitHub URL in [components/hud/BottomBar.tsx:18](components/hud/BottomBar.tsx)
- [ ] Update LinkedIn URL in [components/hud/BottomBar.tsx:23](components/hud/BottomBar.tsx)
- [ ] Update Email in [components/hud/BottomBar.tsx:28](components/hud/BottomBar.tsx)

#### 3. Projects
- [ ] Replace project data in [app/projects/page.tsx:14-31](app/projects/page.tsx)
- [ ] Add project links
- [ ] Customize project rarities (COMMON, RARE, LEGENDARY)

#### 4. About Page
- [ ] Update bio in [app/about/page.tsx:40-58](app/about/page.tsx)
- [ ] Update location/contact info in [app/about/page.tsx:70-86](app/about/page.tsx)
- [ ] Update start year in [components/hero/StatsBlock.tsx:14](components/hero/StatsBlock.tsx)

#### 5. Skills
- [ ] Update skills in [components/about/SkillTree.tsx:25-41](components/about/SkillTree.tsx)
- [ ] Adjust skill levels
- [ ] Add/remove skills as needed

### Optional Customization

#### Change Accent Color
Current: Neon Green (#39ff14)

To change:
1. Update [tailwind.config.js:17-20](tailwind.config.js)
2. Update shadow colors in [tailwind.config.js:28-33](tailwind.config.js)

Available presets:
- Neon Green: `#39ff14`
- Safety Orange: `#ff4f00`
- Cyber Yellow: `#ffff00`
- Hot Pink: `#ff00ff`

#### Typography
Current fonts:
- Display: Oswald
- Mono: JetBrains Mono

To change, update [app/layout.tsx:7-20](app/layout.tsx)

## FEATURES IMPLEMENTED

### Animations
- [x] Letter-by-letter name reveal
- [x] Staggered stat animations
- [x] Hover effects on cards
- [x] Page transitions ready
- [x] Progress bar animations
- [x] Blinking cursor effect

### Interactions
- [x] Custom crosshair cursor
- [x] Cursor transforms on hover
- [x] Full-screen menu overlay
- [x] Project card hover effects
- [x] Skill tree hover states

### UX/UI
- [x] Live clock in HUD
- [x] System boot sequence (first visit only)
- [x] Neo-brutalist hard shadows
- [x] Asymmetrical Bento Grid
- [x] Custom scrollbar
- [x] Responsive design (mobile-first)

### Accessibility
- [x] ARIA labels
- [x] Semantic HTML
- [x] Keyboard navigation
- [x] Reduced motion support
- [x] Mobile cursor fallback

## OPTIONAL ENHANCEMENTS

### 1. Sound Effects (Howler.js)

Install:
```bash
npm install howler @types/howler
```

Create hook at `hooks/useSound.ts`:
```tsx
import { Howl } from 'howler'

export const useSound = (src: string) => {
  const sound = new Howl({ src: [src] })
  return () => sound.play()
}
```

Usage:
```tsx
const playClick = useSound('/sounds/click.mp3')

<button onClick={() => {
  playClick()
  // ... logic
}}>
```

Add sound files to `public/sounds/`:
- `click.mp3` - Button clicks
- `hover.mp3` - Hover sounds
- `boot.mp3` - Boot sequence
- `transition.mp3` - Page transitions

### 2. Konami Code Easter Egg

Add to `app/layout.tsx` inside the component:

```tsx
'use client'

import { useEffect } from 'react'

// Inside component:
useEffect(() => {
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
                      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
                      'b', 'a']
  let index = 0

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === konamiCode[index]) {
      index++
      if (index === konamiCode.length) {
        // Change accent color
        document.documentElement.style.setProperty('--tw-accent', '#ff00ff')
        // Show message
        alert('CHEAT CODE ACTIVATED!')
        index = 0
      }
    } else {
      index = 0
    }
  }

  window.addEventListener('keydown', handleKeyDown)
  return () => window.removeEventListener('keydown', handleKeyDown)
}, [])
```

### 3. Scroll Progress Bar

Add to `components/ui/ScrollProgress.tsx`:

```tsx
'use client'

import { motion, useScroll } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-accent z-[100] origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  )
}
```

Add to [app/layout.tsx](app/layout.tsx):
```tsx
import ScrollProgress from '@/components/ui/ScrollProgress'

// In body:
<ScrollProgress />
```

## DESIGN TOKENS

### Colors
```css
Background: #0a0a0a (void black)
Foreground: #ffffff (pure white)
Accent: #39ff14 (neon green)
Border: #333333 (dark gray)
```

### Spacing (8px base)
```
8px, 16px, 24px, 32px, 48px, 64px
```

### Borders
```
2px solid (default)
4px solid (emphasis)
```

### Shadows
```
Hard shadow small: 4px 4px 0px
Hard shadow large: 6px 6px 0px
No blur, no spread
```

### Typography Scale
```
Display: Oswald (700-900 weight)
Mono: JetBrains Mono (400-600 weight)
```

## FILE REFERENCE

### Key Configuration Points

| File | Line | Purpose |
|------|------|---------|
| tailwind.config.js | 17 | Accent color |
| app/layout.tsx | 25 | Site metadata |
| components/hero/HeroSection.tsx | 13 | Hero name |
| components/preloader/SystemBoot.tsx | 25 | Boot message |
| app/projects/page.tsx | 14 | Project data |
| components/about/SkillTree.tsx | 25 | Skills list |
| components/hud/BottomBar.tsx | 15 | Social links |

## TROUBLESHOOTING

### Cursor not showing
- Check if device is touch-enabled (cursor auto-hides on mobile)
- Verify `cursor: none` in globals.css
- Check browser console for errors

### Fonts not loading
- Verify internet connection (Google Fonts)
- Check Next.js font configuration
- Clear browser cache

### Animations not working
- Check if user has `prefers-reduced-motion` enabled
- Verify Framer Motion installation
- Check browser console for errors

### LocalStorage errors
- Check if browser allows localStorage
- Clear browser data
- Check incognito/private mode restrictions

## PERFORMANCE OPTIMIZATION

### Images
Replace placeholder divs with actual images using Next.js Image:

```tsx
import Image from 'next/image'

<Image
  src="/projects/project1.jpg"
  alt="Project name"
  width={800}
  height={600}
  className="object-cover"
/>
```

### Code Splitting
Use dynamic imports for heavy components:

```tsx
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
  loading: () => <p>Loading...</p>
})
```

### Production Build
```bash
npm run build
npm start
```

Check build output for bundle size warnings.

## DEPLOYMENT

### Vercel (Recommended)
1. Push to GitHub
2. Import project in Vercel
3. Deploy

### Manual Deploy
```bash
npm run build
# Upload .next folder to server
# Run: npm start
```

## MAINTENANCE

### Adding New Projects
1. Edit [app/projects/page.tsx](app/projects/page.tsx)
2. Add project object to `projects` array
3. Optional: Add images to `public/projects/`

### Updating Skills
1. Edit [components/about/SkillTree.tsx](components/about/SkillTree.tsx)
2. Add/remove from `skills` array
3. Adjust levels as needed

### Changing Colors
1. Update [tailwind.config.js](tailwind.config.js)
2. Rebuild: `npm run dev`

## SUPPORT

For issues or questions:
1. Check [README.md](README.md)
2. Review component JSDoc comments
3. Check browser console for errors

---

**STATUS**: READY FOR DEPLOYMENT
**VERSION**: 1.0.0
**LAST UPDATED**: 2025-11-24
