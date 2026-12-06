# Personal website (TSIS #01, Software Engineering, KBTU)

A static, three-language (Kazakh / Russian / English) personal website, built through a documented vibe-coding workflow and hosted on InfinityFree.

## Structure

```
build.mjs            static generator (no dependencies)
src/layout.html      shared page shell: header, navigation, language switch, footer
src/pages/index.html  one-page body (sections) with {{key}} placeholders
src/i18n/{kk,ru,en}.json   all text content, one file per language
src/assets/          CSS, JS, images (copied as is)
src/root/            files copied to the site root: index.html (language redirect), 404.html, .htaccess, robots.txt
dist/                build output (upload this folder's contents to htdocs/)
docs/                report sources: requirements, design, UML (Mermaid), tests, AI log
```

## Commands

```bash
node build.mjs            # build dist/, print warnings (missing keys, TODO text, unsafe URLs)
SITE_URL=https://<subdomain> node build.mjs --strict   # release build, exit 1 on any warning
node tests/check.mjs      # automated checks on dist/
npx --yes serve dist      # optional local preview
```

Requires Node.js 18+.

## Deploy (InfinityFree)

Live site: https://24b031632.freedev.app

1. `SITE_URL=https://24b031632.freedev.app node build.mjs --strict && node tests/check.mjs`
2. Upload the **contents** of `dist/` (including `.htaccess`) into `htdocs/` via the File Manager or FTP.
3. Open `https://<subdomain>/` and run the deployed-site checks in `docs/testing.md`.

## License

Code (build.mjs, layout, CSS, JS): MIT, see `LICENSE`.
Personal text and photos in `src/i18n/` and `src/assets/img/`: © Adilzhan Alzhanov, all rights reserved.
