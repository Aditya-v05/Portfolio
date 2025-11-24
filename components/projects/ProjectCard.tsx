'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ProjectCardProps {
  title: string
  description: string
  tags: string[]
  rarity?: 'COMMON' | 'RARE' | 'LEGENDARY'
  image?: string
  link?: string
  gridArea?: string
}

/**
 * Neo-brutalist project card with hard shadows and hover effects
 */
export default function ProjectCard({
  title,
  description,
  tags,
  rarity = 'COMMON',
  image,
  link,
  gridArea,
}: ProjectCardProps) {
  const rarityColors = {
    COMMON: 'text-foreground border-foreground',
    RARE: 'text-blue-400 border-blue-400',
    LEGENDARY: 'text-accent border-accent',
  }

  const rarityShadows = {
    COMMON: 'shadow-hard-lg-white',
    RARE: 'shadow-[6px_6px_0px_#60a5fa]',
    LEGENDARY: 'shadow-hard-lg',
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{
        y: -4,
        transition: { duration: 0.2 },
      }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'group relative bg-background border-2 transition-all duration-200 cursor-pointer overflow-hidden',
        rarityColors[rarity],
        rarityShadows[rarity],
        'hover:shadow-[8px_8px_0px] hover:translate-x-[-2px] hover:translate-y-[-2px]'
      )}
      style={{ gridArea }}
    >
      {/* Rarity Badge */}
      <div className="absolute top-4 right-4 z-10">
        <div
          className={cn(
            'px-3 py-1 border-2 bg-background font-mono text-xs',
            rarityColors[rarity]
          )}
        >
          {rarity}
        </div>
      </div>

      {/* Image/Visual */}
      {image ? (
        <div className="aspect-video bg-background border-b-2 border-current relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent" />
          {/* Placeholder for actual image */}
          <div className="absolute inset-0 flex items-center justify-center font-display text-6xl text-foreground/10">
            {title.charAt(0)}
          </div>
        </div>
      ) : (
        <div className="aspect-video bg-background border-b-2 border-current flex items-center justify-center">
          <span className="font-display text-6xl md:text-8xl text-foreground/10">
            {title.charAt(0)}
          </span>
        </div>
      )}

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Title */}
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl md:text-3xl uppercase leading-tight">
            {title}
          </h3>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-current hover:text-background transition-colors"
              aria-label={`View ${title} project`}
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>

        {/* Description */}
        <p className="font-mono text-sm text-foreground/70 leading-relaxed">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 border-2 border-current font-mono text-xs uppercase bg-background"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Hover Indicator */}
        <div className="pt-4 border-t-2 border-current">
          <div className="flex items-center gap-2 font-mono text-xs opacity-50 group-hover:opacity-100 transition-opacity">
            <span>&gt;</span>
            <span>CLICK TO EXPLORE</span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
