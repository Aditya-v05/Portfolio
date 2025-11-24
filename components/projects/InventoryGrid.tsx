'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Github } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface InventoryItem {
  title: string
  description: string
  tags: string[]
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY'
  stats: {
    tech: string[]
    duration: string
    performance: string
  }
  link?: string
  github?: string
}

interface InventoryGridProps {
  items: InventoryItem[]
  maxSlots?: number
}

/**
 * Game inventory-style project grid with item rarity and detailed tooltips
 * Inspired by Apex Legends, Borderlands, and other looter-shooter games
 */
export default function InventoryGrid({ items, maxSlots = 9 }: InventoryGridProps) {
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null)
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null)

  // Rarity color schemes (matching game loot systems)
  const rarityConfig = {
    COMMON: {
      color: '#9d9d9d',
      bg: 'bg-[#9d9d9d]/10',
      border: 'border-[#9d9d9d]',
      text: 'text-[#9d9d9d]',
      shadow: 'shadow-[4px_4px_0px_#9d9d9d]',
      glow: 'drop-shadow-[0_0_8px_rgba(157,157,157,0.5)]',
    },
    RARE: {
      color: '#5186ed',
      bg: 'bg-[#5186ed]/10',
      border: 'border-[#5186ed]',
      text: 'text-[#5186ed]',
      shadow: 'shadow-[4px_4px_0px_#5186ed]',
      glow: 'drop-shadow-[0_0_8px_rgba(81,134,237,0.5)]',
    },
    EPIC: {
      color: '#b404fc',
      bg: 'bg-[#b404fc]/10',
      border: 'border-[#b404fc]',
      text: 'text-[#b404fc]',
      shadow: 'shadow-[4px_4px_0px_#b404fc]',
      glow: 'drop-shadow-[0_0_8px_rgba(180,4,252,0.5)]',
    },
    LEGENDARY: {
      color: '#ffaa00',
      bg: 'bg-[#ffaa00]/10',
      border: 'border-[#ffaa00]',
      text: 'text-[#ffaa00]',
      shadow: 'shadow-[4px_4px_0px_#ffaa00]',
      glow: 'drop-shadow-[0_0_12px_rgba(255,170,0,0.6)]',
    },
  }

  // Fill empty slots
  const slots = Array.from({ length: maxSlots }, (_, i) => items[i] || null)

  return (
    <div className="container-custom py-16">
      {/* Inventory Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {slots.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            onMouseEnter={() => setHoveredSlot(index)}
            onMouseLeave={() => setHoveredSlot(null)}
            onClick={() => item && setSelectedItem(item)}
            className={cn(
              'aspect-square border-2 relative cursor-pointer transition-all',
              item
                ? cn(
                    rarityConfig[item.rarity].border,
                    rarityConfig[item.rarity].bg,
                    'hover:scale-105'
                  )
                : 'border-dashed border-foreground/20 bg-background'
            )}
          >
            {item ? (
              <>
                {/* Rarity glow */}
                <div
                  className={cn(
                    'absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity',
                    rarityConfig[item.rarity].glow
                  )}
                />

                {/* Item content */}
                <div className="absolute inset-0 p-4 flex flex-col items-center justify-center text-center">
                  <div className="font-display text-4xl text-foreground/20 mb-2">
                    {item.title.charAt(0)}
                  </div>
                  <div
                    className={cn(
                      'font-mono text-xs uppercase font-bold',
                      rarityConfig[item.rarity].text
                    )}
                  >
                    {item.title}
                  </div>
                </div>

                {/* Rarity indicator */}
                <div
                  className={cn(
                    'absolute top-1 right-1 w-2 h-2',
                    rarityConfig[item.rarity].bg
                  )}
                  style={{ backgroundColor: rarityConfig[item.rarity].color }}
                />

                {/* Hover tooltip */}
                <AnimatePresence>
                  {hoveredSlot === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className={cn(
                        'absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-4 border-2 bg-background z-20',
                        rarityConfig[item.rarity].border,
                        rarityConfig[item.rarity].shadow
                      )}
                    >
                      <div className="space-y-2">
                        <div className={cn('font-mono text-sm font-bold', rarityConfig[item.rarity].text)}>
                          {item.title}
                        </div>
                        <div className="font-mono text-xs text-foreground/70">
                          {item.description}
                        </div>
                        <div className="pt-2 border-t border-foreground/20 space-y-1 font-mono text-xs">
                          <div className="flex justify-between">
                            <span className="text-foreground/60">DMG:</span>
                            <span className="text-accent">{item.stats.tech.join(', ')}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-foreground/60">RNG:</span>
                            <span className="text-accent">{item.stats.duration}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-foreground/60">DPS:</span>
                            <span className="text-accent">{item.stats.performance}</span>
                          </div>
                        </div>
                      </div>
                      {/* Tooltip arrow */}
                      <div
                        className={cn('absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-4 border-transparent', rarityConfig[item.rarity].border)}
                        style={{
                          borderTopColor: rarityConfig[item.rarity].color,
                          borderBottomWidth: 0,
                        }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : (
              // Empty slot
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-dashed border-foreground/10" />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-background/90 backdrop-blur-sm z-[100]"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={cn(
                'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-background border-2 z-[101] p-6 md:p-8',
                rarityConfig[selectedItem.rarity].border,
                rarityConfig[selectedItem.rarity].shadow
              )}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 text-foreground hover:text-accent transition-colors"
                aria-label="Close"
              >
                <X size={24} />
              </button>

              {/* Content */}
              <div className="space-y-6">
                {/* Header */}
                <div className="space-y-2">
                  <div className={cn('inline-block px-3 py-1 border-2 font-mono text-xs', rarityConfig[selectedItem.rarity].border, rarityConfig[selectedItem.rarity].text)}>
                    {selectedItem.rarity}
                  </div>
                  <h2 className="font-display text-4xl md:text-5xl uppercase">
                    {selectedItem.title}
                  </h2>
                  <p className="font-mono text-sm text-foreground/70">
                    {selectedItem.description}
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 p-6 border-2 border-foreground/20 bg-background">
                  <div className="space-y-2">
                    <div className="font-mono text-xs text-foreground/60 uppercase">
                      Tech Stack (DMG)
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.stats.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 border border-accent font-mono text-xs text-accent"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="font-mono text-xs text-foreground/60 uppercase">
                      Duration (RNG)
                    </div>
                    <div className="font-mono text-sm text-accent">
                      {selectedItem.stats.duration}
                    </div>
                  </div>
                  <div className="space-y-2 col-span-2">
                    <div className="font-mono text-xs text-foreground/60 uppercase">
                      Performance (DPS)
                    </div>
                    <div className="font-mono text-sm text-accent">
                      {selectedItem.stats.performance}
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {selectedItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 border-2 border-foreground font-mono text-xs uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-4 pt-4">
                  {selectedItem.link && (
                    <a
                      href={selectedItem.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        'flex items-center gap-2 px-6 py-3 border-2 font-mono text-sm uppercase transition-all',
                        rarityConfig[selectedItem.rarity].border,
                        rarityConfig[selectedItem.rarity].text,
                        'hover:bg-current hover:text-background',
                        rarityConfig[selectedItem.rarity].shadow
                      )}
                    >
                      <ExternalLink size={16} />
                      EQUIP (VIEW LIVE)
                    </a>
                  )}
                  {selectedItem.github && (
                    <a
                      href={selectedItem.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 border-2 border-foreground font-mono text-sm uppercase hover:bg-foreground hover:text-background transition-all shadow-hard-sm"
                    >
                      <Github size={16} />
                      SOURCE
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="mt-12 p-6 border-2 border-foreground/20">
        <div className="font-mono text-xs uppercase mb-4 text-foreground/60">
          RARITY LEGEND:
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {(Object.keys(rarityConfig) as Array<keyof typeof rarityConfig>).map((rarity) => (
            <div key={rarity} className="flex items-center gap-2">
              <div
                className="w-4 h-4 border-2"
                style={{
                  borderColor: rarityConfig[rarity].color,
                  backgroundColor: rarityConfig[rarity].color,
                  opacity: 0.5,
                }}
              />
              <span className={cn('font-mono text-xs uppercase', rarityConfig[rarity].text)}>
                {rarity}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
