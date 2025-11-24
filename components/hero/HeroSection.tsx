'use client'

import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import EnhancedStatsBlock from './EnhancedStatsBlock'
import Button from '@/components/ui/Button'

/**
 * Hero section with animated name reveal and stats
 */
export default function HeroSection() {
  const name = 'V ADITYA'
  const letters = name.split('')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  }

  const letterVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 200,
      },
    },
  }

  const taglineVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay: 0.6, duration: 0.6 },
    },
  }

  return (
    <section className="min-h-[calc(100vh-10rem)] flex items-center">
      <div className="container-custom w-full">
        <div className="space-y-12">
          {/* Name & Title */}
          <div className="space-y-8">
            {/* Animated Name */}
            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="heading-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-foreground"
            >
              {letters.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  variants={letterVariants}
                  className="inline-block"
                  style={{ display: letter === ' ' ? 'inline' : 'inline-block' }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
              ))}
            </motion.h1>

            {/* Tagline */}
            <motion.div
              variants={taglineVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-0.5 bg-accent" />
                <p className="font-mono text-accent text-sm md:text-base uppercase tracking-wider">
                  Backend Developer
                </p>
              </div>

              <p className="font-mono text-foreground/80 text-sm md:text-base max-w-md leading-relaxed">
                Architecting scalable systems and engineering robust solutions.
                Specializing in server-side technologies and database optimization.
              </p>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <Button
                href="/projects"
                variant="primary"
                size="lg"
                className="group"
                ariaLabel="View mission archive"
              >
                VIEW MISSIONS
                <ChevronRight
                  className="ml-2 transition-transform group-hover:translate-x-1"
                  size={20}
                />
              </Button>
            </motion.div>
          </div>

          {/* Enhanced Stats Block - Full Width Below */}
          <EnhancedStatsBlock />
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1,
            duration: 0.6,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="font-mono text-xs text-accent-muted">SCROLL</span>
            <div className="w-px h-12 bg-accent-muted" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
