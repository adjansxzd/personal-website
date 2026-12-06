# T3. Software design

Editable Mermaid sources: `docs/uml/sitemap.mmd`, `docs/uml/component-diagram.mmd` (component diagram), `docs/uml/sequence-language-switch.mmd` (sequence diagram).

## Sitemap
```mermaid
graph TD
  R["/ (language redirect)"] --> KK["/kk/index.html"]
  R --> RU["/ru/index.html"]
  R --> EN["/en/index.html"]
  RU --> S1["#top — About (intro, photo, now)"]
  RU --> S2["#education"]
  RU --> S3["#learning — subjects"]
  RU --> S4["#beyond — activities, achievements, hobbies"]
  RU --> S5["#projects"]
  RU --> S6["#plans"]
  RU --> S7["#contact + #privacy"]
  X["/404.html (trilingual)"]
```
`/kk/` and `/en/` have the same sections. *Iteration 1 had four separate pages (Home, About, Projects, Contact); iteration 2 merged them into one scrolling page (DD-05).*

## Wireframes (low fidelity)
Desktop (≥ 721 px), sticky header:
```
+----------------------------------------------------------------+
| [AA] Name                           Қаз Рус Eng   (◐ Dark)     |
| (About) Education  Learning  Beyond  Projects  Plans  Contact  |  <- sticky, current section highlighted
+----------------------------------------------------------------+
|  Hi, I'm                                          ( photo )    |
|  NAME (h1)                                                     |
|  KBTU student · future ML engineer                             |
|  Intro ...                                                     |
|  [My projects] (Get in touch)                                  |
|  ┌ NOW ───────────────┐                                        |
|  └────────────────────┘                                        |
|----------------------------------------------------------------|
|  01 Education   timeline                                       |
|  02 Learning    cards + "coming next" tags                     |
|  03 Beyond      activities | hobbies                           |
|  04 Projects    status cards                                   |
|  05 Plans  ·  06 Contact + privacy                             |
+----------------------------------------------------------------+
```
Mobile (≤ 720 px):
```
+----------------------+
| [AA] Қаз Рус Eng ◐ ☰ |  <- sticky
+----------------------+
| (menu open:)         |
|  About … Contact     |
+----------------------+
| ( photo )            |
| NAME                 |
| Intro ...            |
| [My projects]        |
| 01 Education ...     |
+----------------------+
```

## Architecture
Build-time static site generation. `build.mjs` (Node, no dependencies) merges `src/layout.html` + `src/pages/index.html` with `src/i18n/<lang>.json` and writes `dist/<lang>/index.html`. The `dist/` folder is uploaded to InfinityFree `htdocs/`. In the browser, `js-flag.js` applies the saved theme before first paint; `main.js` adds the theme switch, mobile menu, scroll spy, language memory and reveal animations; `project-anim.js` draws small animations inside the two ML project cards (F1 circuit, football pitch), and the home screen has a soft background glow (CSS gradient that drifts slowly and follows the mouse a little on desktop; off with reduced motion).

### Component diagram
```mermaid
flowchart LR
  subgraph Source["Repository (src/)"]
    L[layout.html]
    PG[pages/index.html]
    I18N["i18n/kk.json · ru.json · en.json"]
    AS[assets: style.css, js-flag.js, main.js, project-anim.js, lang-redirect.js]
    RT[root: index.html, 404.html, .htaccess]
  end
  B[[build.mjs]]
  subgraph Dist["dist/ (release)"]
    D1["kk/index.html"]
    D2["ru/index.html"]
    D3["en/index.html"]
    DA[assets/]
  end
  L --> B
  PG --> B
  I18N --> B
  B --> D1 & D2 & D3
  AS --> DA
  RT --> Dist
  Dist -->|FTP / File Manager| IF[(InfinityFree htdocs, HTTPS)]
  IF --> BR[Visitor's browser]
```

### Sequence diagram: switching language
```mermaid
sequenceDiagram
  actor V as Visitor
  participant B as Browser
  participant JS as main.js
  participant S as InfinityFree server
  V->>B: Opens https://site/
  B->>S: GET /index.html
  S-->>B: Redirect page
  B->>B: lang-redirect.js reads localStorage or navigator.languages
  B->>S: GET /ru/index.html
  S-->>B: Russian page (lang="ru")
  V->>B: Clicks "Қаз" while reading #projects
  B->>JS: click event
  JS->>B: localStorage.lang = "kk", append #projects to link
  B->>S: GET /kk/index.html#projects (same section, other language)
  S-->>B: Kazakh page (lang="kk")
```

## Navigation and language switching
The sticky header holds section links (`#education`, `#projects`, …). CSS `scroll-padding-top` keeps headings visible below the header; smooth scrolling is turned off for reduced-motion users. A scroll spy marks the section on screen with `aria-current`. The language switch links to the same page in the other languages; JavaScript appends the current `#section`, and without JavaScript the links still work. On mobile the section list folds into a menu button (Esc closes it).

## Theme
Colours are CSS custom properties. Without a saved choice the page follows `prefers-color-scheme`. The switch sets `data-theme` on `<html>` and stores it in `localStorage`; `js-flag.js` reapplies it synchronously in `<head>` so there is no flash of the wrong theme.

## Storage
No database and no server-side storage. Content is in JSON files in the repository. The only client storage is two `localStorage` keys: `lang` and `theme`.

## Design decisions and trade-offs
| ID | Decision | Alternatives | Trade-off |
|---|---|---|---|
| DD-01 | Pre-generate a separate HTML file per language | Client-side JS translation of one page | + works without JS, correct `lang` and `<title>` per URL, SEO-friendly, shareable links. − Must rebuild after every text change; 12 files instead of 4. |
| DD-02 | Own 80-line generator instead of a framework (Hugo, Astro, React) | Static site generator or SPA framework | + no dependencies to audit, easy to explain at the demo. − Fewer features (no partials, no image processing). |
| DD-03 | No contact form, links only | PHP form with mail() | + no spam, no input-handling risk, no personal data stored. − Visitors must use their own mail or messenger. |
| DD-04 | No CSS framework, CSS custom properties | Bootstrap / Tailwind | + small (< 10 KB), full control over look, themes are just variable sets. − More hand-written CSS. |
| DD-05 | One scrolling page with sticky section navigation (iteration 2) | Four separate pages (iteration 1) | + visitor sees the whole story by scrolling, nav always visible, fewer files. − Longer page; deep links use #anchors; scroll spy needs JS (degrades to plain anchors). |
| DD-06 | Theme switch with system default | Dark only / light only | + respects system setting and user choice. − Two colour sets to check for contrast. |

## Reused components
| Component | Source | License |
|---|---|---|
| System font stack | OS fonts, not downloaded | n/a |
| Mermaid syntax for diagrams | mermaid.js.org | MIT |
| Icons and photos | none used; favicon drawn for this site | MIT (with code) |
