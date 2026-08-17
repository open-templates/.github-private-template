# Instructions — owner-display-name `.github-private`

Guide for maintainers and coding agents working on the **private organization meta-repository** (`owner-username/.github-private`).

## What this repository is

| Path | Role |
|------|------|
| [`profile/README.md`](profile/README.md) | **Member org profile** — catalog shown on [github.com/owner-username](https://github.com/owner-username) when logged in as an org member |
| [`README.md`](README.md) | Landing page when browsing this repo |
| [`INSTRUCTIONS.md`](INSTRUCTIONS.md) | This file |
| [`CHANGELOG.md`](CHANGELOG.md) | Notable changes to this meta-repo |
| [`docs/`](docs/README.md) | Workflows and GitHub UI files **in this repo** |

### Public vs private org profiles

GitHub shows **two** organization profile READMEs:

| Repository | Who sees it |
|------------|-------------|
| [owner-username/.github](https://github.com/owner-username/.github) → `profile/README.md` | **Everyone** (public visitors) |
| [owner-username/.github-private](https://github.com/owner-username/.github-private) → `profile/README.md` | **Org members only** (when signed in) |

Keep the **template catalog** aligned in both files. Use **`.github-private`** for member-only extras (maintainer tables, deep doc links, internal process).

---

## Template categories

| Category | Purpose | Example |
|----------|---------|---------|
| **Repository templates** | Empty repo shells | `github-repo-template` |
| **Package templates** | Publishable libraries | `npm-package-template` |
| **Frontend templates** | Client apps | Your SPA templates |
| **Backend templates** | APIs and workers | Your API templates |

Call out **bundles** in both profiles when templates are designed to pair (e.g. auth frontend + API).

---

## Adding a new template to the org index

1. **Publish** the template under `owner-username`.
2. **Choose a category** (repo, package, frontend, backend).
3. **Update both profile READMEs:**
   - [`.github/profile/README.md`](https://github.com/owner-username/.github/blob/main/profile/README.md) — public one-line summary
   - [`.github-private/profile/README.md`](profile/README.md) — same row + optional **Docs** column links for members
4. **Sync both meta-repo READMEs** (`.github` and `.github-private` quick-reference tables).
5. **CHANGELOG** — entry in [`.github/CHANGELOG.md`](https://github.com/owner-username/.github/blob/main/CHANGELOG.md) and [`.github-private/CHANGELOG.md`](CHANGELOG.md).
6. **INSTRUCTIONS** — update category tables in both meta-repos if process changes.

Do not put secrets, internal URLs, or private infrastructure details in the **public** `.github/profile/README.md`.

---

## Editing the member profile README

[`profile/README.md`](profile/README.md) can include everything the public profile has, plus:

- Maintainer section and sync checklist
- Per-template doc links (`README`, `INSTRUCTIONS`, `specs/`)
- Pointers to both meta-repos

Preview: push to `main`, sign in as a member, open [github.com/owner-username](https://github.com/owner-username).

---

## Automation in this repo

| Asset | Role |
|-------|------|
| `.github/dependabot.yml` | Dependency update PRs |
| `.github/workflows/dependabot-signature.yml` | `Co-authored-by` on Dependabot commits |
| `.github/CODEOWNERS` | Review ownership |

Details: [docs/README.md](docs/README.md).

---

## Agent checklist

1. Read [`profile/README.md`](profile/README.md) and [`.github/profile/README.md`](https://github.com/owner-username/.github/blob/main/profile/README.md).
2. Determine if the change is **public**, **member-only**, or **both**.
3. Update catalog tables in both profiles when templates change.
4. Append CHANGELOG in the repo you edited (both if catalog-wide).
5. Never expose member-only operational detail on the public profile.

---

## Repository documents

[README](README.md) | **INSTRUCTIONS** | [CHANGELOG](CHANGELOG.md) | [CONTRIBUTING](CONTRIBUTING.md) | [SECURITY](SECURITY.md) | [CODE_OF_CONDUCT](CODE_OF_CONDUCT.md)
