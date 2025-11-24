'use client'

import { useState, useEffect } from 'react'

/**
 * Custom hook to measure real-time FPS (Frames Per Second)
 * Uses requestAnimationFrame for accurate measurements
 */
export function useFPS() {
  const [fps, setFPS] = useState(60)

  useEffect(() => {
    let frameCount = 0
    let lastTime = performance.now()
    let animationId: number

    function measureFPS() {
      frameCount++
      const currentTime = performance.now()

      // Update FPS every second
      if (currentTime >= lastTime + 1000) {
        const calculatedFPS = Math.round((frameCount * 1000) / (currentTime - lastTime))
        setFPS(calculatedFPS)
        frameCount = 0
        lastTime = currentTime
      }

      animationId = requestAnimationFrame(measureFPS)
    }

    animationId = requestAnimationFrame(measureFPS)

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [])

  return fps
}
