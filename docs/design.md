# T3. Software design

Editable Mermaid sources: `docs/uml/sitemap.mmd`, `docs/uml/component-diagram.mmd` (component diagram), `docs/uml/sequence-language-switch.mmd` (sequence diagram).

## Sitemap
```mermaid
graph TD
  R["/ (language redirect)"] --> KK["/kk/"]
  R --> RU["/ru/"]
  R --> EN["/en/"]
  RU --> H[index.html — Home]
  RU --> A[about.html — Education, subjects, activities, achievements, hobbies, plans]
  RU --> P[projects.html — Projects]
  RU --> C["contact.html — Contact + #privacy"]
  X["/404.html"]
```
`/kk/` and `/en/` have the same four pages.

## Wireframes (low fidelity)
Desktop (≥ 721 px):
```
+--------------------------------------------------------------+
| Name                Home About Projects Contact | Қаз Рус Eng |
+--------------------------------------------------------------+
|            Hi, I'm                                            |
|            NAME (h1)                                          |
|            Short introduction ...                             |
|            [About me]  (My projects)                          |
|            Now: • ... • ...                                   |
+--------------------------------------------------------------+
| © 2026 Name · Privacy                                         |
+--------------------------------------------------------------+
```
Mobile (≤ 720 px):
```
+----------------------+
| Name            [☰]  |
+----------------------+
| (menu open:)         |
|  Home                |
|  About               |
|  Projects            |
|  Contact             |
|  Қаз  Рус  Eng       |
+----------------------+
| NAME                 |
| Intro ...            |
| [About me]           |
| (My projects)        |
+----------------------+
```

## Architecture
Build-time static site generation. `build.mjs` (Node, no dependencies) merges `src/layout.html` + `src/pages/<page>.html` with `src/i18n/<lang>.json` and writes `dist/<lang>/<page>.html`. The `dist/` folder is uploaded to InfinityFree `htdocs/`. In the browser, `main.js` only adds the mobile menu, remembers the language and runs reveal animations.

### Component diagram
```mermaid
flowchart LR
  subgraph Source["Repository (src/)"]
    L[layout.html]
    PG[pages/*.html]
    I18N["i18n/kk.json · ru.json · en.json"]
    AS[assets: style.css, main.js, lang-redirect.js]
    RT[root: index.html, 404.html, .htaccess]
  end
  B[[build.mjs]]
  subgraph Dist["dist/ (release)"]
    D1["kk/*.html"]
    D2["ru/*.html"]
    D3["en/*.html"]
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
  V->>B: Clicks "Қаз"
  B->>JS: click event
  JS->>B: localStorage.lang = "kk"
  B->>S: GET /kk/index.html (same page, other language)
  S-->>B: Kazakh page (lang="kk")
```

## Navigation and language switching
Each generated page links to the same page in the other two languages (`../kk/about.html`). The switch is a set of plain links, so it works without JavaScript, is indexable and keeps the visitor on the same page. The current page and language are marked with `aria-current`.

## Storage
No database and no server-side storage. Content is in JSON files in the repository. The only client storage is one `localStorage` key, `lang`.

## Design decisions and trade-offs
| ID | Decision | Alternatives | Trade-off |
|---|---|---|---|
| DD-01 | Pre-generate a separate HTML file per language | Client-side JS translation of one page | + works without JS, correct `lang` and `<title>` per URL, SEO-friendly, shareable links. − Must rebuild after every text change; 12 files instead of 4. |
| DD-02 | Own 80-line generator instead of a framework (Hugo, Astro, React) | Static site generator or SPA framework | + no dependencies to audit, easy to explain at the demo. − Fewer features (no partials, no image processing). |
| DD-03 | No contact form, links only | PHP form with mail() | + no spam, no input-handling risk, no personal data stored. − Visitors must use their own mail or messenger. |
| DD-04 | No CSS framework, CSS custom properties | Bootstrap / Tailwind | + small (< 5 KB), full control over look. − More hand-written CSS. |

## Reused components
| Component | Source | License |
|---|---|---|
| System font stack | OS fonts, not downloaded | n/a |
| Mermaid syntax for diagrams | mermaid.js.org | MIT |
| Icons and photos | none used; favicon drawn for this site | MIT (with code) |
