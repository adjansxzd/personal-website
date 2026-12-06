# T6. Testing, security and quality

## How to run
```bash
SITE_URL=https://<subdomain> node build.mjs --strict   # build fails on missing keys, TODO text, unsafe URLs
node tests/check.mjs                                     # 19 automated checks (AT-xx)
```
Lighthouse 12 (headless Chrome) for accessibility, performance, best practices, SEO.

## Test cases
| Test | Type | What | Steps / tool | Expected | Result (local, final build 6 Dec) | Result (deployed, final version, 6 Dec, https://24b031632.freedev.app) |
|---|---|---|---|---|---|---|
| T-01 | Navigation | Sticky section nav | Puppeteer: click all 7 section links in kk/ru/en (1280 px) | Section scrolls into view below the sticky header; link highlighted | Pass: 21/21, scroll spy marks the clicked section | Pass: clicking “Проекты” scrolls to the section and highlights it |
| T-02 | Language | Switch keeps the section | On #projects (ru, 375 px) click Қаз | Opens /kk/index.html#projects, `lang=kk` | Pass: /kk/index.html#projects; AT-02, AT-08 | Pass: /kk/index.html opens with lang=kk; v1 language memory Pass |
| T-03 | Language | Root remembers language | Choose Қаз, open `/` again; new visitor with English browser opens `/` | Lands on saved language; else browser language | Pass: browser=en → /en/index.html | Pass (localStorage lang=kk → /kk/) |
| T-04 | Language | Completeness | Build parity + TODO check | 0 warnings | Pass (strict build) | — |
| T-05 | Responsive | 375 px mobile | Puppeteer 375 px | Menu button, menu closes after picking a section, no horizontal scroll | Pass (after fixing D-07) | Pass at 375 px: menu opens, closes after choosing Contact, no horizontal scroll |
| T-06 | Responsive | 1280 px desktop | Screenshots light/dark | Sticky two-row header, photo right, content centred | Pass (screenshots) | Pass (screenshot) |
| T-07 | Links | Internal links and assets | AT-07; on host: fetch all 12 pages and every linked asset | No broken links | Pass | Pass on 6 Dec: 3 pages and 10 assets return 200; old about/projects/contact pages removed (404) |
| T-08 | Links | External links | Inspect contact links | `mailto:` and `https://t.me/` | Pass: mailto:ad_alzhanov@kbtu.kz, https://t.me/adjansxzd | Pass (same build) |
| T-09 | Theme | Light/dark switch | System dark → press switch; reload | Light theme applied, `aria-pressed` updated, choice kept after reload | Pass | Pass: switch toggles light/dark, saved in localStorage |
| T-10 | Accessibility | Lighthouse a11y | Lighthouse 12 on kk/ru/en | ≥ 90 | 100 on all 3 pages | — |
| T-11 | Accessibility | Keyboard | Tab from top (375 px) | Skip link first, visible focus, menu opens with Enter, closes with Esc | Pass | — |
| T-12 | Accessibility | Reduced motion | Puppeteer `prefers-reduced-motion: reduce` | Project animations drawn but static; smooth scroll off | Pass: canvas unchanged between frames; moves without the setting | — |
| T-13 | Compatibility | Browsers | Chrome (desktop, headless) and the Claude app browser (Chromium); the user-test friend's device | Same layout, Kazakh letters render | Pass (Chromium) | Pass (Chromium). Firefox and Safari were not tested separately (known limitation) |
| T-14 | Error handling | 404 | Open a missing URL | Trilingual 404 page, status 404 | — | Pass on 6 Dec: status 404, kk/ru/en text |
| T-15 | Error handling | No JavaScript | Puppeteer, JS disabled, 375 px | Content and section nav visible, theme button hidden, language links work | Pass | — |
| T-16 | Security | HTTPS redirect | Open `http://<subdomain>/en/about.html` | Redirect to https | AT-15 config Pass | Pass on 6 Dec: HTTP → HTTPS; HSTS max-age=31536000, CSP, X-Frame-Options DENY, nosniff |
| T-17 | Security | No inline scripts / third-party | AT-13, AT-14 | Pass | Pass | — |
| T-18 | Privacy | No phone / personal email | AT-12 | Pass | Pass | — |
| T-19 | Performance | Lighthouse performance | Lighthouse 12 | ≥ 90 | 99–100 (kk/ru/en) | Not measurable on host: InfinityFree first-visit check (aes.js) blocks automated tools |
| T-20 | Deployed | Kazakh/Cyrillic on host | Open each language on public URL | Letters ә ғ қ ң ө ұ ү һ і correct | — | Pass on 6 Dec: UTF-8, Kazakh letters render, correct lang/title on all 3 pages |
| T-21 | User test | Another person | A friend (Daniyar Issengaliyev, KBTU student) was given 3 tasks: find the high school, switch to Kazakh, find how to contact | Completes without help | — | **Pass:** all three tasks completed without problems (reported by the student) |

## Traceability
| AC | Requirement | Tests |
|---|---|---|
| AC-01 | FR-03, US-01 | T-01, AT-06 |
| AC-02 | FR-02, US-02 | T-02, AT-02, AT-08 |
| AC-03 | FR-10, US-02 | T-03 |
| AC-04 | NFR-01, US-03 | T-05 |
| AC-05 | FR-07, US-04 | T-07, T-08, AT-07 |
| AC-06 | FR-08, NFR-04, US-05 | T-18, AT-12 |
| AC-07 | NFR-03, US-06 | T-10, T-11, AT-10 |
| AC-08 | NFR-03, US-06 | AT-09 |
| AC-09 | FR-11, US-07 | T-14 |
| AC-10 | NFR-05, US-08 | T-16, AT-15 |
| AC-11 | FR-12, US-09 | T-09, AT-18 |

## Defects found and corrected
| ID | Found by | Defect | Fix | Verified |
|---|---|---|---|---|
| D-01 | Screenshot review | Mobile menu hidden when JavaScript is off | Hide the nav only when `.js` class is present | Screenshot |
| D-02 | Design review | CSP `script-src 'self'` would block the inline redirect script on `/` | Moved it to `assets/js/lang-redirect.js` | AT-13 |
| D-03 | Lighthouse | Console 404 for `/favicon.ico` (Best Practices 96) | Added own SVG favicon | Lighthouse 100 |
| D-04 | Lighthouse | `hreflang` used relative URLs (SEO 91) | Build emits absolute URLs from `SITE_URL` | Lighthouse 100 |
| D-05 | Test run | AT-14 flagged the site's own `hreflang` links as third-party | Check ignores `rel="alternate"` | AT-14 Pass |
| D-07 | Puppeteer 375 px | Horizontal scroll on mobile caused by the wide hero canvas | `overflow-x: clip` on `<html>` | T-05 Pass |
| D-09 | Student review | Introduction repeated the course list already shown in "Now" | Shortened the introduction in kk/ru/en | Screenshot |
| D-08 | Visual review | Race-track animation drawn off-screen on the wide canvas | Track positioned from the hero box | Screenshot |
| D-10 | Deployed check (6 Dec) | Returning visitors got the old CSS/JS from browser cache after the redesign, so the theme switch and section nav did not work until a hard reload | Build adds a content hash to every asset URL (`style.css?v=…`); `.htaccess` sends `Cache-Control: no-cache` for HTML; new check AT-19 | AT-19 Pass; on host the HTML now returns `Cache-Control: no-cache` and versioned asset URLs |
| D-11 | Student review (6 Dec) | Name shown in Latin on the Russian and Kazakh versions | Name localised: «Адильжан Альжанов» on ru/kk | AT-11, screenshot |
| D-06 | Deployed header check | No `Strict-Transport-Security` header | Added HSTS to `.htaccess` | Pass on 6 Dec: `max-age=31536000` |

## Security and dependability review
- **HTTPS:** `.htaccess` redirects HTTP to HTTPS; InfinityFree free subdomains use a system-wide certificate (custom SSL not supported on free subdomains). Verified on 4 Dec 2026. HSTS header added after the first deploy check found it missing (D-06).
- **Headers:** CSP (`default-src 'self'`, no inline scripts), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` — confirmed on the deployed site (InfinityFree honours `mod_headers`).
- **Input validation:** the site has no forms or server code, so no user input reaches the server. The build validates its own input: URLs must be `https:` or `mailto:`, all text is HTML-escaped.
- **Secrets:** none in the repository; no API keys; FTP credentials are never committed.
- **Authentication:** not implemented (out of scope), so no private content is published.
- **Graceful failure:** works without JS; animation off when reduced motion or unsupported; storage errors ignored; trilingual 404.
- **Backup:** git history on GitHub (https://github.com/adjansxzd/personal-website) plus an offline git bundle copy.
