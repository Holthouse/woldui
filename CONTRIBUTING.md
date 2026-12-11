# Contributing to WoldUI

Thanks for helping out. This page covers how to get set up, how the repo fits together,
and what a pull request needs before it can merge. The rules the library itself follows
(theme, accessibility, motion) live in [`docs/guidelines.md`](docs/guidelines.md). Read
that before changing a component.

## Set up

You need Node 26 and pnpm 10. The versions are pinned in `.nvmrc` and `packageManager`,
and `engine-strict` is on, so a different Node fails the install on purpose.

```bash
pnpm install
pnpm exec playwright install chromium
```

The second step matters. pnpm blocks Playwright's own browser download, so without it
`pnpm test` fails before it runs a single test.

Node 26 is only for working on the repo. Apps that use the published package need Node
20 or later.

## How the repo fits together

| Folder        | What's in it                                                              |
| ------------- | ------------------------------------------------------------------------- |
| `src/`        | The library: components, atoms, the motion layer, hooks and the theme     |
| `site/`       | The docs and marketing site. A private workspace package, never published |
| `docs/`       | The design guidelines                                                     |
| `test/`       | Setup for the browser tests                                               |
| `scripts/`    | The library's build script                                                |
| `.changeset/` | Pending changelog entries                                                 |

Inside the repo, imports of `@woldui/react/...` resolve to `src/` through a
`woldui-source` export condition. So Storybook, the tests and the site all run against
the source, and you never need to build first.

## Day-to-day commands

| Command                              | Does                                                   |
| ------------------------------------ | ------------------------------------------------------ |
| `pnpm storybook`                     | Storybook on port 6007                                 |
| `pnpm site:dev`                      | The docs site on port 3100, rendering `src/` live      |
| `pnpm test`                          | Browser tests, plus every story as a render + axe test |
| `pnpm check`                         | Typecheck                                              |
| `pnpm lint`                          | Prettier + ESLint                                      |
| `pnpm format`                        | Prettier, writing fixes                                |
| `pnpm knip`                          | Dead code and unused dependencies                      |
| `pnpm build`                         | Compile the library to `dist/`                         |
| `pnpm check:package`                 | publint + are-the-types-wrong, after a build           |
| `pnpm --filter woldui-site lint`     | Lint the site (it has its own Next ESLint config)      |
| `pnpm --filter woldui-site generate` | Regenerate the props tables and icons                  |
| `pnpm site:build`                    | Static export of the site to `site/out/`               |
| `pnpm --filter woldui-site preview`  | Serve `site/out/` under `/woldui`, like GitHub Pages   |

CI runs all of these on every pull request, as separate jobs, so a red X tells you which
one broke.

## Code style

There are two styles in the repo, and that's on purpose.

- **Our own code** uses tabs, single quotes, no trailing commas and 100 columns.
  Prettier sorts the Tailwind classes. ESLint runs typescript-eslint and the React hooks
  rules.
- **Code that came from shadcn** (`src/components/ui`, `src/hooks/use-mobile.ts`,
  `src/styles/shadcn.css`) keeps shadcn's style: two spaces, double quotes, no
  semicolons. Prettier and ESLint both skip it, so a later `shadcn add` produces a
  readable diff. Knip still checks it.

Comments explain why, not what. When a rule comes from the guidelines, point to the
section, for example `See docs/guidelines.md#motion`.

## Adding a component

A new component touches several places. Missing one usually means it works but can't be
found.

1. **The source.** `pnpm dlx shadcn@latest add <name>` puts shadcn components in
   `src/components/ui`. Several files there were rewritten by hand, and `--overwrite`
   silently reverts them, so always read `git diff src/components/ui` afterwards. Then
   retheme the new file to match the rest (see [Theme](docs/guidelines.md#theme)).
2. **A story or a test.** Add a `*.stories.tsx` covering the states that matter, or a
   `*.browser.test.tsx` for real behaviour like focus or validation. See
   [Testing](docs/guidelines.md#testing).
3. **The docs page.** `site/app/docs/components/<slug>/page.mdx`, with examples in
   `site/content/examples/<slug>/`. [`site/AUTHORING.md`](site/AUTHORING.md) has the
   template.
4. **The navigation.** Add the page to `site/lib/nav.ts`. A page that isn't listed there
   can't be reached from the site.
5. **A changeset.** See below.

The export map picks up new files by path, so `package.json` needs no change.

## Changesets

Any pull request that changes what users of `@woldui/react` get needs a changeset:

```bash
pnpm changeset
```

Pick the bump. Patch for fixes, minor for new components or props. While the version is
0.x, breaking changes also go in a minor. Then write one or two sentences for the
changelog, aimed at someone using the package.

Site-only, docs-only and CI-only changes don't need one. The site deploys from `main` on
its own.

## Commits and pull requests

Commit titles use a type prefix and then a sentence in the present tense, saying what the
change does:

```
fix: Makes Stagger actually stagger
feat: Gives the site a favicon
docs: Says what the theme's stylesheet costs
```

The types in use are `feat`, `fix`, `docs`, `build`, `ci` and `chore`. The body explains
why, and what you measured if it's a visual or performance change: contrast ratios, pixel
offsets, bundle sizes. Numbers beat "looks better".

Pull requests are squash-merged, so the pull request title becomes the commit title.
Before you open one:

- `pnpm lint`, `pnpm check`, `pnpm knip` and `pnpm test` pass locally
- there's a changeset if the package changed
- anything visual has been checked in light and dark mode, and with reduced motion on
  (Storybook has a toggle for it in the toolbar)

## Releases

You don't publish by hand. When changesets land on `main`, the release workflow opens a
"Releases a new version" pull request. Merging it publishes to npm through trusted
publishing, with provenance, so there's no npm token anywhere.

## Licence

By contributing you agree that your work is released under the [MIT licence](LICENSE).
If you adapt code from another project, add it to
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
