'use client'

import ProjectCard, { ProjectCardProps } from './ProjectCard'

interface BentoGridProps {
  projects: ProjectCardProps[]
}

/**
 * Asymmetrical Bento Grid layout for project cards
 * Uses CSS Grid with named areas for responsive layout
 */
export default function BentoGrid({ projects }: BentoGridProps) {
  // Assign grid areas based on index for asymmetrical layout
  const gridAreas = ['a', 'b', 'c']

  return (
    <div className="container-custom py-16">
      {/* Desktop Grid - Asymmetrical Bento Layout */}
      <div
        className="hidden md:grid gap-6 auto-rows-[400px]"
        style={{
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateAreas: `
            "a a b"
            "c c b"
          `,
        }}
      >
        {projects.slice(0, 3).map((project, index) => (
          <ProjectCard
            key={project.title}
            {...project}
            gridArea={gridAreas[index]}
          />
        ))}
      </div>

      {/* Mobile Grid - Stacked */}
      <div className="md:hidden space-y-6">
        {projects.slice(0, 3).map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>

      {/* Additional Projects - Regular Grid */}
      {projects.length > 3 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {projects.slice(3).map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      )}
    </div>
  )
}
