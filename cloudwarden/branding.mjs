#!/usr/bin/env node
/**
 * Cloudwarden source branding overlay.
 * Run after checking out a Bitwarden web-v* source tag.
 */
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const replacements = [
  ["Bitwarden Web", "Cloudwarden Web"],
  ["Vaultwarden Web", "Cloudwarden Web"],
  ["Vaultwarden", "Cloudwarden"],
  ["Bitwarden&reg; Web Vault", "Cloudwarden Web Vault"],
  ["Bitwarden", "Cloudwarden"],
];

const files = [
  "apps/web/src/index.html",
  "apps/web/src/manifest.json",
  "apps/web/src/app/app.component.html",
  "apps/web/src/app/core/router.service.ts",
  "apps/web/src/app/layouts/frontend-layout.component.html",
  "apps/web/src/connectors/redirect.html",
  "apps/web/src/connectors/sso.html",
  "apps/web/src/connectors/duo-redirect.html",
  "apps/web/src/connectors/webauthn-fallback.html",
  "apps/web/src/connectors/webauthn-mobile.html",
  "apps/web/src/connectors/platform/proxy-cookie-redirect.html",
  "apps/web/src/404.html",
];

for (const relative of files) {
  try {
    const path = join(root, relative);
    let text = await readFile(path, "utf8");
    for (const [from, to] of replacements) text = text.split(from).join(to);
    await writeFile(path, text);
    console.log(`[branding] ${relative}`);
  } catch (error) {
    console.warn(`[branding] skip ${relative}: ${error.message}`);
  }
}

const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 80" role="img" aria-label="Cloudwarden">
  <defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#3b82f6"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>
  <path fill="url(#g)" d="M43 18c11 0 20 7 23 17h4c10 0 18 8 18 18s-8 18-18 18H22C11 71 3 63 3 52c0-10 8-18 18-18h1c4-9 12-16 21-16Z"/>
  <path fill="#fff" d="M25 52h29v6H25zm0-11h29v6H25zm0-11h18v6H25z"/>
  <text x="100" y="55" font-family="Inter, Arial, sans-serif" font-size="34" font-weight="700" fill="currentColor">Cloudwarden</text>
</svg>`;

for (const relative of ["apps/web/src/images/logo.svg", "apps/web/src/images/logo-white.svg"]) {
  await writeFile(join(root, relative), logo);
}
await mkdir(join(root, "apps/web/src/css"), { recursive: true });
await writeFile(
  join(root, "apps/web/src/css/vaultwarden.css"),
  "/* Cloudwarden web vault overrides */\n"
);
console.log("[branding] Cloudwarden logo applied");
