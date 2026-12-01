# menyting23.github.io

Personal portfolio for **Menila Ting**, a machine learning and data engineer. Built with [Astro](https://astro.build) and deployed to GitHub Pages.

**Live:** https://menyting23.github.io/

## Editing content

Everything lives in [`src/config.ts`](src/config.ts):

| What | Where |
| --- | --- |
| Name, headline, hero statement, bio | `site` (wrap words in `*asterisks*` in `statement` for green italics) |
| Stats strip under the hero | `stats` |
| "How I work" steps | `process` |
| GitHub / GitLab / LinkedIn links | `socials` (set `gitlab` to a username to enable it) |
| Skills and spoken languages | `skills`, `spokenLanguages` |
| Pinned projects (shown first) | `featured` |
| Auto-listed public repos | `autoInclude` (limit, excluded repo names, forks) |

### Adding a project

```ts
// src/config.ts → featured
{
  repo: 'github:menyting23/my-repo',  // or 'gitlab:group/project'
  title: 'My Project',                // optional: overrides the repo name
  kind: 'Computer vision pipeline',   // optional: subtitle under the title
  description: 'What it does.',       // optional: overrides the repo description
  tags: ['Python', 'PyTorch'],        // optional: overrides language/topics
  demo: 'https://…',                  // optional: falls back to the repo's homepage
  image: '/projects/my-project.jpg',  // optional: put the file in public/projects/
}
```

Repo stars, language, and last-updated date are fetched from the GitHub/GitLab APIs **at build time**. If a request fails, the build still succeeds and uses the values from the config.

To hide a repo from the auto list, add its name to `autoInclude.exclude`.

## Development

Requires Node 22.12 or later.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serves dist/
npx astro check   # type-check
```

Optional: `GITHUB_TOKEN` / `GITLAB_TOKEN` env vars raise the API rate limits.

## Deployment

`.github/workflows/deploy.yml` builds and deploys on every push to `main`, daily at 06:00 UTC (to refresh repo stats), and on manual trigger.

One-time setup: **Settings → Pages → Source → GitHub Actions**.
