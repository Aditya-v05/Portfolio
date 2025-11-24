'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * Custom crosshair cursor that follows mouse movement
 * Transforms on hover over interactive elements
 */
export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 25, stiffness: 400 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    // Check if device is mobile/touch
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(hover: none) and (pointer: coarse)').matches)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16)
      cursorY.set(e.clientY - 16)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-hover')
      ) {
        setIsHovering(true)
      }
    }

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-hover')
      ) {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mouseover', handleMouseOver)
    window.addEventListener('mouseout', handleMouseOut)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', handleMouseOver)
      window.removeEventListener('mouseout', handleMouseOut)
      window.removeEventListener('resize', checkMobile)
    }
  }, [cursorX, cursorY])

  if (isMobile) return null

  return (
    <motion.div
      className="cursor-crosshair fixed pointer-events-none z-[9999] mix-blend-difference"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
      }}
    >
      <motion.svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{
          rotate: isHovering ? 45 : 0,
          scale: isHovering ? 1.2 : 1,
        }}
        transition={{ duration: 0.2 }}
      >
        {isHovering ? (
          // Square on hover
          <rect
            x="6"
            y="6"
            width="20"
            height="20"
            stroke="#39ff14"
            strokeWidth="2"
            fill="none"
          />
        ) : (
          // Crosshair default
          <>
            <line
              x1="16"
              y1="4"
              x2="16"
              y2="12"
              stroke="#39ff14"
              strokeWidth="2"
              strokeLinecap="square"
            />
            <line
              x1="16"
              y1="20"
              x2="16"
              y2="28"
              stroke="#39ff14"
              strokeWidth="2"
              strokeLinecap="square"
            />
            <line
              x1="4"
              y1="16"
              x2="12"
              y2="16"
              stroke="#39ff14"
              strokeWidth="2"
              strokeLinecap="square"
            />
            <line
              x1="20"
              y1="16"
              x2="28"
              y2="16"
              stroke="#39ff14"
              strokeWidth="2"
              strokeLinecap="square"
            />
            <circle
              cx="16"
              cy="16"
              r="2"
              fill="#39ff14"
            />
          </>
        )}
      </motion.svg>
    </motion.div>
  )
}
