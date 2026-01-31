'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import type { GitHubTrendingRepo, TrendingPeriod, LanguageOption, PeriodOption } from './types'

interface RawBuilder {
  username?: string
  profile?: string
  avatar?: string
}

interface RawTrendingRepo {
  rank?: number
  username?: string
  repositoryName?: string
  url?: string
  /** API: repository URL */
  repository?: string
  /** API: "owner/repo" */
  name?: string
  description?: string
  language?: string
  languageColor?: string
  totalStars?: number | string
  /** API: stars count */
  stars?: number | string
  forks?: number | string
  starsSince?: number | string
  /** API: e.g. "14228 stars today" */
  increased?: string
  builtBy?: RawBuilder[]
  /** API: builders */
  builders?: RawBuilder[]
}

const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

const cache = new Map<string, { data: GitHubTrendingRepo[]; timestamp: number }>()

export const popularLanguages: LanguageOption[] = [
  { value: '', label: 'All Languages' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust' },
  { value: 'c++', label: 'C++' },
  { value: 'c', label: 'C' },
  { value: 'c#', label: 'C#' },
  { value: 'php', label: 'PHP' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'swift', label: 'Swift' },
  { value: 'kotlin', label: 'Kotlin' },
  { value: 'scala', label: 'Scala' },
  { value: 'dart', label: 'Dart' },
  { value: 'elixir', label: 'Elixir' },
  { value: 'haskell', label: 'Haskell' },
  { value: 'lua', label: 'Lua' },
]

export const periodOptions: PeriodOption[] = [
  { value: 'daily', label: 'Today' },
  { value: 'weekly', label: 'This Week' },
  { value: 'monthly', label: 'This Month' },
]

function parseNumber(value: number | string | undefined): number {
  if (typeof value === 'number') return value
  if (typeof value === 'string') {
    return parseInt(value.replace(/,/g, ''), 10) || 0
  }
  return 0
}

/** Parse "14228 stars today" -> 14228 */
function parseStarsSince(increased: string | undefined): number {
  if (!increased || typeof increased !== 'string') return 0
  const match = increased.match(/^([\d,]+)\s*stars/)
  return match ? parseNumber(match[1]) : 0
}

/** Extract username from GitHub profile URL (e.g. https://github.com/steipete -> steipete) */
function usernameFromProfile(profile: string | undefined): string {
  if (!profile || typeof profile !== 'string') return ''
  try {
    const path = new URL(profile).pathname.replace(/^\/+/, '').split('/')[0]
    return path ?? ''
  } catch {
    return ''
  }
}

function transformRepo(raw: RawTrendingRepo, index: number, period: TrendingPeriod): GitHubTrendingRepo {
  const url = raw.repository ?? raw.url ?? ''
  const nameParts = typeof raw.name === 'string' && raw.name.includes('/')
    ? raw.name.split('/').map((s) => s.trim())
    : []
  const username = raw.username ?? nameParts[0] ?? ''
  const repositoryName = raw.repositoryName ?? nameParts[1] ?? ''
  const builders = raw.builders ?? raw.builtBy ?? []

  return {
    rank: raw.rank ?? index + 1,
    username,
    repositoryName,
    url,
    description: raw.description ?? null,
    language: raw.language ?? null,
    languageColor: raw.languageColor ?? null,
    totalStars: parseNumber(raw.stars ?? raw.totalStars),
    forks: parseNumber(raw.forks),
    starsSince: parseNumber(raw.starsSince) || parseStarsSince(raw.increased),
    since: period,
    builtBy: builders.map((user) => ({
      username: user.username ?? usernameFromProfile(user.profile),
      avatar: user.avatar ?? '',
    })),
  }
}

export function useGitHubTrends() {
  const [repos, setRepos] = useState<GitHubTrendingRepo[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedLanguage, setSelectedLanguage] = useState('')
  const [selectedPeriod, setSelectedPeriod] = useState<TrendingPeriod>('daily')

  const periodLabel = useMemo(() => {
    const option = periodOptions.find((p) => p.value === selectedPeriod)
    return option ? option.label.toLowerCase() : 'today'
  }, [selectedPeriod])

  const fetchTrending = useCallback(async (language: string, period: TrendingPeriod, skipCache = false) => {
    const cacheKey = `${language}-${period}`

    if (!skipCache) {
      const cached = cache.get(cacheKey)
      if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        setRepos(cached.data)
        setIsLoading(false)
        return
      }
    }

    setIsLoading(true)
    setError(null)

    try {
      const params = new URLSearchParams()
      if (language) params.append('language', language)
      params.append('since', period)

      const response = await fetch(`/api/trending?${params.toString()}`)

      if (!response.ok) {
        throw new Error('Failed to fetch trending repositories')
      }

      const data: RawTrendingRepo[] = await response.json()
      const transformed = data.map((repo, index) => transformRepo(repo, index, period))

      cache.set(cacheKey, { data: transformed, timestamp: Date.now() })
      setRepos(transformed)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const refresh = useCallback(() => {
    const cacheKey = `${selectedLanguage}-${selectedPeriod}`
    cache.delete(cacheKey)
    fetchTrending(selectedLanguage, selectedPeriod, true)
  }, [selectedLanguage, selectedPeriod, fetchTrending])

  useEffect(() => {
    fetchTrending(selectedLanguage, selectedPeriod)
  }, [selectedLanguage, selectedPeriod, fetchTrending])

  return {
    repos,
    isLoading,
    error,
    selectedLanguage,
    setSelectedLanguage,
    selectedPeriod,
    setSelectedPeriod,
    popularLanguages,
    periodOptions,
    periodLabel,
    refresh,
  }
}
