# Vipasyan website

The website lives in [`Portfolio/`](Portfolio/). The repository root contains Git metadata, ignore rules, this overview and the existing GPL-3.0 license.

## Local checks

From `Portfolio/`, use Node.js 22.24.0 and run:

```bash
npm ci
npm run check
npm run build
npm test
```

Astro produces the static site in `Portfolio/dist/`. The source, public assets, editable content and contact configuration are all under `Portfolio/`. See the [portfolio README](Portfolio/README.md) for content and form setup.

## Existing Cloudflare Pages project

Keep the existing Git connection and Pages project. In **Workers & Pages → vipasyan → Settings → Builds & deployments**, set the root directory to `Portfolio`, the build command to `npm run build`, and the output directory to `dist` (relative to `Portfolio`). Confirm the production branch in the dashboard before expecting a public update; the prior deployment information showed `main`. A push to `develop` is intended for a preview deployment.

The current site is a marked draft. The contact form has no configured endpoint or approved email, and the legal pages need review. A successful build or push does not establish that email delivery or a Cloudflare deployment succeeded.
