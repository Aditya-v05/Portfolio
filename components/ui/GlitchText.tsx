'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlitchTextProps {
  children: string
  className?: string
  triggerOnHover?: boolean
  glitchChance?: number // 0-100, chance of glitch per second
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span'
}

/**
 * Text component with RGB chromatic aberration and character corruption effects
 * Inspired by cyberpunk aesthetics and data corruption
 */
export default function GlitchText({
  children,
  className,
  triggerOnHover = false,
  glitchChance = 5,
  as: Component = 'span',
}: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false)
  const [corruptedText, setCorruptedText] = useState(children)

  const glitchSymbols = ['█', '▓', '▒', '░', '▄', '▀', '■', '□', '▪', '▫', '◆', '◇', '○', '●']

  // Corrupt random characters
  const corruptText = (text: string) => {
    const chars = text.split('')
    const corruptCount = Math.floor(Math.random() * 3) + 1

    for (let i = 0; i < corruptCount; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length)
      if (chars[randomIndex] !== ' ') {
        chars[randomIndex] = glitchSymbols[Math.floor(Math.random() * glitchSymbols.length)]
      }
    }

    return chars.join('')
  }

  // Trigger random glitches
  useEffect(() => {
    if (triggerOnHover) return

    const interval = setInterval(() => {
      if (Math.random() * 100 < glitchChance) {
        setIsGlitching(true)
        setCorruptedText(corruptText(children))

        setTimeout(() => {
          setIsGlitching(false)
          setCorruptedText(children)
        }, 100 + Math.random() * 200)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [children, glitchChance, triggerOnHover])

  const handleMouseEnter = () => {
    if (triggerOnHover) {
      setIsGlitching(true)
      setCorruptedText(corruptText(children))
    }
  }

  const handleMouseLeave = () => {
    if (triggerOnHover) {
      setTimeout(() => {
        setIsGlitching(false)
        setCorruptedText(children)
      }, 150)
    }
  }

  return (
    <Component
      className={cn('relative inline-block', className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Main text */}
      <span className="relative z-10">
        {isGlitching ? corruptedText : children}
      </span>

      {/* RGB chromatic aberration layers */}
      {isGlitching && (
        <>
          {/* Red channel */}
          <motion.span
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{
              x: [0, -2, 3, -2, 0],
              y: [0, 1, -1, 2, 0],
              opacity: [0, 0.8, 0.6, 0.9, 0],
            }}
            transition={{
              duration: 0.2,
              repeat: isGlitching ? Infinity : 0,
              repeatDelay: 0.1,
            }}
            className="absolute top-0 left-0 text-red-500 mix-blend-screen pointer-events-none"
            style={{ textShadow: '2px 0 2px rgba(255, 0, 0, 0.8)' }}
          >
            {corruptedText}
          </motion.span>

          {/* Green channel */}
          <motion.span
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{
              x: [0, 2, -3, 1, 0],
              y: [0, -1, 2, -1, 0],
              opacity: [0, 0.7, 0.5, 0.8, 0],
            }}
            transition={{
              duration: 0.2,
              repeat: isGlitching ? Infinity : 0,
              repeatDelay: 0.15,
            }}
            className="absolute top-0 left-0 text-green-500 mix-blend-screen pointer-events-none"
            style={{ textShadow: '-2px 0 2px rgba(0, 255, 0, 0.8)' }}
          >
            {corruptedText}
          </motion.span>

          {/* Blue channel */}
          <motion.span
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{
              x: [0, -3, 2, -1, 0],
              y: [0, 2, -2, 1, 0],
              opacity: [0, 0.6, 0.8, 0.7, 0],
            }}
            transition={{
              duration: 0.2,
              repeat: isGlitching ? Infinity : 0,
              repeatDelay: 0.2,
            }}
            className="absolute top-0 left-0 text-blue-500 mix-blend-screen pointer-events-none"
            style={{ textShadow: '0 2px 2px rgba(0, 0, 255, 0.8)' }}
          >
            {corruptedText}
          </motion.span>
        </>
      )}
    </Component>
  )
}
