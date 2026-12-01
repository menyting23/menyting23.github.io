/** Normalized repository info from GitHub or GitLab. */
export interface RepoInfo {
  source: 'github' | 'gitlab';
  fullName: string;
  name: string;
  description: string;
  url: string;
  homepage: string;
  language: string;
  topics: string[];
  stars: number;
  updatedAt: string;
  fork: boolean;
  archived: boolean;
}

const TIMEOUT_MS = 10_000;

export async function getJson<T>(url: string, headers: Record<string, string> = {}): Promise<T | null> {
  try {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!res.ok) {
      console.warn(`[portfolio] ${res.status} ${res.statusText} for ${url}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (error) {
    console.warn(`[portfolio] Request failed for ${url}: ${(error as Error).message}`);
    return null;
  }
}
