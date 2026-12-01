import { autoInclude, featured, socials, type FeaturedProject } from '../config';
import type { RepoInfo } from './http';
import { getGitHubRepo, getGitHubUserRepos } from './github';
import { getGitLabRepo, getGitLabUserRepos } from './gitlab';

export interface Project {
  key: string;
  title: string;
  kind: string;
  description: string;
  source: 'github' | 'gitlab' | 'local';
  url: string;
  demo: string;
  image: string;
  tags: string[];
  language: string;
  stars: number | null;
  updatedAt: string;
  pinned: boolean;
}

const SOURCE_HOSTS = { github: 'https://github.com', gitlab: 'https://gitlab.com' } as const;

function parseRepo(ref: string) {
  const i = ref.indexOf(':');
  const source = ref.slice(0, i) as 'github' | 'gitlab';
  const fullName = ref.slice(i + 1);
  return { source, fullName, key: `${source}:${fullName.toLowerCase()}` };
}

function prettify(name: string) {
  return name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function fromRepo(repo: RepoInfo, overrides: FeaturedProject = {}, pinned = false): Project {
  const tags = overrides.tags ?? [repo.language, ...repo.topics].filter(Boolean);
  return {
    key: `${repo.source}:${repo.fullName.toLowerCase()}`,
    title: overrides.title ?? prettify(repo.name),
    kind: overrides.kind ?? (repo.language ? `${repo.language} project` : 'Repository'),
    description: overrides.description ?? repo.description,
    source: repo.source,
    url: overrides.url ?? repo.url,
    demo: overrides.demo ?? repo.homepage,
    image: overrides.image ?? '',
    tags: [...new Set(tags)],
    language: repo.language,
    stars: repo.stars,
    updatedAt: repo.updatedAt,
    pinned,
  };
}

let cache: Promise<Project[]> | undefined;

/** Fetches repo data once per build and merges it with `featured` from config. */
export function getProjects(): Promise<Project[]> {
  cache ??= load();
  return cache;
}

async function load(): Promise<Project[]> {
  const [ghRepos, glRepos] = await Promise.all([
    getGitHubUserRepos(socials.github),
    getGitLabUserRepos(socials.gitlab),
  ]);
  const known = new Map<string, RepoInfo>();
  for (const r of [...ghRepos, ...glRepos]) known.set(`${r.source}:${r.fullName.toLowerCase()}`, r);

  const pinned = await Promise.all(
    featured.map(async (f, index): Promise<Project> => {
      if (!f.repo) {
        return {
          key: `local:${index}`,
          title: f.title ?? 'Untitled project',
          kind: f.kind ?? '',
          description: f.description ?? '',
          source: 'local',
          url: f.url ?? '',
          demo: f.demo ?? '',
          image: f.image ?? '',
          tags: f.tags ?? [],
          language: '',
          stars: null,
          updatedAt: '',
          pinned: true,
        };
      }
      const { source, fullName, key } = parseRepo(f.repo);
      const repo =
        known.get(key) ?? (await (source === 'github' ? getGitHubRepo(fullName) : getGitLabRepo(fullName)));
      if (repo) return fromRepo(repo, f, true);

      console.warn(`[portfolio] Could not load ${f.repo}; using config values only.`);
      return {
        key,
        title: f.title ?? prettify(fullName.split('/').pop() ?? fullName),
        kind: f.kind ?? '',
        description: f.description ?? '',
        source,
        url: f.url ?? `${SOURCE_HOSTS[source]}/${fullName}`,
        demo: f.demo ?? '',
        image: f.image ?? '',
        tags: f.tags ?? [],
        language: '',
        stars: null,
        updatedAt: '',
        pinned: true,
      };
    }),
  );

  if (!autoInclude.enabled) return pinned;

  const taken = new Set(pinned.map((p) => p.key));
  const excluded = new Set(autoInclude.exclude.map((n) => n.toLowerCase()));
  const extra = [...known.values()]
    .filter(
      (r) =>
        !taken.has(`${r.source}:${r.fullName.toLowerCase()}`) &&
        !excluded.has(r.name.toLowerCase()) &&
        !r.archived &&
        (autoInclude.includeForks || !r.fork),
    )
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, autoInclude.limit)
    .map((r) => fromRepo(r));

  return [...pinned, ...extra];
}
