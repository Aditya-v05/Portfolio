'use client'

import { motion } from 'framer-motion'
import { useGitHubStats } from '@/hooks/useGitHubStats'
import { useFPS } from '@/hooks/useFPS'
import { formatRelativeTime } from '@/lib/github'

/**
 * Enhanced Developer Vitals Monitor
 * Compact horizontal layout for below hero name
 */
export default function EnhancedStatsBlock() {
  const { stats, loading } = useGitHubStats()
  const fps = useFPS()

  if (loading) {
    return (
      <div className="w-full border-4 border-accent p-8 bg-background shadow-hard-lg">
        <div className="flex items-center justify-center h-32">
          <div className="text-accent text-sm font-bold animate-pulse font-mono">
            [ LOADING VITALS... ]
          </div>
        </div>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="w-full border-4 border-red-500 p-8 bg-background">
        <div className="text-red-500 text-center">
          <div className="text-lg font-bold mb-1 font-mono">⚠ CONNECTION FAILED</div>
          <div className="text-xs font-mono">Unable to load developer vitals</div>
        </div>
      </div>
    )
  }

  const getColor = (level: number) => {
    switch (level) {
      case 0: return '#0d1117'
      case 1: return '#0e4429'
      case 2: return '#006d32'
      case 3: return '#26a641'
      case 4: return '#39ff14'
      default: return '#0d1117'
    }
  }

  // Organize contributions into weeks properly
  const contributions = stats.contributions.slice(-91)
  const weeks: any[][] = []
  for (let i = 0; i < 13; i++) {
    weeks.push(contributions.slice(i * 7, (i + 1) * 7))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="w-full space-y-4"
    >
      {/* Compact Stats Grid - Horizontal Layout */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {/* Commits This Week */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="border-4 border-accent bg-black p-4 shadow-hard-sm hover:shadow-hard-lg transition-shadow"
        >
          <div className="text-xs text-[#a0a0a0] font-bold uppercase mb-1">Commits</div>
          <div className="text-3xl font-bold text-accent font-mono tabular-nums">
            {stats.weeklyPerformance.commits}
          </div>
          <div className="text-xs text-foreground/60 mt-1">THIS WEEK</div>
        </motion.div>

        {/* Current Streak */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          className="border-4 border-accent bg-black p-4 shadow-hard-sm hover:shadow-hard-lg transition-shadow"
        >
          <div className="text-xs text-[#a0a0a0] font-bold uppercase mb-1">Streak</div>
          <div className="text-3xl font-bold text-accent font-mono tabular-nums flex items-center gap-1">
            {stats.streak.current > 0 && (
              <motion.span
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-2xl"
              >
                🔥
              </motion.span>
            )}
            {stats.streak.current}
          </div>
          <div className="text-xs text-foreground/60 mt-1">DAYS</div>
        </motion.div>

        {/* Total Commits */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="border-4 border-accent bg-black p-4 shadow-hard-sm hover:shadow-hard-lg transition-shadow"
        >
          <div className="text-xs text-[#a0a0a0] font-bold uppercase mb-1">Total</div>
          <div className="text-3xl font-bold text-accent font-mono tabular-nums">
            {stats.totalCommits > 1000 ? `${Math.floor(stats.totalCommits / 1000)}k` : stats.totalCommits}
          </div>
          <div className="text-xs text-foreground/60 mt-1">COMMITS</div>
        </motion.div>

        {/* Repositories */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25 }}
          className="border-4 border-accent bg-black p-4 shadow-hard-sm hover:shadow-hard-lg transition-shadow"
        >
          <div className="text-xs text-[#a0a0a0] font-bold uppercase mb-1">Repos</div>
          <div className="text-3xl font-bold text-accent font-mono tabular-nums">
            {stats.user.public_repos}
          </div>
          <div className="text-xs text-foreground/60 mt-1">PUBLIC</div>
        </motion.div>

        {/* Pull Requests */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="border-4 border-accent bg-black p-4 shadow-hard-sm hover:shadow-hard-lg transition-shadow"
        >
          <div className="text-xs text-[#a0a0a0] font-bold uppercase mb-1">PRs</div>
          <div className="text-3xl font-bold text-accent font-mono tabular-nums">
            {stats.weeklyPerformance.pullRequests}
          </div>
          <div className="text-xs text-foreground/60 mt-1">THIS WEEK</div>
        </motion.div>

        {/* FPS Counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35 }}
          className="border-4 border-accent bg-black p-4 shadow-hard-sm hover:shadow-hard-lg transition-shadow"
        >
          <div className="text-xs text-[#a0a0a0] font-bold uppercase mb-1">FPS</div>
          <motion.div
            key={fps}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-3xl font-bold text-accent font-mono tabular-nums"
          >
            {fps}
          </motion.div>
          <div className="text-xs text-green-500 mt-1 flex items-center gap-1">
            <motion.span
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              ●
            </motion.span>
            LIVE
          </div>
        </motion.div>
      </div>

      {/* Status Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="border-4 border-[#333] bg-black p-3"
      >
        <div className="flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[#a0a0a0]">OPERATOR:</span>
              <span className="text-accent font-bold">{stats.user.login}</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-[#a0a0a0]">LAST COMMIT:</span>
              <span className="text-accent font-bold">{formatRelativeTime(stats.lastCommit)}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <motion.span
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-green-500"
            >
              ●
            </motion.span>
            <span className="text-[#a0a0a0]">SYNCED</span>
          </div>
        </div>
      </motion.div>

      {/* Main Content Grid - Side by Side */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="grid lg:grid-cols-2 gap-4"
      >
        {/* Left: Contribution Heatmap */}
        <div className="border-4 border-[#333] bg-black p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="text-xs text-[#a0a0a0] font-bold uppercase">
              90-Day Activity
            </div>
            <div className="text-xs text-accent font-bold font-mono">
              {stats.totalCommits.toLocaleString()} Total
            </div>
          </div>

          {/* GitHub-style Calendar Grid */}
          <div className="mb-4 flex items-center justify-center">
            <div className="inline-flex gap-1">
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {week.map((day, dayIndex) => {
                    if (!day) {
                      return <div key={dayIndex} className="w-[14px] h-[14px]" />
                    }

                    const dataIndex = weekIndex * 7 + dayIndex

                    return (
                      <motion.div
                        key={day.date}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.7 + dataIndex * 0.002, duration: 0.15 }}
                        whileHover={{ scale: 1.4, zIndex: 10 }}
                        className="w-[14px] h-[14px] cursor-pointer rounded-sm"
                        style={{
                          backgroundColor: getColor(day.level),
                          border: day.level === 0 ? '1px solid #1b1f23' : 'none'
                        }}
                        title={`${day.date}: ${day.count} contribution${day.count !== 1 ? 's' : ''}`}
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Stats Footer */}
          <div className="flex items-center justify-between text-xs border-t border-[#333] pt-3">
            <div className="flex items-center gap-4">
              <div className="text-[#a0a0a0]">
                Longest: <span className="text-accent font-bold">{stats.streak.longest} days</span>
              </div>
              <div className="text-[#a0a0a0]">
                Current: <span className="text-accent font-bold">{stats.streak.current} days</span>
              </div>
            </div>
            {/* Legend */}
            <div className="flex items-center gap-1">
              <span className="text-[#a0a0a0] text-[10px] mr-1">Less</span>
              <div className="w-[10px] h-[10px] rounded-sm" style={{ backgroundColor: getColor(0) }} />
              <div className="w-[10px] h-[10px] rounded-sm" style={{ backgroundColor: getColor(1) }} />
              <div className="w-[10px] h-[10px] rounded-sm" style={{ backgroundColor: getColor(2) }} />
              <div className="w-[10px] h-[10px] rounded-sm" style={{ backgroundColor: getColor(3) }} />
              <div className="w-[10px] h-[10px] rounded-sm" style={{ backgroundColor: getColor(4) }} />
              <span className="text-[#a0a0a0] text-[10px] ml-1">More</span>
            </div>
          </div>
        </div>

        {/* Right: Tech Stack */}
        <div className="border-4 border-[#333] bg-black p-5">
          <div className="text-xs text-[#a0a0a0] font-bold uppercase mb-4">
            Tech Stack Distribution
          </div>
          <div className="space-y-4">
            {stats.languages.map((lang, i) => (
              <div key={lang.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-sm"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span className="text-sm text-foreground/90 font-bold">{lang.name}</span>
                  </div>
                  <span className="text-accent font-bold font-mono text-sm tabular-nums">{lang.percentage}%</span>
                </div>
                <div className="h-3 bg-[#0d1117] border-2 border-[#1b1f23] relative overflow-hidden rounded-sm">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${lang.percentage}%` }}
                    transition={{ delay: 0.8 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full relative"
                    style={{
                      backgroundColor: lang.color,
                      boxShadow: `0 0 10px ${lang.color}60`
                    }}
                  >
                    <motion.div
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ repeat: Infinity, duration: 2.5, ease: 'linear', delay: i * 0.3 }}
                      className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
