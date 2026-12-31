---
title: Install with Docker
description: Run PostgreSQL, the Go API and front door, and the Astro renderer on your machine with Docker Compose.
---

Run the whole Sill stack in containers on your own machine: PostgreSQL, the Go API with the public front door, and the Astro renderer. To put Sill on a server behind TLS, follow [Deploy to a plain Docker host](/guides/deploy-docker/) instead.

## Prerequisites

- Docker with the compose plugin.
- A checkout of the [Sill repository](https://github.com/sillcms/sill).
- Go 1.26, needed to run the `sill` CLI that creates the first user. The server image contains only the server binary.

## Start the stack

From the repository root, copy the example environment file and start the `app` profile:

```sh
cp .env.example .env
docker compose --profile app up -d --build
docker compose ps
```

For one small server, [One container](/guides/one-container/) builds a single image that also contains PostgreSQL, the admin and the static-site build tools.

`.env.example` holds safe local values, including `APP_ENV=development`. Every setting is listed in [Configuration](/reference/configuration/).

## What runs

| Container | Runs | Port |
| --- | --- | --- |
| `postgres` | PostgreSQL 17 for content, users, redirects and River jobs | `127.0.0.1:5442` |
| `api` | One Go binary: migrations at startup, River jobs, the admin API and the public front door | admin API on `127.0.0.1:8795`, front door on `8080` |
| `web` | Astro server-mode renderer | `127.0.0.1:4321` |

Open the site at [http://localhost:8080](http://localhost:8080). Before any content exists, the front door answers with a CMS-generated `404` page, which still proves it reached the renderer.

## Create the first administrator

Run the CLI from the repository checkout. It reads `DATABASE_URL` from `.env`, which points at PostgreSQL on `localhost:5442`:

```sh
cd api && go run ./cmd/sill user create --email you@example.com --name "You" --role administrator
```

The command prints a `cms_...` API token once; only its hash is stored. Call the admin API on `:8795` with `Authorization: Bearer cms_...`.

## Next steps

- [First site](/start-here/first-site/) publishes a first post through the admin API.
- [API reference](/reference/api/) lists the admin routes, roles and tokens.
- [Backups](/guides/backups/) before you put real content in.
