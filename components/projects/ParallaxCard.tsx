'use client'

import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ParallaxCardProps {
  title: string
  description: string
  tags: string[]
  rarity?: 'COMMON' | 'RARE' | 'LEGENDARY'
  image?: string
  link?: string
  gridArea?: string
}

/**
 * 3D parallax card with depth layers and cursor tracking
 * Inspired by Apple's App Store cards
 */
export default function ParallaxCard({
  title,
  description,
  tags,
  rarity = 'COMMON',
  image,
  link,
  gridArea,
}: ParallaxCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  // Motion values for mouse position
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Spring configuration for smooth movement
  const springConfig = { damping: 20, stiffness: 200 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), springConfig)

  // Parallax layers - different depths
  const layer1X = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig)
  const layer1Y = useSpring(useTransform(mouseY, [-0.5, 0.5], [-10, 10]), springConfig)
  const layer2X = useSpring(useTransform(mouseX, [-0.5, 0.5], [-20, 20]), springConfig)
  const layer2Y = useSpring(useTransform(mouseY, [-0.5, 0.5], [-20, 20]), springConfig)

  // Gradient overlay that follows cursor
  const gradientX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), springConfig)
  const gradientY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), springConfig)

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

  const rarityGradients = {
    COMMON: 'from-white/5 to-transparent',
    RARE: 'from-blue-400/10 to-transparent',
    LEGENDARY: 'from-accent/10 to-transparent',
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Normalize to -0.5 to 0.5
    const normalizedX = (x / width - 0.5)
    const normalizedY = (y / height - 0.5)

    mouseX.set(normalizedX)
    mouseY.set(normalizedY)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        gridArea,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      className="group relative cursor-pointer"
    >
      <motion.div
        style={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
        }}
        className={cn(
          'relative bg-background border-2 transition-all duration-200 overflow-hidden',
          rarityColors[rarity],
          rarityShadows[rarity],
          'hover:shadow-[8px_8px_0px]'
        )}
      >
        {/* Cursor-following gradient overlay */}
        <motion.div
          style={{
            background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(57, 255, 20, 0.15), transparent 50%)`,
          }}
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
        />

        {/* Rarity Badge - Layer 1 (closest) */}
        <motion.div
          style={{
            x: layer1X,
            y: layer1Y,
            transformStyle: 'preserve-3d',
            transform: 'translateZ(30px)',
          }}
          className="absolute top-4 right-4 z-20"
        >
          <div
            className={cn(
              'px-3 py-1 border-2 bg-background font-mono text-xs',
              rarityColors[rarity]
            )}
          >
            {rarity}
          </div>
        </motion.div>

        {/* Image/Visual - Layer 2 (middle) */}
        <motion.div
          style={{
            x: layer2X,
            y: layer2Y,
            transformStyle: 'preserve-3d',
            transform: 'translateZ(20px)',
          }}
        >
          {image ? (
            <div className="aspect-video bg-background border-b-2 border-current relative overflow-hidden">
              <div
                className={cn(
                  'absolute inset-0 bg-gradient-to-br opacity-30',
                  rarityGradients[rarity]
                )}
              />
              {/* Placeholder for actual image */}
              <div className="absolute inset-0 flex items-center justify-center font-display text-6xl text-foreground/10">
                {title.charAt(0)}
              </div>
            </div>
          ) : (
            <div className="aspect-video bg-background border-b-2 border-current flex items-center justify-center relative overflow-hidden">
              <div
                className={cn(
                  'absolute inset-0 bg-gradient-to-br opacity-20',
                  rarityGradients[rarity]
                )}
              />
              <span className="font-display text-6xl md:text-8xl text-foreground/10 relative z-10">
                {title.charAt(0)}
              </span>
            </div>
          )}
        </motion.div>

        {/* Content - Layer 3 (base) */}
        <div className="p-6 space-y-4">
          {/* Title */}
          <motion.div
            style={{
              x: layer1X,
              y: layer1Y,
              transformStyle: 'preserve-3d',
              transform: 'translateZ(15px)',
            }}
            className="flex items-start justify-between gap-4"
          >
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
          </motion.div>

          {/* Description */}
          <p className="font-mono text-sm text-foreground/70 leading-relaxed">
            {description}
          </p>

          {/* Tags - Layer 1 */}
          <motion.div
            style={{
              x: layer1X,
              y: layer1Y,
              transformStyle: 'preserve-3d',
              transform: 'translateZ(10px)',
            }}
            className="flex flex-wrap gap-2"
          >
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 border-2 border-current font-mono text-xs uppercase bg-background"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* Hover Indicator */}
          <div className="pt-4 border-t-2 border-current">
            <div className="flex items-center gap-2 font-mono text-xs opacity-50 group-hover:opacity-100 transition-opacity">
              <span>&gt;</span>
              <span>CLICK TO EXPLORE</span>
            </div>
          </div>
        </div>

        {/* Light reflection effect */}
        <motion.div
          style={{
            background: `linear-gradient(
              ${rotateY && rotateX ? `${(rotateY.get() + rotateX.get()) * 10}deg` : '135deg'},
              transparent 0%,
              rgba(255, 255, 255, 0.05) 50%,
              transparent 100%
            )`,
          }}
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
        />
      </motion.div>
    </motion.article>
  )
}
