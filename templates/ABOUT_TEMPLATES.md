# About this folder

Adopter files with `owner-username`, `owner-display-name`, and `author-github-login` placeholders.

Placeholders in `templates/profile/README.md`: `owner-username`, `owner-display-name`, `org-tagline` (replaced by `./scripts/init-from-template.sh`).

## Org profile (`profile/README.md`)

The file **`templates/profile/README.md`** is the main deliverable: GitHub renders it as the **member-only** organization profile when org members visit `github.com/your-org` while signed in. Init copies it to **`profile/README.md`** at the repo root.

On this hosted template repo, root **`profile/README.md`** is a placeholder demo; edit **`templates/profile/README.md`** to change what adopters receive.

| File here | Destination |
|-----------|-------------|
| **`profile/README.md`** | **`profile/README.md`** (org homepage for members) |
| `README.md` | `README.md` |
| `INSTRUCTIONS.md` | `INSTRUCTIONS.md` |
| `LICENSE` | `LICENSE` |
| `CHANGELOG.md` | `CHANGELOG.md` |
| `CONTRIBUTING.md` | `CONTRIBUTING.md` |
| `SECURITY.md` | `SECURITY.md` |
| `CODE_OF_CONDUCT.md` | `CODE_OF_CONDUCT.md` |
| `gitignore` | `.gitignore` |
| `dependabot.yml` | `.github/dependabot.yml` |
| `CODEOWNERS` | `.github/CODEOWNERS` |

The repository **must** be named `.github-private` in your GitHub organization. Root files keep [@open-templates](https://github.com/open-templates) branding until init runs.

Optional: pair with [`.github-template`](https://github.com/open-templates/.github-template) for the public visitor-facing org profile.

See [docs/init-from-template.md](../docs/init-from-template.md).
