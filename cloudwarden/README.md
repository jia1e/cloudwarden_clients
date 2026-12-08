# Cloudwarden Web Vault source

This repository is a fork of `bitwarden/clients`. Production builds use an official
`web-v<version>` source tag plus the Vaultwarden compatibility changes as a reference,
then apply the Cloudwarden branding overlay in `branding.mjs`.

Build artifacts are published as:

```text
cloudwarden_web_v<version>.tar.gz
```

The archive contains `web-vault/` and excludes source maps.
