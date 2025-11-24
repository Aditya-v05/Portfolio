import type { Metadata } from 'next'
import GlitchText from '@/components/ui/GlitchText'
import ASCIILoader, { LoadingDots } from '@/components/ui/ASCIILoader'
import MagneticButton, { MagneticIcon } from '@/components/ui/MagneticButton'
import ParallaxCard from '@/components/projects/ParallaxCard'
import InventoryGrid, { InventoryItem } from '@/components/projects/InventoryGrid'
import { Github, Linkedin, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Component Showcase | V Aditya',
  description: 'Demo of all enhanced components and effects',
}

/**
 * Showcase page demonstrating all new tier 1 & 2 features
 */
export default function ShowcasePage() {
  // Sample inventory items
  const inventoryItems: InventoryItem[] = [
    {
      title: 'SYNTAX',
      description: 'Advanced code editor with real-time collaboration and intelligent autocomplete',
      tags: ['TYPESCRIPT', 'REACT', 'MONACO'],
      rarity: 'LEGENDARY',
      stats: {
        tech: ['TypeScript', 'React', 'WebSockets'],
        duration: '6 months',
        performance: '99.9% uptime',
      },
      link: '#',
      github: '#',
    },
    {
      title: 'SKEDULER',
      description: 'AI-powered scheduling platform with smart optimization algorithms',
      tags: ['NODE.JS', 'POSTGRES', 'AI'],
      rarity: 'EPIC',
      stats: {
        tech: ['Node.js', 'PostgreSQL', 'TensorFlow'],
        duration: '4 months',
        performance: '10K+ users',
      },
      link: '#',
      github: '#',
    },
    {
      title: 'GLIMPSE',
      description: 'Real-time analytics dashboard with live data visualization',
      tags: ['PYTHON', 'REDIS', 'WEBSOCKETS'],
      rarity: 'RARE',
      stats: {
        tech: ['Python', 'Redis', 'Chart.js'],
        duration: '3 months',
        performance: '1M+ events/day',
      },
      link: '#',
    },
    {
      title: 'DATAFLOW',
      description: 'ETL pipeline automation tool',
      tags: ['PYTHON', 'AIRFLOW'],
      rarity: 'RARE',
      stats: {
        tech: ['Python', 'Apache Airflow'],
        duration: '2 months',
        performance: '500GB+ processed',
      },
    },
    {
      title: 'APIFORGE',
      description: 'REST API generator and testing suite',
      tags: ['NODE.JS', 'EXPRESS'],
      rarity: 'COMMON',
      stats: {
        tech: ['Node.js', 'Express', 'Jest'],
        duration: '1 month',
        performance: '100+ endpoints',
      },
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero with Glitch Text */}
      <section className="border-b-2 border-border py-24">
        <div className="container-custom text-center space-y-8">
          <GlitchText
            as="h1"
            className="heading-display text-6xl md:text-8xl"
            triggerOnHover={true}
          >
            COMPONENT SHOWCASE
          </GlitchText>

          <p className="font-mono text-foreground/60 text-sm max-w-2xl mx-auto">
            Demonstrating all Tier 1 & Tier 2 enhancements with glitch effects,
            CRT overlays, ASCII loaders, interactive terminal, 3D parallax, and magnetic interactions
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <MagneticButton variant="primary" size="lg" magneticStrength={0.4}>
              PRIMARY MAGNETIC
            </MagneticButton>
            <MagneticButton variant="secondary" size="lg" magneticStrength={0.4}>
              SECONDARY MAGNETIC
            </MagneticButton>
            <MagneticButton variant="ghost" size="lg" magneticStrength={0.4}>
              GHOST MAGNETIC
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Glitch Text Demo */}
      <section className="py-16 border-b-2 border-border">
        <div className="container-custom">
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="font-display text-3xl uppercase">
                1. GLITCH TEXT EFFECTS
              </h2>
              <p className="font-mono text-sm text-foreground/60">
                RGB chromatic aberration with character corruption
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="border-2 border-foreground p-8 space-y-4">
                <div className="font-mono text-xs text-accent mb-4">
                  HOVER TO TRIGGER:
                </div>
                <GlitchText
                  as="h3"
                  className="font-display text-4xl"
                  triggerOnHover={true}
                >
                  HOVER ME
                </GlitchText>
              </div>

              <div className="border-2 border-foreground p-8 space-y-4">
                <div className="font-mono text-xs text-accent mb-4">
                  AUTO GLITCH (5% chance/sec):
                </div>
                <GlitchText
                  as="h3"
                  className="font-display text-4xl"
                  glitchChance={20}
                >
                  WATCH ME
                </GlitchText>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ASCII Loaders */}
      <section className="py-16 border-b-2 border-border">
        <div className="container-custom">
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="font-display text-3xl uppercase">
                2. ASCII LOADING STATES
              </h2>
              <p className="font-mono text-sm text-foreground/60">
                Retro terminal-style loaders
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="border-2 border-foreground p-8 flex flex-col items-center justify-center min-h-[200px]">
                <ASCIILoader type="spinner" text="LOADING..." size="lg" />
              </div>

              <div className="border-2 border-foreground p-8 flex flex-col items-center justify-center min-h-[200px]">
                <ASCIILoader
                  type="progress"
                  progress={65}
                  text="Processing data..."
                  size="md"
                />
              </div>

              <div className="border-2 border-foreground p-8 flex flex-col items-center justify-center min-h-[200px]">
                <ASCIILoader type="matrix" text="MATRIX RAIN" size="sm" />
              </div>
            </div>

            <div className="border-2 border-accent p-6">
              <LoadingDots size="md" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Terminal */}
      <section className="py-16 border-b-2 border-border">
        <div className="container-custom">
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="font-display text-3xl uppercase">
                3. INTERACTIVE TERMINAL
              </h2>
              <p className="font-mono text-sm text-foreground/60">
                Press <kbd className="px-2 py-1 border border-accent text-accent">~</kbd> or{' '}
                <kbd className="px-2 py-1 border border-accent text-accent">Ctrl+K</kbd> to open
              </p>
            </div>

            <div className="border-2 border-foreground p-8 space-y-4">
              <div className="font-mono text-sm space-y-2">
                <div className="text-accent">AVAILABLE COMMANDS:</div>
                <div className="grid md:grid-cols-2 gap-2 text-xs text-foreground/70">
                  <div><span className="text-accent">/help</span> - List commands</div>
                  <div><span className="text-accent">/goto [page]</span> - Navigate</div>
                  <div><span className="text-accent">/theme [color]</span> - Change theme</div>
                  <div><span className="text-accent">/matrix</span> - Easter egg</div>
                  <div><span className="text-accent">/whoami</span> - User info</div>
                  <div><span className="text-accent">/clear</span> - Clear output</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Parallax Cards */}
      <section className="py-16 border-b-2 border-border">
        <div className="container-custom">
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="font-display text-3xl uppercase">
                4. 3D PARALLAX CARDS
              </h2>
              <p className="font-mono text-sm text-foreground/60">
                Move your mouse over cards to see depth effect
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <ParallaxCard
                title="PARALLAX DEMO"
                description="Card tilts in 3D space and layers move at different speeds creating depth. Cursor-following gradient overlay adds premium feel."
                tags={['3D', 'PARALLAX', 'INTERACTIVE']}
                rarity="LEGENDARY"
              />
              <ParallaxCard
                title="DEPTH LAYERS"
                description="Multiple transform layers with different z-index values create true 3D depth perception. Spring animations ensure smooth movement."
                tags={['DEPTH', 'ANIMATION', 'UX']}
                rarity="RARE"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Inventory Grid */}
      <section className="py-16 border-b-2 border-border">
        <div className="container-custom">
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="font-display text-3xl uppercase">
                5. WEAPON INVENTORY SHOWCASE
              </h2>
              <p className="font-mono text-sm text-foreground/60">
                Click items to view details. Hover for quick stats.
              </p>
            </div>
          </div>
        </div>
      </section>

      <InventoryGrid items={inventoryItems} maxSlots={9} />

      {/* Magnetic Icons */}
      <section className="py-16 border-b-2 border-border">
        <div className="container-custom">
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="font-display text-3xl uppercase">
                6. MAGNETIC INTERACTIONS
              </h2>
              <p className="font-mono text-sm text-foreground/60">
                Icons and buttons pull toward your cursor
              </p>
            </div>

            <div className="border-2 border-foreground p-12 flex justify-center gap-8">
              <MagneticIcon href="#" label="GitHub">
                <Github size={32} />
              </MagneticIcon>
              <MagneticIcon href="#" label="LinkedIn">
                <Linkedin size={32} />
              </MagneticIcon>
              <MagneticIcon href="#" label="Email">
                <Mail size={32} />
              </MagneticIcon>
            </div>
          </div>
        </div>
      </section>

      {/* CRT Effect Info */}
      <section className="py-16">
        <div className="container-custom">
          <div className="border-2 border-accent p-8 space-y-4">
            <h2 className="font-display text-2xl uppercase text-accent">
              ACTIVE EFFECTS
            </h2>
            <div className="font-mono text-sm text-foreground/70 space-y-2">
              <div>✓ CRT Monitor Overlay (scan lines, vignette, screen curvature)</div>
              <div>✓ Custom Crosshair Cursor (desktop only)</div>
              <div>✓ Magnetic Interactions (buttons & icons)</div>
              <div>✓ Terminal Command System (~ or Ctrl+K)</div>
              <div>✓ Reduced Motion Support (accessibility)</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
