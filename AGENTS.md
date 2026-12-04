# Instructions for AI coding agents

## Scope
Static personal website for a KBTU student. Pages: home, about (education, subjects, activities, achievements, hobbies, plans), projects, contact + privacy. Three languages: kk, ru, en. No backend, no forms, no login, no cookies, no analytics, no third-party scripts or fonts.

## Commands
- Build: `node build.mjs`
- Release build: `SITE_URL=https://<subdomain> node build.mjs --strict` (0 warnings)
- Tests: `node tests/check.mjs` (all must pass)

## Conventions
- All visible text lives in `src/i18n/<lang>.json`. Never hard-code text in HTML. Every key must exist in all three languages (the build checks this).
- Page bodies in `src/pages/` use `{{key}}`, `{{#each list}}…{{.field}}…{{/each}}`, `{{#if .field}}…{{/if}}`. All values are HTML-escaped.
- Semantic HTML: one `<h1>` per page, sections with `aria-labelledby`, lists for lists.
- CSS: tokens in `:root`; mobile breakpoint 720px; respect `prefers-reduced-motion` and `prefers-color-scheme`.
- JS is progressive enhancement only: every page must work with JS disabled.
- External links: `https://` or `mailto:` only.

## Never
- Invent facts about the owner. If content is missing, leave `TODO` so the strict build fails.
- Publish phone numbers, home address, grades, ID numbers, documents, or photos of other people without permission.
- Add dependencies, CDNs or secrets.

## Acceptance criteria
See `docs/requirements.md` (AC-xx). A change is done when the strict build passes and the related tests in `docs/testing.md` pass.
