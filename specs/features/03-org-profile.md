---
type: Feature
title: Organization profile
description: Member-only profile README vs public .github profile.
tags: [github, organization, profile]
timestamp: 2026-08-17T00:00:00Z
---

# Organization profile

GitHub renders **two** organization profile READMEs:

| Repository | Audience | File |
|------------|----------|------|
| `org/.github` | Public visitors | `profile/README.md` |
| `org/.github-private` | Signed-in org members | `profile/README.md` |

This template scaffolds the **member** profile at `profile/README.md`.

## Hosted template vs adopter copy

| Path | When |
|------|------|
| **Root** `profile/README.md` | Placeholder demo on the hosted template repo (not the live org catalog) |
| **`templates/profile/README.md`** | Placeholder copied to `profile/README.md` when adopters run init |

After init, edit **`profile/README.md`** in the adopter org repo to list templates. Keep public and member catalogs aligned; use `.github-private` for maintainer tables and internal doc links only.

Preview: push to `main`, sign in as a member, open `https://github.com/your-org`.
