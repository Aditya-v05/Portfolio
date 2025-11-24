'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { formatTime } from '@/lib/utils'

/**
 * Top HUD bar with logo/name and live stats
 */
export default function TopBar() {
  const [time, setTime] = useState('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setTime(formatTime(new Date()))

    const interval = setInterval(() => {
      setTime(formatTime(new Date()))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  if (!mounted) return null

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm bg-background/80 border-b-2 border-border"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Left: Name/Logo */}
          <Link
            href="/"
            className="font-mono text-sm md:text-base text-foreground hover:text-accent transition-colors"
            aria-label="Home"
          >
            <span className="text-accent-muted">&gt; </span>
            <span className="font-bold">V_ADITYA</span>
          </Link>

          {/* Right: Live Stats */}
          <div className="flex items-center gap-4 md:gap-8 text-xs md:text-sm font-mono">
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-accent-muted">COORDINATES:</span>
              <span className="text-foreground">INDIA</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent-muted">TIME:</span>
              <span className="text-accent tabular-nums">{time}</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
