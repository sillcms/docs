# Sill documentation

The documentation website for [Sill](https://github.com/sillcms/sill), a self-hosted, open-source CMS built as one Go binary and an Astro front end. The site is built with [Astro Starlight](https://starlight.astro.build/).

## Where the content comes from

The guides, reference and API pages mirror the `docs/guides/`, `docs/reference/` and `docs/api/` folders of [sillcms/sill](https://github.com/sillcms/sill/tree/main/docs). The Sill repository stays the source of truth: when a page here and the page there disagree, fix it in sillcms/sill first, then copy the change here. The "Start here" pages are written for this site from the Sill README.

## Run locally

You need [Bun](https://bun.sh/) 1.3.

```sh
bun install
bun run dev      # http://localhost:4321
bun run check    # astro check
bun run build    # static site in dist/
```

## Put a build online

The site is served by Cloudflare Pages, project `sill-docs`, at <https://sill-docs-4am.pages.dev>. `site` in `astro.config.mjs` holds that address; change it there when the site moves. Merging does not deploy: someone with access to the project builds `main` and uploads `dist/`.

```sh
bun run build
bunx wrangler@4.176.1 pages deploy dist --project-name sill-docs --branch main
```

## Contribute

1. Open an issue or a pull request against `main`. Every page has an "Edit page" link that opens it on GitHub.
2. Keep pages in `src/content/docs/`. Each needs `title` and `description` frontmatter; the title is the page heading, so do not repeat it as a `#` heading.
3. Link to other pages on this site with site paths such as `/guides/hosting/`. Link to code and other files in the Sill repository with full `https://github.com/sillcms/sill/blob/main/...` URLs.
4. Make sure `bun run check` and `bun run build` pass. CI runs both on every pull request.

## Dependency versions

Like Sill, this site takes a dependency version only after two newer releases have followed it, unless the newer version fixes a security advisory. `bunfig.toml` also refuses versions younger than three days. Versions chosen on 2026-12-11:

| Package | Version | Newer releases at the time |
| --- | --- | --- |
| `astro` | 7.4.13 | 7.4.14, 7.5.0 |
| `@astrojs/starlight` | 0.43.0 | 0.43.1, 0.43.2 |
| `@astrojs/check` | 0.9.10 | 0.9.11, 0.9.12 |
| `typescript` | 6.0.2 | 6.0.3, 7.0.2 |
| `sharp` | 0.35.4 | 0.35.5, 0.35.6 |

Transitive dependencies are whatever these versions resolved to; `bun.lock` records them.

## License

MIT, see [LICENSE](LICENSE).
