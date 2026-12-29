# Vipasyan website

Static Astro portfolio prepared for the existing GitHub repository `vipasyan/vipasyan-website` and its existing Cloudflare Pages project at `https://vipasyan.pages.dev/`. This repository initially contained only `LICENSE`; no previous website or contact form was present. The site in this commit is an honest **draft preview** until the owner supplies and approves public content, a professional email, and a Formspree endpoint.

## Content and design

The homepage has separate recruiter and project pathways, expandable skill groups and case studies, project filters when multiple categories exist, a five-step project process, a mobile menu, and a contact section. Publications, products, specific services, and external links stay hidden until verified entries are added. No CV, email address, external profile, work history, project result or publication is invented. The design uses an editorial layout, warm neutral backgrounds, dark text, restrained green accents and mobile spacing. Its illustration is CSS, with no external image request or misleading project imagery. Reduced-motion preferences disable the opening transition.

## Automated chat

The chat button appears on every page and responds immediately in the browser. Add approved entries to `src/content/chat.ts`: `question` is shown as a suggested question, `triggers` are phrases to match in typed messages, and `reply` is the exact response. Entries are checked in order, so put specific topics first. The chat uses its fallback when no entry matches. Messages are not stored or sent to a service, and the chat is clearly labeled as automated. Until reply entries are supplied, it only shows the welcome and fallback messages. All chat text is public and included in the site build; do not put private context or secrets in this file.

## Local development

Use Node.js 22.24.0 (see `.node-version`) and npm:

```bash
npm ci
npm run dev
```

For verification:

```bash
npm run check
npm run build
npm test
npm run preview
```

Astro builds plain HTML, CSS and a small contact script into `dist/`. `npm test` checks the generated pages, local links, anchors, sitemap and robots file. The build needs no server, database, API credential or Cloudflare token. The fonts are bundled locally. No analytics, advertising or tracking cookies are included.

## Existing Cloudflare Pages project

Do not create a new Pages project or repository. In **Cloudflare dashboard → Workers & Pages → vipasyan → Settings → Builds & deployments**, verify these settings for the existing Git connection:

| Setting | Required value |
| --- | --- |
| Git repository | `vipasyan/vipasyan-website` |
| Production branch | `main` |
| Root directory | `Portfolio` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js version | `22.24.0` from `.node-version` |

The dashboard settings could not be read from this repository. There is intentionally no Wrangler configuration file because adding one without comparing it to the current dashboard settings could override the existing project configuration. Cloudflare's [build configuration guide](https://developers.cloudflare.com/pages/configuration/build-configuration/) explains the build command and output directory. Its [build image guide](https://developers.cloudflare.com/pages/configuration/build-image/) documents `.node-version` support.

Work inside this `Portfolio/` directory for local development. A push to `develop` should create a Cloudflare preview deployment if preview builds are enabled. The production URL follows `main`, so it will not show these changes until they are merged into `main` and that branch deploys. The Cloudflare root-directory setting must be `Portfolio` for this layout.

After a push to `main`, check **Workers & Pages → vipasyan → Deployments** for the commit ID and successful production deployment. Then visit `https://vipasyan.pages.dev/` and verify the homepage, navigation, legal pages, assets and contact behaviour. A successful Git push alone does not establish a successful Cloudflare deployment. Cloudflare notes that a `*.pages.dev` 404 can mean the deployed output lacks a root `index.html`; this build generates `dist/index.html`. [Cloudflare static site guide](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)

## Edit approved information

**All public profile data and the form ID are in `src/content/site.ts`.** Search for `TODO`. Empty optional arrays and links stay hidden. The only academic fact supplied so far is master's studies at Paderborn University. The current headline and descriptions are draft copy, not verified claims. Do not add a job title, achievement, publication, project outcome, client logo or external link until approved for publication.

### Add approved content

Edit `src/content/site.ts` and keep the field names shown below. Replace every bracketed value with information approved for the public site. Bracketed values are examples for this README only; do not leave them in the content file. The editor will check the required fields and allowed project categories/statuses with `npm run check`.

| Content | Where to edit | Required shape or rule |
| --- | --- | --- |
| Name, role, introduction | `name`, `role`, `intro`, `summary`, `about` | Use only approved public wording. `publicationApproved` stays `false` until launch review. |
| Education | `education` | Set `institution`, `degree`, `field`, `period`, `project`, `thesis`, `research`. Empty project/thesis/research details remain hidden. |
| Experience | `experience` | Add `{ organization, role, period, description, outcomes: [] }` for each verified role. |
| Skills | `skills` | Add `{ group, detail, items: [], evidenceIds: [] }`. Use groups such as development, cloud, infrastructure, data or AI only where accurate. `evidenceIds` refer to project `id` values. |
| Services | `services` | Add `{ title, description, relatedProjectIds: [] }` only for confirmed individual offerings. |
| Projects | `projects` | Add a unique URL-safe `id`, `title`, `category`, `status`, `problem`, `role`, `technologies`, `implementation`, `outcome`. Optional `demoUrl` and `repositoryUrl` must be public. Categories: `Web`, `Android`, `Research`, `Infrastructure`, `Data & AI`, `Other`. Status: `Completed`, `Prototype`, `In progress`. Filters appear when at least two categories are present. |
| Publications | `publications` | Add `{ title, authors, date, url }` only after citation and public URL verification. |
| Apps | `products` | Add `{ title, status, description, url? }`; use an accurate status and a public URL when available. |
| CV | `cvUrl` | Review the PDF and its metadata, place the public-safe file in `public/`, then set `cvUrl` to `/filename.pdf`. Keep drafts out of Git. |
| External profiles | `links.github`, `links.linkedin`, `links.youtube` | Use exact approved HTTPS URLs. Empty strings hide links. Add app-store profiles to an approved app entry. |
| Contact | `email`, `form.id` | Set the approved public email and only the public Formspree form ID. Never add passwords or API tokens. The form remains disabled until `form.id` is set. |

The form preserves the existing name, email, enquiry type, organization and message fields. Freelance enquiries reveal optional project type and desired timeline fields. Test real delivery before setting `form.deliveryVerified: true`.

The current site shows a draft notice and uses `noindex, nofollow` and a restrictive robots file while `publicationApproved` is `false`. Its contact panel says setup is required, because no Formspree form ID or approved email has been supplied. It cannot receive messages yet. The privacy and Impressum pages are drafts that need the operator's real details and legal review. Do not set `publicationApproved: true` until the checklist below is complete.

### Contact setup and real test

1. Create a form in your own [Formspree](https://formspree.io/) account, verify its destination mailbox, and put only its public form ID in `siteContent.form.id`. Set an approved professional address in `siteContent.email`. Never commit an email password, SMTP credential, API key or private token.
2. Keep the provider's spam protection enabled. The site also includes an `_gotcha` honeypot. Review the CAPTCHA setting and the privacy notice before activation.
3. Use a local web server or the deployed site to submit a real test. Confirm the page's success state, the entry in Formspree, and delivery to the intended inbox. Test required fields, an unavailable service, and the fallback email link. Only then set `form.deliveryVerified: true`.

The Formspree free tier currently starts at [50 submissions per month](https://help.formspree.io/articles/account-management/account-limits). The form integration has been checked with a mocked endpoint, but **no real email delivery has been verified**.

### Publication checklist

- Replace the placeholder name, role, introduction, availability statement, about copy and skill examples with approved content.
- Add at least one approved case study and approved academic project, thesis and research descriptions. Leave publications and products empty unless their details are verified.
- Add only approved public social links. Add a CV to `public/` only after reviewing its contents and metadata. Keep draft CVs and unpublished documents under ignored local directories such as `private/` or `drafts/`.
- Add an approved professional contact email and Formspree form ID; verify a real message reaches the configured inbox.
- Complete and review `src/pages/privacy.astro`, `src/pages/impressum.astro` and the legal fields in `src/content/site.ts` for the operator's actual jurisdiction, address, contact method, GDPR basis and retention. Confirm Formspree settings and the notice date. If an identifier is not applicable, record that decision after review.
- Check the site on a phone, tablet and desktop, including keyboard navigation and the real contact flow.
- Run `npm run launch:check`. Set `publicationApproved: true` only after completing the above. That removes the preview indexing block. Rebuild and recheck before pushing a public launch.

If the operator is based in Germany, [IHK Koblenz's § 5 DDG guidance](https://www.ihk.de/koblenz/unternehmensservice/recht/rechtsauskuenfte-von-a-z/it-recht/merkblatt-impressum-3462798) identifies information typically required in an Impressum. The draft page is not a claim of legal compliance.

## Git hygiene

Commit source, public assets, `package.json`, `package-lock.json`, configuration, scripts and this documentation. The `.gitignore` excludes dependencies, generated output, caches, logs, local environment files, credentials, editor files and private drafts. An ignore rule does not remove a file already tracked by Git; inspect `git ls-files` before adding sensitive material. Never use `git add .` for this repository. Review explicit paths and the staged diff before committing.

The original GPL-3.0 `LICENSE` is retained. A future domain can be configured later by setting `SITE_URL` at build time after ownership is confirmed; no custom domain is assumed here.
