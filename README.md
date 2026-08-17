# .github-private-template

A **GitHub organization meta-repository template** from [@open-templates](https://github.com/open-templates). Scaffold a private [`.github-private`](https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/customizing-your-organizations-profile) repo with a member-only org profile, template catalog starter, Dependabot, CODEOWNERS, and issue/PR scaffolding.

Pair with a public [`.github-template`](https://github.com/open-templates/.github-template) repo for your visitor-facing org profile.

## Quick start

1. **Use this template** on GitHub inside your organization (repo name must be `.github-private`).
2. Clone and personalize from [`templates/`](templates/):

```bash
git clone https://github.com/open-templates/.github-private-template.git
cd .github-private-template
./scripts/init-from-template.sh
```

The hosted repo keeps **@open-templates** branding in root markdown until you run init. See [docs/init-from-template.md](docs/init-from-template.md).

### What you get after init

| Path | Role |
|------|------|
| `profile/README.md` | Member-only org profile (template catalog) |
| `README.md` / `INSTRUCTIONS.md` | Meta-repo governance for your org |
| `.github/dependabot.yml` | Dependency update PRs |
| `.github/CODEOWNERS` | Review ownership |

Workflow and issue template reference: **[docs/README.md](docs/README.md)** · [INSTRUCTIONS.md](INSTRUCTIONS.md) · [index.md](index.md)

## Reference implementation

The [open-templates/.github-private](https://github.com/open-templates/.github-private) repository is the live member catalog for [@open-templates](https://github.com/open-templates). Use it as inspiration after init.

## License

MIT — see [LICENSE](LICENSE).

---

## Repository documents

**README** | [INSTRUCTIONS](INSTRUCTIONS.md) | [CHANGELOG](CHANGELOG.md) | [CONTRIBUTING](CONTRIBUTING.md) | [SECURITY](SECURITY.md) | [CODE_OF_CONDUCT](CODE_OF_CONDUCT.md)
