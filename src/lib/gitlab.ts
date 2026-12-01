import { getJson, type RepoInfo } from './http';

interface GitLabProject {
  path_with_namespace: string;
  name: string;
  description: string | null;
  web_url: string;
  topics?: string[];
  star_count: number;
  last_activity_at: string;
  forked_from_project?: unknown;
  archived: boolean;
}

const API = 'https://gitlab.com/api/v4';

function headers(): Record<string, string> {
  const token = process.env.GITLAB_TOKEN;
  return token ? { 'PRIVATE-TOKEN': token } : {};
}

function normalize(p: GitLabProject): RepoInfo {
  return {
    source: 'gitlab',
    fullName: p.path_with_namespace,
    name: p.name,
    description: p.description ?? '',
    url: p.web_url,
    homepage: '',
    language: '', // not included in GitLab's project payload
    topics: p.topics ?? [],
    stars: p.star_count,
    updatedAt: p.last_activity_at,
    fork: Boolean(p.forked_from_project),
    archived: p.archived,
  };
}

export async function getGitLabUserRepos(user: string): Promise<RepoInfo[]> {
  if (!user) return [];
  const data = await getJson<GitLabProject[]>(
    `${API}/users/${encodeURIComponent(user)}/projects?visibility=public&order_by=last_activity_at&per_page=100`,
    headers(),
  );
  return (data ?? []).map(normalize);
}

export async function getGitLabRepo(fullName: string): Promise<RepoInfo | null> {
  const data = await getJson<GitLabProject>(`${API}/projects/${encodeURIComponent(fullName)}`, headers());
  return data ? normalize(data) : null;
}
