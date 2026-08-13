// GitHub integration — powers the live "More on GitHub" strip in the
// Projects section, and is available for any additional dynamic use.
//
// The curated projects shown in Featured Projects still come from
// src/data/projects.ts (a raw repo description isn't enough for
// recruiter-facing storytelling), but this pulls real, live repo data
// (name, description, stars, forks, language) directly from GitHub at
// runtime, in the visitor's browser — nothing here is invented.

export interface GitHubRepo {
  id: number
  name: string
  html_url: string
  description: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
  homepage: string | null
  fork: boolean
}

// Falls back to the confirmed username if VITE_GITHUB_USERNAME isn't set.
const GITHUB_USERNAME = (import.meta.env.VITE_GITHUB_USERNAME as string | undefined) || 'RiadhHalila'

export async function fetchPublicRepos(): Promise<GitHubRepo[]> {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`,
  )

  if (!res.ok) {
    throw new Error(`GitHub API request failed: ${res.status}`)
  }

  return res.json()
}
