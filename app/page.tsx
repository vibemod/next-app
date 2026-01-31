'use client'

import Image from 'next/image'
import { RefreshCw } from 'lucide-react'
import { useGitHubTrends } from '@/lib/useGitHubTrends'

export default function Home() {
  const {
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
  } = useGitHubTrends()

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          GitHub Trends
        </h1>
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="w-44 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-zinc-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {popularLanguages.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as 'daily' | 'weekly' | 'monthly')}
            className="w-40 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-zinc-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {periodOptions.map((period) => (
              <option key={period.value} value={period.value}>
                {period.label}
              </option>
            ))}
          </select>
          <button
            onClick={refresh}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-zinc-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-zinc-700 focus:ring-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-3 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span className="text-sm text-red-700 dark:text-red-300">{error}</span>
        </div>
      )}

      {isLoading && repos.length === 0 ? (
        <div className="space-y-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="flex gap-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <ul className="space-y-4">
          {repos.map((repo, index) => (
            <li
              key={repo.url || `${repo.username}/${repo.repositoryName}-${index}`}
              className="flex gap-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 transition-colors"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-sm font-medium text-gray-600 dark:text-gray-400">
                {repo.rank}
              </span>
              <div className="min-w-0 flex-1">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary-600 dark:text-primary-400 hover:underline"
                >
                  {repo.username && repo.repositoryName
                    ? `${repo.username} / ${repo.repositoryName}`
                    : 'Repository'}
                </a>
                {repo.description && (
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {repo.description}
                  </p>
                )}
                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                  {repo.language && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                      {repo.language}
                    </span>
                  )}
                  <span>{repo.totalStars.toLocaleString()} stars</span>
                  <span>{repo.starsSince.toLocaleString()} stars {periodLabel}</span>
                  <span>{repo.forks.toLocaleString()} forks</span>
                  {repo.builtBy && repo.builtBy.length > 0 && (
                    <div className="flex items-center gap-1">
                      <span>Built by</span>
                      <div className="flex -space-x-1.5">
                        {repo.builtBy.slice(0, 5).map((user) => (
                          <Image
                            key={user.username}
                            src={user.avatar}
                            alt={user.username}
                            width={20}
                            height={20}
                            className="rounded-full ring-2 ring-white dark:ring-gray-900"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
