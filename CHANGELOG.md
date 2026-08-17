# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-08-17

### Added

- **`.github-private-template`** — private GitHub organization meta-repository scaffold for the special [`.github-private`](https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/customizing-your-organizations-profile) repo (org members only).
- **`profile/README.md`** — placeholder member org homepage with **Repositories** table and **Maintainers** sync table; init copies [`templates/profile/README.md`](templates/profile/README.md) with org placeholders.
- **Repositories table** — optional **Docs** column for member-facing README / INSTRUCTIONS links.
- **Two-layer model** — hosted root keeps `@open-templates` branding; adopter files live under `templates/`.
- **Init wizard** — `./scripts/init-from-template.sh` with `fixedRepoName: .github-private`, org profile flags, and post-init script cleanup.
- **`specs/features/`** — purpose, init workflow, org profile, GitHub automation.
- **[docs/init-from-template.md](docs/init-from-template.md)** and [index.md](index.md) for adopters and agents.
- **Shared repository scaffolding** — Dependabot, CODEOWNERS placeholders, issue templates, PR template, and standard markdown docs via `@open-templates/specs`.
- **Pairing note** with [`.github-template`](https://github.com/open-templates/.github-template) for the public visitor-facing org profile.

---

## Repository documents

[README](README.md) | [INSTRUCTIONS](INSTRUCTIONS.md) | **CHANGELOG** | [CONTRIBUTING](CONTRIBUTING.md) | [SECURITY](SECURITY.md) | [CODE_OF_CONDUCT](CODE_OF_CONDUCT.md)
