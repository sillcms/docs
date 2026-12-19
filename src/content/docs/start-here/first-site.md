---
title: First site
description: Create an administrator, publish a first post through the admin API, choose a theme and sign in to the admin app.
---

After this page you have a running Sill site with one published post, and an administrator who can sign in to the admin app. It starts from the stack in [Install with Docker](/start-here/install-with-docker/), or from the local setup below.

## Run Sill locally without containers for the app

For development you can run only PostgreSQL in Docker and the API and site from source. You need Go 1.26, [Bun](https://bun.sh/) and Docker. From the repository root:

```sh
cp .env.example .env
docker compose up -d            # PostgreSQL on :5442
cd api && go run ./cmd/sill user create --email you@example.com --name "You" --role administrator
cd api && go run ./cmd/server   # migrations, API, jobs and the public front door
cd web && bun install && set -a && . ../.env && set +a && bun run dev
```

Run the server and the site in separate terminals. `sill user create` prints a `cms_...` API token once; keep it for the next steps.

## Publish a first post

Store the token in a shell variable:

```sh
TOKEN=cms_...
```

Create a post. A new entry always starts as a draft, and the response carries its `id` under `data`:

```sh
curl -s -X POST http://localhost:8795/api/v1/admin/entries \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"type":"post","lang":"en","slug":"hello","title":"Hello"}'
```

Publish it with the `id` from that response:

```sh
curl -s -X POST http://localhost:8795/api/v1/admin/entries/<id>/status \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"published"}'
```

Publishing queues a debounced job that purges the affected cache tags, so the next visitor gets a fresh page. Check that the post is public through the front door's read API, which takes no token:

```sh
curl -s http://localhost:8080/api/public/v1/entries/post/en/hello
```

The [API reference](/reference/api/) covers updates, drafts, scheduling and revisions, and the [public API](/reference/public-api/) lists the read routes the site uses.

## Choose a theme

Pick a theme with `SITE_THEME` in `.env`. The default, and the fallback, is `starter`.

The AI usage policy defaults come from `SITE_AI_SEARCH`, `SITE_AI_INPUT` and `SITE_AI_TRAIN`. Each must be exactly `yes` or `no`; the API and the site refuse to start on any other value, such as `true`. Settings → Agents can override each one.

| Theme | For |
| --- | --- |
| `starter` | A clean blog or small site, and the reference for new themes |
| `business` | A company site with a hero, services and contact sections, plus a blog |

Templates resolve WordPress-style: a slug-specific file first, then a type-specific file, then the generic template. A theme overrides one page or archive with a file such as `page-about.astro`, without touching routes.

## Sign in to the admin app

The admin app is a React app in `admin/` of the Sill repository:

```sh
cd admin && bun install && bun run dev   # http://localhost:5173
```

People have no password until they use a reset link. Until the CMS can send mail, print one with the CLI:

```sh
cd api && go run ./cmd/sill user reset-link --admin-url http://localhost:5173 you@example.com
```

The link works once and expires after an hour.

## Next steps

- [Connect agents over MCP](/guides/mcp/) to edit content from Claude Code, Codex or another MCP client.
- [Hosting](/guides/hosting/) to choose where to run Sill in production.
