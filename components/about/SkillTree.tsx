'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Code2,
  Database,
  Server,
  Cloud,
  Terminal,
  GitBranch,
  Layers,
  Zap,
} from 'lucide-react'

interface Skill {
  name: string
  icon: any
  category: 'WEAPONS' | 'GEAR' | 'BUFFS'
  level: number
}

/**
 * SVG-based skill tree with animated connections
 */
export default function SkillTree() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeNode, setActiveNode] = useState<number | null>(null)

  const skills: Skill[] = [
    // WEAPONS (Languages)
    { name: 'JavaScript', icon: Code2, category: 'WEAPONS', level: 90 },
    { name: 'TypeScript', icon: Terminal, category: 'WEAPONS', level: 85 },
    { name: 'Python', icon: Code2, category: 'WEAPONS', level: 80 },

    // GEAR (Frameworks & Tools)
    { name: 'Node.js', icon: Server, category: 'GEAR', level: 88 },
    { name: 'React', icon: Layers, category: 'GEAR', level: 85 },
    { name: 'PostgreSQL', icon: Database, category: 'GEAR', level: 82 },
    { name: 'Docker', icon: Cloud, category: 'GEAR', level: 78 },

    // BUFFS (Skills)
    { name: 'System Design', icon: GitBranch, category: 'BUFFS', level: 85 },
    { name: 'Performance', icon: Zap, category: 'BUFFS', level: 88 },
  ]

  const categories = ['WEAPONS', 'GEAR', 'BUFFS'] as const

  return (
    <div ref={ref} className="py-16">
      <div className="container-custom">
        <div className="space-y-12">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-px bg-accent" />
              <span className="font-mono text-accent text-sm uppercase tracking-wider">
                Loadout
              </span>
            </div>
            <h2 className="heading-display text-4xl md:text-6xl">
              SKILL TREE
            </h2>
          </div>

          {/* Skill Categories */}
          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category, categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: categoryIndex * 0.2 }}
                className="space-y-6"
              >
                {/* Category Header */}
                <div className="border-2 border-accent bg-background p-4">
                  <h3 className="font-display text-xl uppercase text-accent">
                    {category}
                  </h3>
                  <p className="font-mono text-xs text-foreground/60 mt-1">
                    {category === 'WEAPONS' && 'Programming Languages'}
                    {category === 'GEAR' && 'Frameworks & Tools'}
                    {category === 'BUFFS' && 'Core Competencies'}
                  </p>
                </div>

                {/* Skills in Category */}
                <div className="space-y-4">
                  {skills
                    .filter((skill) => skill.category === category)
                    .map((skill, skillIndex) => {
                      const Icon = skill.icon
                      const globalIndex =
                        categoryIndex * 3 + skillIndex

                      return (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{
                            delay: categoryIndex * 0.2 + skillIndex * 0.1,
                          }}
                          onHoverStart={() => setActiveNode(globalIndex)}
                          onHoverEnd={() => setActiveNode(null)}
                          className="border-2 border-foreground bg-background p-4 hover:border-accent transition-colors cursor-pointer"
                        >
                          {/* Skill Header */}
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 border-2 border-accent flex items-center justify-center">
                              <Icon size={16} className="text-accent" />
                            </div>
                            <span className="font-mono text-sm font-bold">
                              {skill.name}
                            </span>
                          </div>

                          {/* Level Bar */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between font-mono text-xs text-foreground/60">
                              <span>LEVEL</span>
                              <span className="tabular-nums">
                                {skill.level}%
                              </span>
                            </div>
                            <div className="h-2 border-2 border-foreground bg-background relative overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={
                                  isInView
                                    ? { width: `${skill.level}%` }
                                    : {}
                                }
                                transition={{
                                  delay:
                                    categoryIndex * 0.2 +
                                    skillIndex * 0.1 +
                                    0.3,
                                  duration: 0.8,
                                }}
                                className="h-full bg-accent"
                              />
                            </div>
                          </div>
                        </motion.div>
                      )
                    })}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
            className="border-2 border-border bg-background p-6"
          >
            <div className="font-mono text-xs text-foreground/60 space-y-2">
              <p>
                <span className="text-accent">[WEAPONS]</span> Core programming
                languages mastered through extensive use
              </p>
              <p>
                <span className="text-accent">[GEAR]</span> Frameworks, libraries,
                and tools deployed in production
              </p>
              <p>
                <span className="text-accent">[BUFFS]</span> Soft skills and
                architectural knowledge that enhance development
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
