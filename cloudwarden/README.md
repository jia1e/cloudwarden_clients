# Cloudwarden Web Vault source

Fork of `bitwarden/clients`. Production builds are based on official
`web-v<version>` tags, with Cloudwarden source modifications maintained on
`cloudwarden/dev`.

## Branch model

```text
cloudwarden/dev      default branch: upstream tag + Cloudwarden patches
cloudwarden-web-v*   immutable release tags
```

Do not follow upstream `main` for production. Rebase only `cloudwarden/dev`;
release tags must never be moved.

## Sync upstream

```bash
git fetch upstream --tags
git switch cloudwarden/dev
git rebase upstream/web-v2026.11.1
# resolve conflicts, build and test
git push --force-with-lease origin cloudwarden/dev
```

Then create a new immutable release tag, e.g.:

```bash
git tag -s cloudwarden-web-v2026.11.1-2 -m "Cloudwarden Web 2026.11.1 rev 2"
git push origin cloudwarden-web-v2026.11.1-2
```

The tag push runs `.github/workflows/cloudwarden-web.yml`, which builds the
self-hosted Web Vault, removes `*.map`, and publishes:

```text
cloudwarden_web_v<version>.tar.gz
cloudwarden_web_v<version>.tar.gz.sha256
```

Cloudwarden's deploy workflow downloads a pinned release tag and overlays it
onto `web/`.

## Branding

`branding.mjs` is the reference source-level branding overlay. It changes
titles, footer/disclaimer, alt text and logo assets. Compatibility changes
must be committed directly on `cloudwarden/dev`; do not apply Vaultwarden
diffs at build time.
