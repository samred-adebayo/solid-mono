# solid-mono

SolidJS v2 + Vite+ monorepo starter: a Solid app plus a shared Solid UI package.

One app with nothing shared? Use [solid-plus](https://github.com/samred-adebayo/solid-plus).

## New project

```sh
vp create github:samred-adebayo/solid-mono
```

It asks a few things, then copies the repo (no git history), installs dependencies and formats:

- **Target directory**: your project name, e.g. `my-app`.
- **Package manager**: `pnpm`.
- **Initialize a git repository?**: `Yes` installs the pre-commit hook. If you pick `No` and
  run `git init` later, also run `vp hooks enable`.

Then:

```sh
cd my-app
vp run dev
```

Rename `name` in the root `package.json`. You can also click **Use this template** on GitHub, clone it and
run `vp install`.

## Layout

```
apps/web        Solid 2.0 app (file routes, router, meta, Tailwind 4)
packages/ui     shared Solid components, shipped as .tsx source
vite.config.ts  shared fmt + lint (Solid v2 rules) + task cache
```

| Task                             | Command                     |
| -------------------------------- | --------------------------- |
| Install                          | `vp install`                |
| Dev server (port 3000)           | `vp run dev`                |
| Dev with Vite DevTools           | `vp run web#dev:devtools`   |
| Format + lint + type check (all) | `vp check` (`--fix` to fix) |
| Tests (all packages)             | `vp run -r test`            |
| Build (all packages)             | `vp run -r build`           |
| Everything (cached)              | `vp run ready`              |
| Target one package               | `vp -C apps/web build`      |

## Rules of the repo

- **Solid versions live in the catalog** (`pnpm-workspace.yaml`). Use `"catalog:"` in
  package.json, so the repo never has two copies of `solid-js`.
- **fmt/lint only in the root `vite.config.ts`.** `vp check` ignores package-level
  blocks; scope rules with `lint.overrides`. Add new Solid packages to the Solid override's
  `files`.
- **UI packages ship source**, not builds: each app's Solid plugin compiles them.
- **Tailwind**: apps must `@source` the UI package (see `apps/web/src/App.css`).

## Updating packages

```sh
vp outdated -r         # what's behind, all packages
vp update -r           # within semver ranges
```

Shared versions live in the `catalog` in `pnpm-workspace.yaml`. For a major bump, edit the
version there (all Solid packages together), then run `vp install`. For Vite+ itself, bump
`vite-plus` and the matching `vite` core in the catalog, then run `vp install` and `vp migrate`.
Dependabot handles the `setup-vp` version in CI. Run `vp run ready` after any bump.

## Commit hooks and CI

- `vp install` runs `prepare` → `vp config`, which installs the pre-commit hook.
- The hook runs `vp staged` → `vp check --fix` on staged files (`staged` in the root `vite.config.ts`).
- Skip once with `VP_GIT_HOOKS=0 git commit …`; turn off for a clone with `vp hooks disable`.
- CI (`.github/workflows/ci.yml`) runs `vp run ready` on pushes to `main` and on PRs.
  Dependabot keeps the Action versions current.

## Rendering modes: `start` and `ssr`

Set on the `solid()` plugin in `apps/web/vite.config.ts`. Two separate questions:

- **`start`**: who wires the app? On, the plugin owns entries, dev serving and the build
  (no `index.html`, `src/Document.tsx` is the shell). It's Solid 2's built-in SolidStart
  replacement. Off, you write `index.html`, entries and any server yourself.
- **`ssr`**: where does the page render? `true` = on the server, streamed, then hydrated.
  `false` = in the browser only.

|                   | `ssr: false`                                                                                                                        | `ssr: true`                                                                                                                                                                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **no `start`**    | Classic SPA: your own `index.html` + `render()`. Static output.                                                                     | DIY SSR: plugin only compiles for SSR; you write entries and the server.                                                                                                                                           |
| **`start: true`** | **Client mode (current setup).** Shell prerendered at build, app renders in the browser. Static `dist/client`. Marked experimental. | **SSR mode.** Pages stream from the server. `dist/client` + `dist/server/server.js` (web-standard `fetch` handler for Workers, Bun, Deno, Netlify). `start: { nodeServer: true }` adds `node dist/server/node.js`. |

Switching SPA ↔ SSR is just the `ssr` flag: same `App.tsx`, same `Document.tsx`, same server
functions. Server functions (`serverFunctions`) work in both start modes.

### Which to use

- **Always keep `start: true`.** Nothing to lose, and SSR stays one flag away.
- **`ssr: false`**: dashboards, admin panels, apps behind a login, tools, anything on a
  static host. Deploys anywhere as static files.
- **`ssr: true`**: marketing sites, landing pages, blogs, docs, public product/content pages:
  the things people usually reach for Next.js for. You get SEO, a fast first paint and link
  previews, plus a real server for cookies and auth on the request. Needs a server or edge host.
- **No `start`**: only when adding Solid to an existing server or framework.

If client mode (experimental) misbehaves, try `ssr: true`; SSR mode is the more established path.
