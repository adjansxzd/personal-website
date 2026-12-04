# T7. Agentic code review

## Review prompt (context-engineered)
```
You are reviewing a static three-language personal website before release.
Context:
- Requirements and acceptance criteria: docs/requirements.md (FR-01..11, NFR-01..08, AC-01..10)
- Repository map and conventions: AGENTS.md, README.md
- Relevant files: build.mjs, src/layout.html, src/pages/*.html, src/i18n/*.json,
  src/assets/js/*.js, src/assets/css/style.css, src/root/.htaccess, tests/check.mjs
- Constraints: InfinityFree static hosting, no backend, no third-party requests,
  CSP script-src 'self', must work without JavaScript, kk/ru/en parity.
Review the code against (1) the requirements, (2) security, (3) accessibility,
(4) maintainability. For each finding give: file and line, severity, why it matters,
and a concrete fix. Do not invent problems; say "no finding" for an area if so.
```

## Review run 1 — Claude Opus 5.5, 4 Dec 2026
⚠ Run the same prompt once more in a **fresh** agent session (another tool or a new chat with the repository attached) for an independent second opinion, and add its findings below.

| # | Finding | Area | Decision | Reason and evidence |
|---|---|---|---|---|
| R-01 | `.js` class was added by a deferred script, so on mobile the full menu flashes open until `main.js` runs | Usability / NFR-01 | **Accepted** | Confirmed by reading layout.html and main.js: the class is set only after HTML parsing. Not yet reproduced with network throttling (⚠ optional check in DevTools). Fix: `assets/js/js-flag.js` loaded synchronously in `<head>` (CSP forbids inline script). `main.js` keeps a fallback. |
| R-02 | `network.js` called `getComputedStyle` on every animation frame | Performance / NFR-06 | **Accepted** | 60 style reads per second for a constant value. Fix: read once, update on `prefers-color-scheme` change. |
| R-03 | Template engine: an `{{#each}}` item containing `{{…}}` would be expanded by the second substitution pass | Security / maintainability | **Accepted** | Verified: content text is inserted before the generic pass. Fix: `esc()` also encodes `{` and `}`, so content can never inject template tags. AT-01..16 still pass. |
| R-04 | "Add `target="_blank" rel="noopener noreferrer"` to all external links, including contact links" | Security / accessibility | **Corrected** | `noopener` is right for new-tab links (projects already have it, plus a hidden "opens in a new tab" note for screen readers). But forcing `mailto:` and Telegram links into new tabs gives no security gain and surprises users (WCAG G201 advises warning about new windows). Applied only to project links; contact links open normally with `rel="noopener"`. |
| R-05 | "Add a PHP contact form so visitors don't need an email client" | Usability | **Rejected** | Contradicts DD-03 and the privacy requirement NFR-04: a form would store or relay visitor data, needs spam protection and server-side validation, and InfinityFree limits `mail()`. Email + Telegram satisfy "clear contact method". |
| R-06 | "Missing `Strict-Transport-Security`" | Security / NFR-05 | **Accepted** (already fixed as D-06) | Confirmed in deployed header check. |

## Verification
- `SITE_URL=https://24b031632.freedev.app node build.mjs --strict` → 0 warnings
- `node tests/check.mjs` → 16 passed, 0 failed
