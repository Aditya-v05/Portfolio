'use client'

import { useState, useEffect } from 'react'
import { getGitHubStats, getMockStats } from '@/lib/github'
import type { GitHubStats } from '@/types/github'

/**
 * Custom hook to fetch and manage GitHub statistics
 * Automatically refreshes every 5 minutes
 */
export function useGitHubStats() {
  const [stats, setStats] = useState<GitHubStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchStats() {
      try {
        setLoading(true)
        const data = await getGitHubStats()
        setStats(data || getMockStats())
        setError(null)
      } catch (err) {
        console.error('Error fetching GitHub stats:', err)
        setError(err as Error)
        // Fallback to mock data on error
        setStats(getMockStats())
      } finally {
        setLoading(false)
      }
    }

    fetchStats()

    // Refresh every 5 minutes when tab is active
    const interval = setInterval(() => {
      if (!document.hidden) {
        fetchStats()
      }
    }, 5 * 60 * 1000)

    return () => clearInterval(interval)
  }, [])

  return { stats, loading, error }
}
