import type { Metadata } from 'next'
import BentoGrid from '@/components/projects/BentoGrid'
import { ProjectCardProps } from '@/components/projects/ProjectCard'

export const metadata: Metadata = {
  title: 'Mission Archive | V Aditya',
  description: 'Completed missions and active projects',
}

/**
 * Projects page - Mission Archive
 */
export default function ProjectsPage() {
  // Project data - Replace with your actual projects
  const projects: ProjectCardProps[] = [
    {
      title: 'SYNTAX',
      description: 'A modern code editor with syntax highlighting and intelligent autocomplete. Built with performance and developer experience in mind.',
      tags: ['TYPESCRIPT', 'REACT', 'MONACO'],
      rarity: 'LEGENDARY',
      link: '#',
    },
    {
      title: 'SKEDULER',
      description: 'Smart scheduling platform with AI-powered optimization. Helps teams coordinate and manage their time efficiently.',
      tags: ['NODE.JS', 'POSTGRES', 'AI'],
      rarity: 'RARE',
      link: '#',
    },
    {
      title: 'GLIMPSE',
      description: 'Real-time analytics dashboard providing instant insights into application metrics and user behavior patterns.',
      tags: ['PYTHON', 'REDIS', 'WEBSOCKETS'],
      rarity: 'RARE',
      link: '#',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="border-b-2 border-border py-16">
        <div className="container-custom">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-px bg-accent" />
              <span className="font-mono text-accent text-sm uppercase tracking-wider">
                Quest Log
              </span>
            </div>

            <h1 className="heading-display text-5xl md:text-7xl lg:text-8xl">
              MISSION ARCHIVE
            </h1>

            <p className="font-mono text-foreground/70 text-base max-w-2xl leading-relaxed">
              A collection of completed missions and ongoing projects.
              Each representing a unique challenge conquered through code.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <BentoGrid projects={projects} />

      {/* Stats Footer */}
      <section className="border-t-2 border-border py-12">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'MISSIONS COMPLETED', value: '3' },
              { label: 'TECHNOLOGIES DEPLOYED', value: '12+' },
              { label: 'LINES OF CODE', value: '50K+' },
              { label: 'COFFEE CONSUMED', value: '∞' },
            ].map((stat) => (
              <div key={stat.label} className="space-y-2">
                <div className="font-display text-3xl md:text-4xl text-accent">
                  {stat.value}
                </div>
                <div className="font-mono text-xs text-foreground/60 uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
