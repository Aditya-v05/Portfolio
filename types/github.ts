/**
 * GitHub API Response Types
 */

export interface GitHubUser {
  login: string
  name: string
  avatar_url: string
  bio: string
  public_repos: number
  followers: number
  following: number
  created_at: string
}

export interface ContributionDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export interface ContributionWeek {
  contributionDays: ContributionDay[]
}

export interface ContributionCalendar {
  totalContributions: number
  weeks: ContributionWeek[]
}

export interface GitHubEvent {
  type: string
  created_at: string
  repo: {
    name: string
  }
  payload: any
}

export interface LanguageStat {
  name: string
  percentage: number
  color: string
  bytes?: number
}

export interface StreakData {
  current: number
  longest: number
  longestStartDate?: string
  longestEndDate?: string
}

export interface WeeklyPerformance {
  commits: number
  pullRequests: number
  reviews: number
  issuesClosed: number
  commitsChange: number
  pullRequestsChange: number
  reviewsChange: number
  issuesChange: number
}

export interface GitHubStats {
  user: GitHubUser
  contributions: ContributionDay[]
  streak: StreakData
  weeklyPerformance: WeeklyPerformance
  languages: LanguageStat[]
  lastCommit: Date | null
  currentMission: string
  totalCommits: number
}

export interface CachedData<T> {
  data: T
  timestamp: number
  expiresAt: number
}
