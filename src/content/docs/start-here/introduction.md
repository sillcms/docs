---
title: Introduction
description: What Sill is, how it serves pages and what it can do today.
---

Sill is a self-hosted, open-source CMS in the spirit of WordPress, rebuilt as one Go binary and an Astro front end. Publishing refreshes only the pages that changed, so there is no rebuild. No plugin code runs between visitors and the database.

:::caution
Sill is early and not ready for production. The API, the front door, the public site and the core of the admin app work end to end and are covered by tests, but the API can still change without notice. The project was called Go CMS until December 2026.
:::

## Why Sill

- **No rebuilds on publish.** The Go binary is the public front door, with a built-in page cache. Every page carries cache tags, and a publish purges only the tags it touched. Cached pages keep serving if the renderer is down.
- **A small attack surface.** The Astro renderer and the admin API are not reachable from the internet. The front door serves only `GET` and `HEAD`, except the OAuth endpoints agents sign in with (`POST /oauth/authorize` and `/oauth/token`), which it forwards to the API. The renderer holds a read-only token, so a flaw in a theme cannot change content. Every admin call checks the caller's role and capabilities.
- **Structured content, not serialized HTML.** Entry bodies are [Portable Text](https://www.portabletext.org/), structured JSON that becomes HTML only when a page renders.
- **Languages in the core.** Every entry has a language and a translation group. URLs get a language prefix, pages get `hreflang` links, sitemaps and RSS feeds are split per language, and an editor sees which translations are out of date.
- **Built for agents.** An [MCP server](/guides/mcp/) exposes the content tools to Claude Code, Codex and other clients, authenticated with a per-user API token. Agents can also sign in to the admin API with OAuth 2.1 and PKCE, scoped to CMS capabilities.
- **Self-hosted, on any host.** Sill is free software that you run on your own server. There is no hosted Sill service and no paid plan. It needs PostgreSQL and a container host; see [Hosting](/guides/hosting/).

## How it works

```text
visitor ──▶ Go front door :8080 ──(cache miss)──▶ Astro renderer :4321 (private)
              │ redirects, page cache,                │ reads the public API
              │ stale-if-error, media                 ▼
              │                                  Go API :8795 (private)
              │◀──── purge by tag (LISTEN/NOTIFY) ────┤ admin and public JSON, MCP
                                                      ▼
                                                 PostgreSQL + River jobs
```

1. An editor saves or publishes through the admin app, the API or MCP.
2. In the same database transaction, the API records which cache tags the change affects (`entry:<id>`, `list:post:en`, and so on) and queues one debounced job.
3. In live mode the job purges those tags from the page cache on every API instance. In static mode it rebuilds the site. Either mode can also call a webhook for an external export or a CDN.
4. The next visitor to an affected page gets a fresh render; every other page stays cached.

[Caching and publishing](/guides/caching-and-publishing/) covers the front door, cache tags and publishers in detail.

## Next steps

- [Install with Docker](/start-here/install-with-docker/) to run the whole stack on your machine.
- [First site](/start-here/first-site/) to create an administrator and publish a first post.
- [Configuration](/reference/configuration/) for every environment variable.
