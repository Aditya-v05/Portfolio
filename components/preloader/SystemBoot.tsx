'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getFromLocalStorage, setToLocalStorage } from '@/lib/utils'

/**
 * System boot preloader with terminal-style loading text
 * Shows on first visit only (uses localStorage)
 */
export default function SystemBoot() {
  const [isVisible, setIsVisible] = useState(false)
  const [bootSequence, setBootSequence] = useState(0)

  const bootMessages = [
    'INITIALIZING RENDERER...',
    'LOADING ASSETS...',
    'ESTABLISHING CONNECTION...',
    'PLAYER DETECTED...',
    'WELCOME, V ADITYA',
  ]

  useEffect(() => {
    // Check if user has visited before
    const hasVisited = getFromLocalStorage('has_visited_terminal')

    if (!hasVisited) {
      setIsVisible(true)

      // Sequence through boot messages
      const intervals: NodeJS.Timeout[] = []
      bootMessages.forEach((_, index) => {
        const timeout = setTimeout(() => {
          setBootSequence(index)
        }, index * 500)
        intervals.push(timeout)
      })

      // Hide preloader after sequence
      const hideTimeout = setTimeout(() => {
        setIsVisible(false)
        setToLocalStorage('has_visited_terminal', 'true')
      }, bootMessages.length * 500 + 800)

      return () => {
        intervals.forEach(clearTimeout)
        clearTimeout(hideTimeout)
      }
    }
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.1,
            transition: { duration: 0.5, ease: 'easeInOut' }
          }}
          className="fixed inset-0 z-[9999] bg-background flex items-center justify-center"
        >
          <div className="container-custom">
            <div className="space-y-2">
              {bootMessages.map((message, index) => (
                <motion.div
                  key={message}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{
                    opacity: index <= bootSequence ? 1 : 0,
                    x: index <= bootSequence ? 0 : -20,
                  }}
                  transition={{ duration: 0.3 }}
                  className="font-mono text-accent text-sm md:text-base"
                >
                  {index <= bootSequence && (
                    <>
                      <span className="text-accent-muted">&gt; </span>
                      {message}
                      {index === bootSequence && (
                        <span className="animate-terminal-blink">█</span>
                      )}
                    </>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scan line effect */}
          <div className="scan-line" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
