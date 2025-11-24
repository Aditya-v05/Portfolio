'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { X, Terminal as TerminalIcon } from 'lucide-react'

interface Command {
  input: string
  output: string | JSX.Element
  timestamp: Date
}

/**
 * Interactive terminal - completely rebuilt for perfect centering and UX
 */
export default function CommandTerminal() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<Command[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const outputRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  // Available commands
  const commands: Record<string, { description: string; action: () => void }> = {
    '/help': {
      description: 'List all available commands',
      action: () => {
        addOutput(
          '/help',
          <div className="space-y-2">
            <div className="text-accent font-bold text-lg mb-3">AVAILABLE COMMANDS:</div>
            {Object.entries(commands).map(([cmd, { description }]) => (
              <div key={cmd} className="flex gap-4 text-base">
                <span className="text-accent min-w-[140px] font-bold">{cmd}</span>
                <span className="text-foreground/70">{description}</span>
              </div>
            ))}
          </div>
        )
      },
    },
    '/goto home': {
      description: 'Navigate to home page',
      action: () => {
        addOutput('/goto home', 'Navigating to HOME...')
        setTimeout(() => {
          router.push('/')
          setIsOpen(false)
        }, 500)
      },
    },
    '/goto projects': {
      description: 'Navigate to projects page',
      action: () => {
        addOutput('/goto projects', 'Accessing MISSION ARCHIVE...')
        setTimeout(() => {
          router.push('/projects')
          setIsOpen(false)
        }, 500)
      },
    },
    '/goto about': {
      description: 'Navigate to about page',
      action: () => {
        addOutput('/goto about', 'Loading OPERATIVE DOSSIER...')
        setTimeout(() => {
          router.push('/about')
          setIsOpen(false)
        }, 500)
      },
    },
    '/theme neon': {
      description: 'Switch to neon green theme',
      action: () => {
        document.documentElement.style.setProperty('--tw-accent', '#39ff14')
        addOutput('/theme neon', 'Theme switched to NEON GREEN ✓')
      },
    },
    '/theme cyber': {
      description: 'Switch to cyber yellow theme',
      action: () => {
        document.documentElement.style.setProperty('--tw-accent', '#ffff00')
        addOutput('/theme cyber', 'Theme switched to CYBER YELLOW ✓')
      },
    },
    '/theme hot': {
      description: 'Switch to hot pink theme',
      action: () => {
        document.documentElement.style.setProperty('--tw-accent', '#ff00ff')
        addOutput('/theme hot', 'Theme switched to HOT PINK ✓')
      },
    },
    '/theme orange': {
      description: 'Switch to safety orange theme',
      action: () => {
        document.documentElement.style.setProperty('--tw-accent', '#ff4f00')
        addOutput('/theme orange', 'Theme switched to SAFETY ORANGE ✓')
      },
    },
    '/matrix': {
      description: 'Trigger Matrix rain effect',
      action: () => {
        addOutput('/matrix', 'Wake up, Neo... The Matrix has you.')
      },
    },
    '/konami': {
      description: 'Activate Konami code easter egg',
      action: () => {
        addOutput('/konami', '↑↑↓↓←→←→BA - CHEAT CODE ACTIVATED! ✓')
        document.documentElement.style.setProperty('--tw-accent', '#ff00ff')
      },
    },
    '/clear': {
      description: 'Clear terminal output',
      action: () => {
        setHistory([])
      },
    },
    '/whoami': {
      description: 'Display user information',
      action: () => {
        addOutput(
          '/whoami',
          <div className="space-y-1 text-base">
            <div>USER: <span className="text-accent">V_ADITYA</span></div>
            <div>ROLE: <span className="text-accent">BACKEND_DEVELOPER</span></div>
            <div>STATUS: <span className="text-accent">ONLINE</span></div>
            <div>ACCESS_LEVEL: <span className="text-accent">ADMINISTRATOR</span></div>
          </div>
        )
      },
    },
    '/exit': {
      description: 'Close terminal',
      action: () => {
        addOutput('/exit', 'Closing terminal...')
        setTimeout(() => setIsOpen(false), 300)
      },
    },
  }

  const addOutput = (cmd: string, output: string | JSX.Element) => {
    setHistory((prev) => [...prev, { input: cmd, output, timestamp: new Date() }])
  }

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle with ~ or Ctrl+K
      if (e.key === '`' || (e.ctrlKey && e.key === 'k')) {
        e.preventDefault()
        setIsOpen((prev) => !prev)
      }

      // Close with Escape
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Auto-focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // Auto-scroll to bottom
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [history])

  // Handle input change with autocomplete
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInput(value)

    // Generate suggestions
    if (value.startsWith('/')) {
      const matches = Object.keys(commands).filter((cmd) =>
        cmd.toLowerCase().startsWith(value.toLowerCase())
      )
      setSuggestions(matches.slice(0, 5))
    } else {
      setSuggestions([])
    }
  }

  // Handle command execution
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!input.trim()) return

    const cmd = input.trim().toLowerCase()

    if (commands[cmd]) {
      commands[cmd].action()
    } else {
      addOutput(input, `Command not found: ${input}. Type /help for available commands.`)
    }

    setInput('')
    setSuggestions([])
    setHistoryIndex(-1)
  }

  // Command history navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Arrow up - previous command
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const commandHistory = history.map((h) => h.input)
      if (commandHistory.length > 0) {
        const newIndex = historyIndex + 1
        if (newIndex < commandHistory.length) {
          setHistoryIndex(newIndex)
          setInput(commandHistory[commandHistory.length - 1 - newIndex])
        }
      }
    }

    // Arrow down - next command
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const commandHistory = history.map((h) => h.input)
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setInput(commandHistory[commandHistory.length - 1 - newIndex])
      } else if (historyIndex === 0) {
        setHistoryIndex(-1)
        setInput('')
      }
    }

    // Tab - autocomplete
    if (e.key === 'Tab' && suggestions.length > 0) {
      e.preventDefault()
      setInput(suggestions[0])
      setSuggestions([])
    }
  }

  return (
    <>
      {/* Terminal trigger hint - CENTERED */}
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="fixed bottom-28 left-0 right-0 z-40 flex justify-center"
        >
          <div className="font-mono text-xs text-accent-muted text-center bg-background/80 backdrop-blur-sm px-4 py-2 border border-accent/30">
            Press <kbd className="px-2 py-1 border border-accent text-accent mx-1">~</kbd> or
            <kbd className="px-2 py-1 border border-accent text-accent mx-1">Ctrl+K</kbd> to open terminal
          </div>
        </motion.div>
      )}

      {/* Terminal overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-[9999]"
            />

            {/* Terminal window - PERFECTLY CENTERED */}
            <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                className="w-full max-w-5xl h-[85vh] bg-background border-4 border-accent shadow-[0_0_50px_rgba(57,255,20,0.3)] flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b-4 border-accent bg-black">
                  <div className="flex items-center gap-3">
                    <TerminalIcon size={24} className="text-accent" />
                    <span className="font-mono text-lg text-accent uppercase font-bold tracking-wider">
                      SYSTEM TERMINAL v2.0.0
                    </span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-foreground hover:text-accent transition-colors p-2 hover:bg-accent/10"
                    aria-label="Close terminal"
                  >
                    <X size={28} />
                  </button>
                </div>

                {/* Output Area */}
                <div
                  ref={outputRef}
                  className="flex-1 overflow-y-auto p-8 space-y-6 font-mono text-base bg-black"
                >
                  {history.length === 0 && (
                    <div className="text-foreground/80 space-y-4">
                      <div className="text-accent text-xl font-bold border-b-2 border-accent pb-2">
                        ═══════════════════════════════════════════════════════════
                      </div>
                      <div className="text-accent text-2xl font-bold text-center py-4">
                        WELCOME TO THE OPERATOR&apos;S TERMINAL v2.0.0
                      </div>
                      <div className="text-accent text-xl font-bold border-t-2 border-accent pt-2">
                        ═══════════════════════════════════════════════════════════
                      </div>
                      <div className="mt-6 text-lg">
                        Type <span className="text-accent font-bold bg-accent/10 px-3 py-1 border border-accent">/help</span> to see all available commands
                      </div>
                      <div className="text-sm text-foreground/50 mt-6 space-y-1">
                        <div>• Press <kbd className="px-2 py-1 border border-accent/50 text-accent">Tab</kbd> for autocomplete</div>
                        <div>• Press <kbd className="px-2 py-1 border border-accent/50 text-accent">↑</kbd> <kbd className="px-2 py-1 border border-accent/50 text-accent">↓</kbd> for command history</div>
                        <div>• Press <kbd className="px-2 py-1 border border-accent/50 text-accent">Esc</kbd> to close terminal</div>
                      </div>
                    </div>
                  )}

                  {history.map((cmd, i) => (
                    <div key={i} className="space-y-3 pb-4 border-b border-accent/20 last:border-0">
                      <div className="text-accent font-bold text-lg">
                        <span className="text-accent/60">user@terminal:~$ </span>
                        {cmd.input}
                      </div>
                      <div className="text-foreground/90 pl-8 text-base leading-relaxed">
                        {typeof cmd.output === 'string' ? cmd.output : cmd.output}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input Area */}
                <div className="border-t-4 border-accent bg-black p-6">
                  {/* Suggestions */}
                  {suggestions.length > 0 && (
                    <div className="mb-4 p-4 border-2 border-accent/40 bg-accent/5">
                      <div className="text-sm text-accent/70 mb-3 font-bold">SUGGESTIONS (Press Tab):</div>
                      <div className="space-y-2">
                        {suggestions.map((suggestion) => (
                          <div
                            key={suggestion}
                            className="text-base text-accent cursor-pointer hover:bg-accent/10 p-3 transition-colors border border-accent/20 hover:border-accent"
                            onClick={() => {
                              setInput(suggestion)
                              setSuggestions([])
                              inputRef.current?.focus()
                            }}
                          >
                            → {suggestion}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Input field */}
                  <form onSubmit={handleSubmit} className="flex items-center gap-4">
                    <span className="font-mono text-lg text-accent font-bold shrink-0">
                      user@terminal:~$
                    </span>
                    <div className="flex-1 relative">
                      <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        className="w-full bg-transparent border-none outline-none font-mono text-lg text-foreground caret-accent placeholder:text-foreground/30"
                        placeholder="Type a command and press Enter..."
                        autoComplete="off"
                        spellCheck="false"
                      />
                      {/* Blinking cursor when empty */}
                      {!input && (
                        <span className="absolute left-0 top-0 font-mono text-lg text-accent animate-terminal-blink pointer-events-none">
                          █
                        </span>
                      )}
                    </div>
                  </form>

                  {/* Helper text */}
                  <div className="mt-4 pt-4 border-t-2 border-accent/30 flex items-center justify-between text-sm text-accent/60">
                    <span>Tab: autocomplete • ↑↓: history • Esc: close</span>
                    <span className="font-bold text-accent">Enter: execute</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
