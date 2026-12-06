# T6. Testing, security and quality

## How to run
```bash
SITE_URL=https://<subdomain> node build.mjs --strict   # build fails on missing keys, TODO text, unsafe URLs
node tests/check.mjs                                     # 16 automated checks (AT-xx)
```
Lighthouse 12 (headless Chrome) for accessibility, performance, best practices, SEO.

## Test cases
| Test | Type | What | Steps / tool | Expected | Result (local, 4 Dec) | Result (deployed, 4 Dec, https://24b031632.freedev.app) |
|---|---|---|---|---|---|---|
| T-01 | Navigation | Main nav on every page | Puppeteer: click every nav link on every page in every language | Correct page opens, current page marked | Pass: 48/48 clicks, `aria-current` correct | Pass: all 12 pages reachable (fetch check) |
| T-02 | Language | Switch keeps the page | On About (en) click Қаз | Same page in kk; `lang` attribute changes | AT-02, AT-08 Pass | Pass: /en/about → /kk/about, lang=kk |
| T-03 | Language | Root remembers language | Choose Қаз, open `/` again; new visitor with English browser opens `/` | Lands on saved language; else browser language | Pass: browser=en → /en/index.html | Pass (localStorage lang=kk → /kk/) |
| T-04 | Language | Completeness | Build parity + TODO check | 0 warnings | Pass (strict build) | — |
| T-05 | Responsive | 375 px mobile | Chrome device toolbar / phone | Menu button, no horizontal scroll | Pass (screenshot) | Pass: menu opens (aria-expanded=true), scrollWidth = 375 |
| T-06 | Responsive | 1280 px desktop | Browser | Nav in one row, content centred | Pass (screenshot) | Pass (screenshot, dark theme) |
| T-07 | Links | Internal links and assets | AT-07; on host: fetch all 12 pages and every linked asset | No broken links | Pass | Pass: 12 pages 200, 16 linked assets 200, 0 broken |
| T-08 | Links | External links | Inspect contact links | `mailto:` and `https://t.me/` | Pass: mailto:ad_alzhanov@kbtu.kz, https://t.me/adjansxzd | Pass (same build) |
| T-09 | Forms | Contact without form | Review | No form, so no input to validate; mailto works | Pass (by design, DD-03) | — |
| T-10 | Accessibility | Lighthouse a11y | Lighthouse | ≥ 90 | 100 on 4 pages | Same files as local build |
| T-11 | Accessibility | Keyboard | Tab from top of page (375 px) | Skip link first, visible focus, menu opens with Enter, closes with Esc | Pass: 1st Tab = skip link (shown at top 16px), menu toggle reachable, Enter opens, Esc closes and returns focus | — |
| T-12 | Accessibility | Reduced motion | Puppeteer with `prefers-reduced-motion: reduce` | No animation | Pass: canvas stays blank with reduce; drawn without it | — |
| T-13 | Compatibility | Browsers | Chrome (desktop, headless), Claude app browser (Chromium) on the deployed site; ⚠ student: open on own phone (Safari/Chrome) and Firefox | Same layout, Kazakh letters render | Pass (Chromium) | Pass (Chromium) |
| T-14 | Error handling | 404 | Open a missing URL | Trilingual 404 page, status 404 | — | Pass: status 404, kk/ru/en text |
| T-15 | Error handling | No JavaScript | Puppeteer with JS disabled, 375 px | Content visible, menu visible, language links work | Pass: nav visible, all sections opacity 1, Eng link → /en/about.html | — |
| T-16 | Security | HTTPS redirect | Open `http://<subdomain>/en/about.html` | Redirect to https | AT-15 config Pass | Pass: landed on https://…/en/about.html; CSP, X-Frame-Options, nosniff, Referrer-Policy headers present |
| T-17 | Security | No inline scripts / third-party | AT-13, AT-14 | Pass | Pass | — |
| T-18 | Privacy | No phone / personal email | AT-12 | Pass | Pass | — |
| T-19 | Performance | Lighthouse performance | Lighthouse mobile | ≥ 90 | 90–100 | Not measured on host: InfinityFree's first-visit browser check (aes.js cookie) blocks automated tools |
| T-20 | Deployed | Kazakh/Cyrillic on host | Open each language on public URL | Letters ә ғ қ ң ө ұ ү һ і correct | — | Pass: charset UTF-8, Kazakh letters render, correct lang and title on all 12 pages |
| T-21 | User test | Another person | Give a classmate 3 tasks: find the high school, switch to Kazakh, find how to contact on phone | Completes without help | — | ⚠ |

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

## Defects found and corrected
| ID | Found by | Defect | Fix | Verified |
|---|---|---|---|---|
| D-01 | Screenshot review | Mobile menu hidden when JavaScript is off | Hide the nav only when `.js` class is present | Screenshot |
| D-02 | Design review | CSP `script-src 'self'` would block the inline redirect script on `/` | Moved it to `assets/js/lang-redirect.js` | AT-13 |
| D-03 | Lighthouse | Console 404 for `/favicon.ico` (Best Practices 96) | Added own SVG favicon | Lighthouse 100 |
| D-04 | Lighthouse | `hreflang` used relative URLs (SEO 91) | Build emits absolute URLs from `SITE_URL` | Lighthouse 100 |
| D-05 | Test run | AT-14 flagged the site's own `hreflang` links as third-party | Check ignores `rel="alternate"` | AT-14 Pass |
| D-06 | Deployed header check | No `Strict-Transport-Security` header | Added HSTS to `.htaccess` | ⚠ re-check after final upload |

## Security and dependability review
- **HTTPS:** `.htaccess` redirects HTTP to HTTPS; InfinityFree free subdomains use a system-wide certificate (custom SSL not supported on free subdomains). Verified on 4 Dec 2026. HSTS header added after the first deploy check found it missing (D-06).
- **Headers:** CSP (`default-src 'self'`, no inline scripts), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` — confirmed on the deployed site (InfinityFree honours `mod_headers`).
- **Input validation:** the site has no forms or server code, so no user input reaches the server. The build validates its own input: URLs must be `https:` or `mailto:`, all text is HTML-escaped.
- **Secrets:** none in the repository; no API keys; FTP credentials are never committed.
- **Authentication:** not implemented (out of scope), so no private content is published.
- **Graceful failure:** works without JS; animation off when reduced motion or unsupported; storage errors ignored; trilingual 404.
- **Backup:** git history on GitHub (https://github.com/adjansxzd/personal-website) plus an offline git bundle copy.
