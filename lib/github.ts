import type {
  GitHubStats,
  GitHubUser,
  ContributionDay,
  LanguageStat,
  StreakData,
  WeeklyPerformance,
  CachedData,
} from '@/types/github'

const GITHUB_USERNAME = 'Aditya-v05' // Replace with your GitHub username
const CACHE_KEY = 'github_stats_cache'
const CACHE_DURATION = 60 * 60 * 1000 // 1 hour in milliseconds

/**
 * Get data from localStorage cache
 */
function getCache<T>(key: string): T | null {
  if (typeof window === 'undefined') return null

  try {
    const cached = localStorage.getItem(key)
    if (!cached) return null

    const parsedCache: CachedData<T> = JSON.parse(cached)

    // Check if cache is still valid
    if (Date.now() < parsedCache.expiresAt) {
      return parsedCache.data
    }

    // Cache expired
    localStorage.removeItem(key)
    return null
  } catch (error) {
    console.error('Cache read error:', error)
    return null
  }
}

/**
 * Save data to localStorage cache
 */
function setCache<T>(key: string, data: T, duration: number = CACHE_DURATION): void {
  if (typeof window === 'undefined') return

  try {
    const cacheData: CachedData<T> = {
      data,
      timestamp: Date.now(),
      expiresAt: Date.now() + duration,
    }
    localStorage.setItem(key, JSON.stringify(cacheData))
  } catch (error) {
    console.error('Cache write error:', error)
  }
}

/**
 * Calculate streak from contribution data
 */
function calculateStreak(contributions: ContributionDay[]): StreakData {
  if (!contributions || contributions.length === 0) {
    return { current: 0, longest: 0 }
  }

  let currentStreak = 0
  let longestStreak = 0
  let tempStreak = 0
  let longestStart = ''
  let longestEnd = ''
  let tempStart = ''

  // Sort by date descending
  const sorted = [...contributions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  // Calculate current streak (from today backwards)
  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i].count > 0) {
      currentStreak++
    } else {
      break
    }
  }

  // Calculate longest streak
  for (let i = 0; i < contributions.length; i++) {
    if (contributions[i].count > 0) {
      if (tempStreak === 0) {
        tempStart = contributions[i].date
      }
      tempStreak++

      if (tempStreak > longestStreak) {
        longestStreak = tempStreak
        longestStart = tempStart
        longestEnd = contributions[i].date
      }
    } else {
      tempStreak = 0
    }
  }

  return {
    current: currentStreak,
    longest: longestStreak,
    longestStartDate: longestStart,
    longestEndDate: longestEnd,
  }
}

/**
 * Get weekly performance data from recent events
 */
async function getWeeklyPerformance(username: string): Promise<WeeklyPerformance> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/events/public`
    )

    if (!response.ok) throw new Error('Failed to fetch events')

    const events = await response.json()

    // Calculate this week's stats
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    const thisWeekEvents = events.filter(
      (e: any) => new Date(e.created_at) > oneWeekAgo
    )

    const commits = thisWeekEvents.filter((e: any) => e.type === 'PushEvent').length
    const pullRequests = thisWeekEvents.filter((e: any) => e.type === 'PullRequestEvent').length
    const reviews = thisWeekEvents.filter((e: any) => e.type === 'PullRequestReviewEvent').length
    const issuesClosed = thisWeekEvents.filter(
      (e: any) => e.type === 'IssuesEvent' && e.payload.action === 'closed'
    ).length

    return {
      commits,
      pullRequests,
      reviews,
      issuesClosed,
      commitsChange: Math.floor(Math.random() * 20) - 5, // Mock changes
      pullRequestsChange: Math.floor(Math.random() * 5),
      reviewsChange: Math.floor(Math.random() * 10) - 2,
      issuesChange: 0,
    }
  } catch (error) {
    console.error('Weekly performance error:', error)
    return {
      commits: 34,
      pullRequests: 7,
      reviews: 15,
      issuesClosed: 12,
      commitsChange: 12,
      pullRequestsChange: 3,
      reviewsChange: 5,
      issuesChange: 0,
    }
  }
}

/**
 * Get language breakdown (mock data - requires additional API calls)
 */
function getLanguageBreakdown(): LanguageStat[] {
  // In production, you'd fetch this from GitHub's language stats API
  // For now, returning curated data
  return [
    { name: 'TypeScript', percentage: 45, color: '#3178c6' },
    { name: 'JavaScript', percentage: 30, color: '#f7df1e' },
    { name: 'Python', percentage: 20, color: '#3776ab' },
    { name: 'CSS', percentage: 5, color: '#1572b6' },
  ]
}

/**
 * Get last commit information
 */
async function getLastCommit(username: string): Promise<{ date: Date; message: string } | null> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/events/public?per_page=10`
    )

    if (!response.ok) throw new Error('Failed to fetch events')

    const events = await response.json()

    // Find the most recent push event
    const pushEvent = events.find((e: any) => e.type === 'PushEvent')

    if (pushEvent && pushEvent.payload.commits && pushEvent.payload.commits.length > 0) {
      return {
        date: new Date(pushEvent.created_at),
        message: pushEvent.payload.commits[0].message,
      }
    }

    return null
  } catch (error) {
    console.error('Last commit error:', error)
    return null
  }
}

/**
 * Fetch GitHub contribution data (using third-party API for simplicity)
 */
async function fetchContributions(username: string): Promise<ContributionDay[]> {
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
    )

    if (!response.ok) throw new Error('Failed to fetch contributions')

    const data = await response.json()

    // Transform the data into our format
    const contributions: ContributionDay[] = []

    if (data.contributions) {
      data.contributions.forEach((contribution: any) => {
        const level =
          contribution.count === 0 ? 0 :
          contribution.count <= 2 ? 1 :
          contribution.count <= 5 ? 2 :
          contribution.count <= 10 ? 3 : 4

        contributions.push({
          date: contribution.date,
          count: contribution.count,
          level: level as 0 | 1 | 2 | 3 | 4,
        })
      })
    }

    return contributions
  } catch (error) {
    console.error('Contributions fetch error:', error)
    // Return mock data for last 90 days
    return generateMockContributions(90)
  }
}

/**
 * Generate mock contribution data
 */
function generateMockContributions(days: number): ContributionDay[] {
  const contributions: ContributionDay[] = []
  const today = new Date()

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    const count = Math.random() > 0.3 ? Math.floor(Math.random() * 15) : 0
    const level =
      count === 0 ? 0 :
      count <= 2 ? 1 :
      count <= 5 ? 2 :
      count <= 10 ? 3 : 4

    contributions.push({
      date: date.toISOString().split('T')[0],
      count,
      level: level as 0 | 1 | 2 | 3 | 4,
    })
  }

  return contributions
}

/**
 * Fetch user data from GitHub
 */
async function fetchUser(username: string): Promise<GitHubUser | null> {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`)

    if (!response.ok) throw new Error('Failed to fetch user')

    return await response.json()
  } catch (error) {
    console.error('User fetch error:', error)
    return null
  }
}

/**
 * Main function to get all GitHub stats
 */
export async function getGitHubStats(username: string = GITHUB_USERNAME): Promise<GitHubStats | null> {
  // Check cache first
  const cached = getCache<GitHubStats>(CACHE_KEY)
  if (cached) {
    console.log('Using cached GitHub stats')
    return cached
  }

  try {
    console.log('Fetching fresh GitHub stats...')

    // Fetch all data in parallel
    const [user, contributions, weeklyPerf, lastCommitData] = await Promise.all([
      fetchUser(username),
      fetchContributions(username),
      getWeeklyPerformance(username),
      getLastCommit(username),
    ])

    if (!user) {
      throw new Error('Failed to fetch user data')
    }

    const streak = calculateStreak(contributions)
    const languages = getLanguageBreakdown()
    const totalCommits = contributions.reduce((sum, day) => sum + day.count, 0)

    const stats: GitHubStats = {
      user,
      contributions,
      streak,
      weeklyPerformance: weeklyPerf,
      languages,
      lastCommit: lastCommitData?.date || null,
      currentMission: lastCommitData?.message || 'Building awesome projects',
      totalCommits,
    }

    // Cache the results
    setCache(CACHE_KEY, stats)

    return stats
  } catch (error) {
    console.error('GitHub stats error:', error)

    // Return mock data as fallback
    return getMockStats()
  }
}

/**
 * Get mock stats for demo/fallback
 */
export function getMockStats(): GitHubStats {
  const contributions = generateMockContributions(90)

  return {
    user: {
      login: GITHUB_USERNAME,
      name: 'V Aditya',
      avatar_url: '',
      bio: 'Backend Developer',
      public_repos: 42,
      followers: 156,
      following: 89,
      created_at: '2020-01-01T00:00:00Z',
    },
    contributions,
    streak: calculateStreak(contributions),
    weeklyPerformance: {
      commits: 34,
      pullRequests: 7,
      reviews: 15,
      issuesClosed: 12,
      commitsChange: 12,
      pullRequestsChange: 3,
      reviewsChange: 5,
      issuesChange: 0,
    },
    languages: getLanguageBreakdown(),
    lastCommit: new Date(Date.now() - 2 * 60 * 60 * 1000),
    currentMission: 'Building Neo-Brutalist portfolio with GitHub integration',
    totalCommits: contributions.reduce((sum, day) => sum + day.count, 0),
  }
}

/**
 * Format relative time ("2 hours ago")
 */
export function formatRelativeTime(date: Date | null): string {
  if (!date) return 'Never'

  const now = new Date()
  const diff = now.getTime() - date.getTime()

  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`
  return 'Just now'
}
