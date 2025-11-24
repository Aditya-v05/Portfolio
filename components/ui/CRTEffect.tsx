'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface CRTEffectProps {
  enabled?: boolean
  intensity?: 'low' | 'medium' | 'high'
}

/**
 * CRT monitor effect overlay with scan lines, vignette, and screen curvature
 * Creates authentic retro terminal aesthetic
 */
export default function CRTEffect({ enabled = true, intensity = 'medium' }: CRTEffectProps) {
  const [flicker, setFlicker] = useState(false)

  // Random flicker effect
  useEffect(() => {
    if (!enabled) return

    const flickerInterval = setInterval(() => {
      if (Math.random() > 0.95) {
        setFlicker(true)
        setTimeout(() => setFlicker(false), 50 + Math.random() * 100)
      }
    }, 2000)

    return () => clearInterval(flickerInterval)
  }, [enabled])

  if (!enabled) return null

  const intensitySettings = {
    low: {
      scanLineOpacity: 0.03,
      vignetteOpacity: 0.2,
      noiseOpacity: 0.02,
      curvature: '0px',
    },
    medium: {
      scanLineOpacity: 0.05,
      vignetteOpacity: 0.3,
      noiseOpacity: 0.03,
      curvature: '2px',
    },
    high: {
      scanLineOpacity: 0.08,
      vignetteOpacity: 0.4,
      noiseOpacity: 0.05,
      curvature: '4px',
    },
  }

  const settings = intensitySettings[intensity]

  return (
    <div className="pointer-events-none fixed inset-0 z-[9998]">
      {/* Scan Lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            rgba(0, 0, 0, 0.15) 0px,
            rgba(0, 0, 0, 0.15) 1px,
            transparent 1px,
            transparent 2px
          )`,
          opacity: settings.scanLineOpacity,
        }}
      />

      {/* Moving Scan Line */}
      <motion.div
        animate={{
          y: ['0vh', '100vh'],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute left-0 right-0 h-1"
        style={{
          background: `linear-gradient(
            to bottom,
            transparent 0%,
            rgba(57, 255, 20, 0.3) 50%,
            transparent 100%
          )`,
          opacity: 0.4,
          filter: 'blur(1px)',
        }}
      />

      {/* Vignette Effect */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(
            circle at center,
            transparent 0%,
            transparent 60%,
            rgba(0, 0, 0, 0.3) 80%,
            rgba(0, 0, 0, 0.6) 100%
          )`,
          opacity: settings.vignetteOpacity,
        }}
      />

      {/* Screen Curvature */}
      <div
        className="absolute inset-0"
        style={{
          boxShadow: `inset 0 0 ${settings.curvature} rgba(0, 0, 0, 0.5)`,
          borderRadius: settings.curvature,
        }}
      />

      {/* RGB Noise */}
      <div
        className="absolute inset-0 mix-blend-overlay"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              90deg,
              rgba(255, 0, 0, 0.03),
              rgba(0, 255, 0, 0.03),
              rgba(0, 0, 255, 0.03)
            )
          `,
          backgroundSize: '3px 3px',
          opacity: settings.noiseOpacity,
        }}
      />

      {/* Flicker Effect */}
      {flicker && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.3, 0] }}
          transition={{ duration: 0.1 }}
          className="absolute inset-0 bg-white"
        />
      )}

      {/* Screen Glare */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.05) 0%,
            transparent 40%,
            transparent 60%,
            rgba(255, 255, 255, 0.02) 100%
          )`,
        }}
      />
    </div>
  )
}
