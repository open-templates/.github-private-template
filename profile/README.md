<div align="center">

# open-templates

**Members-only org profile** — template catalog and maintainer notes for the team.

[Public org profile](https://github.com/open-templates) · [All repositories](https://github.com/orgs/open-templates/repositories) · [Contributing](https://github.com/open-templates/.github/blob/main/CONTRIBUTING.md)

</div>

---

> You are viewing the **logged-in member** profile ([`.github-private`](https://github.com/open-templates/.github-private)). Visitors see the [public catalog](https://github.com/open-templates/.github/blob/main/profile/README.md) from [`.github`](https://github.com/open-templates/.github).

---

## How to use templates

1. Pick a **standalone** template below, or a **fullstack pack** (frontend + one backend).
2. **Use this template** on the repo page, or clone and customize.
3. Follow each repository’s `README.md` and `INSTRUCTIONS.md`.

More templates are coming — update **both** org profile READMEs when you add one (see [Maintainers](#maintainers)).

---

## Standalone templates

### Repository templates

| Template | Summary | Docs |
|----------|---------|------|
| [**github-repo-template**](https://github.com/open-templates/github-repo-template) | Stack-agnostic repo shell — docs, Dependabot, CODEOWNERS, issue & PR templates | [README](https://github.com/open-templates/github-repo-template/blob/main/README.md) · [INSTRUCTIONS](https://github.com/open-templates/github-repo-template/blob/main/INSTRUCTIONS.md) |

### Package templates

| Template | Summary | Docs |
|----------|---------|------|
| [**npm-package-template**](https://github.com/open-templates/npm-package-template) | TypeScript npm package — tsup, Vitest, ESLint, publish & CodeQL workflows | [README](https://github.com/open-templates/npm-package-template/blob/main/README.md) |

---

## Fullstack packs

Frontend + backend templates wired to the same auth and API contracts. **Pick any frontend and any backend stack** in a pack; the API surface is the same.

### Supabase Auth Pack

| Role | Template | Stack | Summary | Docs |
|------|----------|-------|---------|------|
| Frontend | [**react-supabase-auth-template**](https://github.com/open-templates/react-supabase-auth-template) | React | OAuth, protected routes, `/health` + `/me` | [README](https://github.com/open-templates/react-supabase-auth-template/blob/main/README.md) · [Specs](https://github.com/open-templates/react-supabase-auth-template/blob/main/index.md) |
| Frontend | [**vue-supabase-auth-template**](https://github.com/open-templates/vue-supabase-auth-template) | Vue | Same contract — Vue 3 + vue-router | [README](https://github.com/open-templates/vue-supabase-auth-template/blob/main/README.md) · [Specs](https://github.com/open-templates/vue-supabase-auth-template/blob/main/index.md) |
| Frontend | [**svelte-supabase-auth-template**](https://github.com/open-templates/svelte-supabase-auth-template) | Svelte | Same contract — Svelte 5 SPA | [README](https://github.com/open-templates/svelte-supabase-auth-template/blob/main/README.md) · [Specs](https://github.com/open-templates/svelte-supabase-auth-template/blob/main/index.md) |
| Frontend | [**astro-supabase-auth-template**](https://github.com/open-templates/astro-supabase-auth-template) | Astro | Same contract — Astro 7 + Vue SPA | [README](https://github.com/open-templates/astro-supabase-auth-template/blob/main/README.md) · [Specs](https://github.com/open-templates/astro-supabase-auth-template/blob/main/index.md) |
| Backend | [**cf-hono-supabase-api-template**](https://github.com/open-templates/cf-hono-supabase-api-template) | Hono | `GET /health`, JWT `GET /me` | [README](https://github.com/open-templates/cf-hono-supabase-api-template/blob/main/README.md) · [Specs](https://github.com/open-templates/cf-hono-supabase-api-template/blob/main/index.md) |
| Backend | [**cf-fastapi-supabase-api-template**](https://github.com/open-templates/cf-fastapi-supabase-api-template) | FastAPI | Same contract — Python workers-py | [README](https://github.com/open-templates/cf-fastapi-supabase-api-template/blob/main/README.md) · [Specs](https://github.com/open-templates/cf-fastapi-supabase-api-template/blob/main/index.md) |
| Backend | [**cf-rust-supabase-api-template**](https://github.com/open-templates/cf-rust-supabase-api-template) | Rust | Same contract — workers-rs | [README](https://github.com/open-templates/cf-rust-supabase-api-template/blob/main/README.md) · [Specs](https://github.com/open-templates/cf-rust-supabase-api-template/blob/main/index.md) |

### AI Chat Pack

| Role | Template | Stack | Summary | Docs |
|------|----------|-------|---------|------|
| Frontend | [**react-supabase-auth-ai-chat-template**](https://github.com/open-templates/react-supabase-auth-ai-chat-template) | React | AI chat UI — threads, markdown, `POST /chat` | [README](https://github.com/open-templates/react-supabase-auth-ai-chat-template/blob/main/README.md) · [Specs](https://github.com/open-templates/react-supabase-auth-ai-chat-template/blob/main/index.md) |
| Frontend | [**vue-supabase-auth-ai-chat-template**](https://github.com/open-templates/vue-supabase-auth-ai-chat-template) | Vue | Same API — Vue chat SPA | [README](https://github.com/open-templates/vue-supabase-auth-ai-chat-template/blob/main/README.md) · [Specs](https://github.com/open-templates/vue-supabase-auth-ai-chat-template/blob/main/index.md) |
| Frontend | [**svelte-supabase-auth-ai-chat-template**](https://github.com/open-templates/svelte-supabase-auth-ai-chat-template) | Svelte | Same API — Svelte chat SPA | [README](https://github.com/open-templates/svelte-supabase-auth-ai-chat-template/blob/main/README.md) · [Specs](https://github.com/open-templates/svelte-supabase-auth-ai-chat-template/blob/main/index.md) |
| Frontend | [**astro-supabase-auth-ai-chat-template**](https://github.com/open-templates/astro-supabase-auth-ai-chat-template) | Astro | Same API — Astro 7 + Vue chat | [README](https://github.com/open-templates/astro-supabase-auth-ai-chat-template/blob/main/README.md) · [Specs](https://github.com/open-templates/astro-supabase-auth-ai-chat-template/blob/main/index.md) |
| Backend | [**cf-hono-supabase-gemini-api-template**](https://github.com/open-templates/cf-hono-supabase-gemini-api-template) | Hono | `/health`, `/me`, `/chat` + Gemini | [README](https://github.com/open-templates/cf-hono-supabase-gemini-api-template/blob/main/README.md) · [Specs](https://github.com/open-templates/cf-hono-supabase-gemini-api-template/blob/main/index.md) |
| Backend | [**cf-fastapi-supabase-gemini-api-template**](https://github.com/open-templates/cf-fastapi-supabase-gemini-api-template) | FastAPI | Same contract — httpx Gemini client | [README](https://github.com/open-templates/cf-fastapi-supabase-gemini-api-template/blob/main/README.md) · [Specs](https://github.com/open-templates/cf-fastapi-supabase-gemini-api-template/blob/main/index.md) |
| Backend | [**cf-rust-supabase-gemini-api-template**](https://github.com/open-templates/cf-rust-supabase-gemini-api-template) | Rust | Same contract — Gemini REST | [README](https://github.com/open-templates/cf-rust-supabase-gemini-api-template/blob/main/README.md) · [Specs](https://github.com/open-templates/cf-rust-supabase-gemini-api-template/blob/main/index.md) |

---

## Template map

```text
open-templates/
├── Standalone
│   ├── github-repo-template
│   └── npm-package-template
└── Fullstack Packs
    ├── Supabase Auth Pack
    │   ├── frontend: react | vue | svelte | astro-supabase-auth-template
    │   └── backend: hono | fastapi | rust
    └── AI Chat Pack
        ├── frontend: react | vue | svelte | astro-supabase-auth-ai-chat-template
        └── backend: hono | fastapi | rust
```

---

## Maintainers

| Task | Where |
|------|--------|
| Edit **public** org homepage (visitors) | [`.github/profile/README.md`](https://github.com/open-templates/.github/blob/main/profile/README.md) |
| Edit **member** org homepage (this page) | [`.github-private/profile/README.md`](https://github.com/open-templates/.github-private/blob/main/profile/README.md) |
| Meta-repo process | [`.github-private/INSTRUCTIONS.md`](https://github.com/open-templates/.github-private/blob/main/INSTRUCTIONS.md) |
| Public meta-repo mirror | [`.github/INSTRUCTIONS.md`](https://github.com/open-templates/.github/blob/main/INSTRUCTIONS.md) |
| Workspace sync scripts | [`specs/scripts/sync-shared.mjs`](https://github.com/open-templates/specs/blob/main/scripts/sync-shared.mjs), [`sync-skills.mjs`](https://github.com/open-templates/specs/blob/main/scripts/sync-skills.mjs) |

**When adding a template:** update the category table in **both** profile READMEs, register in sync scripts, sync [`.github/README.md`](https://github.com/open-templates/.github/blob/main/README.md) and [`.github-private/README.md`](https://github.com/open-templates/.github-private/blob/main/README.md), and record changes in both CHANGELOGs.

**Member-only content** (this file) may include maintainer tables and doc deep-links. Keep the [public profile](https://github.com/open-templates/.github/blob/main/profile/README.md) concise for external visitors.

---

<div align="center">

<sub>MIT · <a href="https://github.com/open-templates">@open-templates</a></sub>

</div>
