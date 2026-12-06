# T4. Vibe-coded implementation

**Tool:** Claude (Anthropic), model Claude Opus 5.5, in a Claude project thread with access to a working folder, a shell, a headless browser and, later, my GitHub repository.

## Initial prompt and first usable output
- **Exact initial prompt:** "Привет / Вот вообще в целом проект / и всё что мне нужно сделать" + the TSIS #01 PDF (Exchange 1 in 03_AI_Evidence).
- **First usable output:** commit `72f7816` "Initial scaffold: static 3-language site generator, layout, pages, docs drafts". It contained the generator, the page shell, four page templates with TODO content, CSS, JS, README, AGENTS.md and draft requirements and design.

## Repository
<https://github.com/adjansxzd/personal-website>

```
build.mjs                 static generator (≈90 lines, no dependencies)
src/layout.html           shared shell: skip link, header, nav, language switch, footer
src/pages/index.html      one scrolling page with sections (template)
src/i18n/{kk,ru,en}.json  all text, one file per language (content separate from presentation)
src/assets/css/style.css  design tokens, responsive layout, dark mode, reduced motion
src/assets/js/            js-flag.js (theme/JS flag), main.js (theme switch, menu, scroll spy, language memory, reveal), project-anim.js (F1 and football animations in project cards), lang-redirect.js
src/assets/img/           favicon.svg, portrait.jpg
src/root/                 index.html (language redirect), 404.html, .htaccess, robots.txt
tests/check.mjs           18 automated checks on dist/
docs/                     report sources, Mermaid diagrams, screenshots
README.md, AGENTS.md, LICENSE (MIT for code)
```

## Commit history (meaningful commits)
| Commit | Message |
|---|---|
| 72f7816 | Initial scaffold: static 3-language site generator, layout, pages, docs drafts |
| 2ecf3fe | Add owner content in kk/ru/en, learning portfolio, hero network animation |
| 4a624ba | Add contacts, achievements, completed subjects; automated checks; favicon and hreflang fixes; T2 and T6 docs |
| 8a619c4 | Set copyright holder in LICENSE and README |
| 51e8bbb | Document release URL and build command |
| 21ee887 | Record deployed-site test results and launch screenshots; add HSTS header |
| 310f2a0 | Apply code review fixes: early js flag, cached canvas colour, brace escaping; document review and AI log |
| 1ba23a0 | Correct evidence wording in review R-01 |
| 9f88fd5 | Add implementation, launch, AI evidence and reflection documents; report screenshots |
| 8f0f41a | Record browser-driven manual tests; export Mermaid sources; resolve report placeholders |
| 2013d5d | Single-page layout with sticky section navigation, scroll spy, light/dark theme toggle, ML projects, photo slot |
| ec6c991 | Update requirements, design and UML for single-page layout and theme switch |
| 178bea4 | Replace network animation with race-track animation (own concept, F1 project theme) |
| 8d47d0c | Add portrait photo (cropped, metadata stripped) and GitHub contact link |
| 672b673 | Add football trophy achievement; update test results, defects and traceability for final build |
| 554b947 | Remove duplicated intro text; record user test; add exchange 7 and overall evaluation to AI evidence |
| (final) | Final report and evidence; tag v1.0 |

## Inspection of generated files
- **Dependencies:** none at runtime or build time (Node.js standard library only). No CDN, no fonts, no packages to remove.
- **Placeholder text:** the strict build fails while any `TODO` remains; test AT-11 also checks for "lorem ipsum" and example.com.
- **Fabricated claims:** checked every statement against my own answers. Olympiads are stated as participation only; course descriptions are limited to standard syllabus topics.
- **Secrets:** none. FTP and hosting passwords are never stored in the repository; `.gitignore` excludes `.env`.
- **Unused code:** the first client-side translation attempt was removed before the first commit when the architecture changed to build-time generation (DD-01).
