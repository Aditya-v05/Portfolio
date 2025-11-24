'use client'

import { useRef, useState } from 'react'
import { motion, useSpring, useMotionValue } from 'framer-motion'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface MagneticButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  ariaLabel?: string
  magneticStrength?: number // 0-1, default 0.5
  magneticRadius?: number // pixels, default 100
}

/**
 * Magnetic button that pulls toward cursor and has haptic-style feedback
 * Creates premium interactive feel
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className,
  ariaLabel,
  magneticStrength = 0.5,
  magneticRadius = 100,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  // Motion values for position
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Spring config for smooth magnetic movement
  const springConfig = { damping: 15, stiffness: 150 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  const baseStyles = 'font-mono uppercase tracking-wide transition-all duration-200 inline-flex items-center justify-center border-2 relative'

  const variantStyles = {
    primary: 'bg-accent text-background border-foreground hover:bg-foreground hover:text-background shadow-hard-sm',
    secondary: 'bg-background text-accent border-accent hover:bg-accent hover:text-background shadow-hard-sm',
    ghost: 'bg-transparent text-foreground border-foreground hover:bg-foreground hover:text-background',
  }

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current) return

    const rect = buttonRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const distanceX = e.clientX - centerX
    const distanceY = e.clientY - centerY
    const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2)

    // Apply magnetic effect within radius
    if (distance < magneticRadius) {
      const force = (magneticRadius - distance) / magneticRadius
      x.set(distanceX * magneticStrength * force)
      y.set(distanceY * magneticStrength * force)
    } else {
      x.set(0)
      y.set(0)
    }
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    x.set(0)
    y.set(0)
  }

  const handleClick = () => {
    // Haptic pulse effect
    if (window.navigator && 'vibrate' in window.navigator) {
      window.navigator.vibrate(10)
    }
    onClick?.()
  }

  const buttonContent = (
    <motion.div
      ref={buttonRef}
      style={{
        x: springX,
        y: springY,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {/* Inner content wrapper for shadow animation */}
      <motion.span
        animate={{
          x: isHovered ? 2 : 0,
          y: isHovered ? 2 : 0,
        }}
        transition={{ duration: 0.2 }}
        className="relative z-10"
      >
        {children}
      </motion.span>

      {/* Animated shadow */}
      <motion.div
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 -z-10 blur-sm opacity-0"
        style={{
          background: variant === 'primary' ? 'var(--tw-accent, #39ff14)' : 'currentColor',
        }}
      />
    </motion.div>
  )

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className="inline-block">
        {buttonContent}
      </Link>
    )
  }

  return buttonContent
}

/**
 * Magnetic social icon variant
 */
export function MagneticIcon({
  children,
  href,
  label,
  magneticStrength = 0.3,
}: {
  children: React.ReactNode
  href: string
  label: string
  magneticStrength?: number
}) {
  const iconRef = useRef<HTMLAnchorElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springConfig = { damping: 15, stiffness: 200 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!iconRef.current) return

    const rect = iconRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const distanceX = e.clientX - centerX
    const distanceY = e.clientY - centerY
    const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2)

    const magneticRadius = 60

    if (distance < magneticRadius) {
      const force = (magneticRadius - distance) / magneticRadius
      x.set(distanceX * magneticStrength * force)
      y.set(distanceY * magneticStrength * force)
    }
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      ref={iconRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{
        x: springX,
        y: springY,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      className="text-foreground hover:text-accent transition-colors p-2 inline-block"
    >
      {children}
    </motion.a>
  )
}
