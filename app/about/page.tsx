import type { Metadata } from 'next'
import SkillTree from '@/components/about/SkillTree'
import { Mail, MapPin, Calendar } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Operative Dossier | V Aditya',
  description: 'Background, skills, and lore',
}

/**
 * About page - Operative Dossier
 */
export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="border-b-2 border-border py-16">
        <div className="container-custom">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-px bg-accent" />
              <span className="font-mono text-accent text-sm uppercase tracking-wider">
                Classified Intel
              </span>
            </div>

            <h1 className="heading-display text-5xl md:text-7xl lg:text-8xl">
              OPERATIVE DOSSIER
            </h1>

            <p className="font-mono text-foreground/70 text-base max-w-2xl leading-relaxed">
              Background information, skill assessments, and mission history.
            </p>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-16 border-b-2 border-border">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Story */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="font-display text-2xl uppercase border-l-4 border-accent pl-4">
                  LORE
                </h2>
                <div className="font-mono text-sm text-foreground/70 leading-relaxed space-y-4">
                  <p>
                    Born from a passion for solving complex problems through
                    elegant code. Specialized in backend development with a focus
                    on building scalable, performant systems that power modern
                    applications.
                  </p>
                  <p>
                    Journey began with curiosity about how things work under the
                    hood. That curiosity evolved into expertise in server-side
                    technologies, database architecture, and cloud infrastructure.
                  </p>
                  <p>
                    Every project is a mission. Every bug is a puzzle. Every
                    optimization is a victory. The terminal is home, the codebase
                    is the battlefield, and clean architecture is the weapon.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Quick Stats */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="font-display text-2xl uppercase border-l-4 border-accent pl-4">
                  QUICK STATS
                </h2>
                <div className="space-y-4">
                  {[
                    {
                      icon: MapPin,
                      label: 'LOCATION',
                      value: 'India',
                    },
                    {
                      icon: Calendar,
                      label: 'ACTIVE SINCE',
                      value: '2020',
                    },
                    {
                      icon: Mail,
                      label: 'CONTACT',
                      value: 'contact@example.com',
                    },
                  ].map((stat) => {
                    const Icon = stat.icon
                    return (
                      <div
                        key={stat.label}
                        className="border-2 border-foreground bg-background p-4 flex items-center gap-4"
                      >
                        <div className="w-10 h-10 border-2 border-accent flex items-center justify-center shrink-0">
                          <Icon size={20} className="text-accent" />
                        </div>
                        <div className="font-mono text-sm flex-1">
                          <div className="text-accent-muted text-xs">
                            {stat.label}
                          </div>
                          <div className="text-foreground font-bold mt-1">
                            {stat.value}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Current Status */}
              <div className="border-2 border-accent bg-background p-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent animate-pulse" />
                    <span className="font-mono text-sm text-accent uppercase">
                      Current Status
                    </span>
                  </div>
                  <p className="font-mono text-xs text-foreground/70 leading-relaxed">
                    Available for new missions and collaborations. Open to
                    backend development roles and interesting technical challenges.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Tree */}
      <SkillTree />

      {/* Philosophy Section */}
      <section className="py-16 border-t-2 border-border">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              <h2 className="font-display text-3xl md:text-4xl uppercase text-center">
                OPERATIVE PRINCIPLES
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: 'CLEAN CODE',
                    description:
                      'Code should be readable, maintainable, and self-documenting.',
                  },
                  {
                    title: 'PERFORMANCE',
                    description:
                      'Optimize for speed and efficiency without sacrificing clarity.',
                  },
                  {
                    title: 'SCALABILITY',
                    description:
                      'Build systems that grow gracefully with demand.',
                  },
                ].map((principle, index) => (
                  <div
                    key={principle.title}
                    className="border-2 border-foreground bg-background p-6 space-y-3"
                  >
                    <div className="font-mono text-accent text-xs">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <h3 className="font-display text-xl uppercase">
                      {principle.title}
                    </h3>
                    <p className="font-mono text-xs text-foreground/70 leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
