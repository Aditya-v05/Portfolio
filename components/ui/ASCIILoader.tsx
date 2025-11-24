'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ASCIILoaderProps {
  type?: 'spinner' | 'progress' | 'matrix'
  progress?: number // 0-100 for progress type
  text?: string
  size?: 'sm' | 'md' | 'lg'
}

/**
 * ASCII art loading states with retro terminal aesthetic
 */
export default function ASCIILoader({
  type = 'spinner',
  progress = 0,
  text,
  size = 'md',
}: ASCIILoaderProps) {
  const [frame, setFrame] = useState(0)
  const [matrixChars, setMatrixChars] = useState<string[]>([])

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  }

  // Spinner frames
  const spinnerFrames = ['◢', '◣', '◤', '◥']
  const spinnerFrames2 = ['⣾', '⣽', '⣻', '⢿', '⡿', '⣟', '⣯', '⣷']
  const spinnerFrames3 = ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█', '▇', '▆', '▅', '▄', '▃', '▂']

  // Animation loop
  useEffect(() => {
    if (type === 'progress') return

    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % spinnerFrames2.length)
    }, 100)

    return () => clearInterval(interval)
  }, [type])

  // Matrix rain effect
  useEffect(() => {
    if (type !== 'matrix') return

    const matrixSymbols = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const columns = 30
    const chars: string[] = []

    for (let i = 0; i < columns; i++) {
      chars.push(matrixSymbols[Math.floor(Math.random() * matrixSymbols.length)])
    }

    setMatrixChars(chars)

    const interval = setInterval(() => {
      const newChars = chars.map(() =>
        matrixSymbols[Math.floor(Math.random() * matrixSymbols.length)]
      )
      setMatrixChars(newChars)
    }, 150)

    return () => clearInterval(interval)
  }, [type])

  // Render spinner
  if (type === 'spinner') {
    return (
      <div className={`font-mono ${sizeClasses[size]} text-accent flex flex-col items-center gap-2`}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="text-2xl"
        >
          {spinnerFrames2[frame]}
        </motion.div>
        {text && <div className="text-foreground/60">{text}</div>}
      </div>
    )
  }

  // Render progress bar
  if (type === 'progress') {
    const barLength = size === 'sm' ? 20 : size === 'md' ? 30 : 40
    const filled = Math.round((progress / 100) * barLength)
    const empty = barLength - filled

    return (
      <div className={`font-mono ${sizeClasses[size]} text-accent space-y-1`}>
        <div className="flex items-center gap-2">
          <span className="text-foreground/60">[</span>
          <span className="text-accent">{'█'.repeat(filled)}</span>
          <span className="text-foreground/30">{'░'.repeat(empty)}</span>
          <span className="text-foreground/60">]</span>
          <span className="text-foreground/60 tabular-nums min-w-[3ch] text-right">
            {Math.round(progress)}%
          </span>
        </div>
        {text && <div className="text-foreground/60 text-xs">{text}</div>}
      </div>
    )
  }

  // Render matrix rain
  if (type === 'matrix') {
    return (
      <div className={`font-mono ${sizeClasses[size]} text-accent overflow-hidden`}>
        <div className="flex gap-1">
          {matrixChars.map((char, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: [0, 1, 0], y: 20 }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.05,
                ease: 'linear',
              }}
              className="text-accent"
            >
              {char}
            </motion.div>
          ))}
        </div>
        {text && (
          <div className="text-foreground/60 text-center mt-4 text-xs">{text}</div>
        )}
      </div>
    )
  }

  return null
}

/**
 * Simple loading dots animation
 */
export function LoadingDots({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  }

  return (
    <div className={`font-mono ${sizeClasses[size]} text-accent flex items-center gap-1`}>
      <span>LOADING</span>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0.3 }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        >
          .
        </motion.span>
      ))}
    </div>
  )
}
