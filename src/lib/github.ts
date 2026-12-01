import { getJson, type RepoInfo } from './http';

interface GitHubRepo {
  full_name: string;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  pushed_at: string;
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

const API = 'https://api.github.com';

function headers(): Record<string, string> {
  const h: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'portfolio-build',
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

function normalize(r: GitHubRepo): RepoInfo {
  return {
    source: 'github',
    fullName: r.full_name,
    name: r.name,
    description: r.description ?? '',
    url: r.html_url,
    homepage: r.homepage ?? '',
    language: r.language ?? '',
    topics: r.topics ?? [],
    stars: r.stargazers_count,
    updatedAt: r.pushed_at || r.updated_at,
    fork: r.fork,
    archived: r.archived,
  };
}

export async function getGitHubUserRepos(user: string): Promise<RepoInfo[]> {
  if (!user) return [];
  const data = await getJson<GitHubRepo[]>(
    `${API}/users/${encodeURIComponent(user)}/repos?type=owner&sort=pushed&per_page=100`,
    headers(),
  );
  return (data ?? []).map(normalize);
}

export async function getGitHubRepo(fullName: string): Promise<RepoInfo | null> {
  const data = await getJson<GitHubRepo>(`${API}/repos/${fullName}`, headers());
  return data ? normalize(data) : null;
}
