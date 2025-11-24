'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react'

/**
 * Bottom HUD bar with social links and menu trigger
 */
export default function BottomBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const socialLinks = [
    {
      name: 'GITHUB',
      icon: Github,
      href: 'https://github.com',
      label: 'GitHub Profile',
    },
    {
      name: 'LINKEDIN',
      icon: Linkedin,
      href: 'https://linkedin.com',
      label: 'LinkedIn Profile',
    },
    {
      name: 'EMAIL',
      icon: Mail,
      href: 'mailto:contact@example.com',
      label: 'Send Email',
    },
  ]

  const menuItems = [
    { name: 'HOME', href: '/' },
    { name: 'MISSION ARCHIVE', href: '/projects' },
    { name: 'OPERATIVE DOSSIER', href: '/about' },
  ]

  return (
    <>
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 backdrop-blur-sm bg-background/80 border-t-2 border-border"
        role="navigation"
        aria-label="Bottom navigation"
      >
        <div className="container-custom">
          <div className="flex items-center justify-between py-4">
            {/* Left: Social Links (COMMS) */}
            <div className="flex items-center gap-4">
              <span className="text-accent-muted font-mono text-xs hidden sm:block">
                COMMS:
              </span>
              <div className="flex items-center gap-3">
                {socialLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-accent transition-colors p-1"
                      aria-label={link.label}
                      title={link.name}
                    >
                      <Icon size={18} className="md:w-5 md:h-5" />
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Right: Menu Trigger */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center gap-2 font-mono text-sm text-foreground hover:text-accent transition-colors"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              <span className="hidden sm:inline">MENU</span>
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Full-Screen Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-background flex items-center justify-center"
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="text-center space-y-8"
              onClick={(e) => e.stopPropagation()}
            >
              <nav className="space-y-6" aria-label="Main menu">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="block heading-display text-4xl md:text-6xl lg:text-7xl text-foreground hover:text-accent transition-colors"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Close instruction */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="font-mono text-sm text-accent-muted"
              >
                <span className="text-accent">[ESC]</span> TO CLOSE
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
