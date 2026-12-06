# T1. Requirements baseline and Agile plan

> Version 1.1 (6 Dec 2026).

## 1. Target audience and goals
| Audience | Goal on the site |
|---|---|
| KBTU teachers and TAs | Check the assignment content: education, subjects, projects, plans |
| Recruiters / internship mentors | Understand skills quickly and find professional contact links |
| Classmates and project teammates | See interests and projects, find a way to contact |
| Kazakh-, Russian- and English-speaking visitors | Read everything in their own language |

## 2. Scope
**In scope:** one scrolling page per language (sections: About, Education, Learning, Beyond class, Projects, Plans, Contact + Privacy) × 3 languages; sticky section navigation; light/dark theme; responsive layout; static hosting on InfinityFree with HTTPS. *(Iteration 2 change: the first version had 4 separate pages.)*
**Exclusions:** login / private area, contact form, blog, CMS, analytics, comments, paid domain or hosting.

## 3. Constraints
- Free InfinityFree hosting and subdomain only; no purchases.
- InfinityFree free plan: static files + PHP; no Node.js runtime, so the site is pre-built locally.
- Deadline: 6 Dec 2026 23:59.
- Individual work; content must be truthful.

## 4. Risks
| ID | Risk | Mitigation |
|---|---|---|
| R-01 | Oversharing personal data | Content classification (T2); privacy rules in AGENTS.md |
| R-02 | Poor Kazakh translation | Owner reviews every string; build fails on missing keys |
| R-03 | InfinityFree SSL not yet issued / slow | Request free SSL early; test HTTP→HTTPS redirect |
| R-04 | AI invents facts | Only owner-supplied facts; strict build fails on TODO |
| R-05 | Too similar to another student's site | Own design tokens and own content |

## 5. Functional requirements
| ID | Requirement |
|---|---|
| FR-01 | The top of the page shows the owner's name, a short introduction, a photo (optional) and links to the main sections. |
| FR-02 | The header has a language switch (Қаз / Рус / Eng) that opens the same page and section in the chosen language. |
| FR-03 | The Education section shows KBTU, major, and previous high school. |
| FR-04 | The Learning section lists completed and current subjects with a short accurate description of each. |
| FR-05 | The Beyond class section lists hobbies, achievements and extracurricular activities. |
| FR-06 | The Plans section describes future study or career plans. |
| FR-07 | The Projects section lists projects with status, description, area and a link only when safe to publish. |
| FR-08 | The Contact section shows professional contact links and a privacy statement. |
| FR-09 | A sticky header with section navigation stays visible while scrolling and highlights the section on screen. |
| FR-10 | Opening the site root sends the visitor to the saved or browser language, defaulting to Russian. |
| FR-11 | Unknown URLs show a 404 page in all three languages with links home. |
| FR-12 | A theme switch toggles light and dark themes; the choice is remembered, and without a choice the system theme is used. |

## 6. Non-functional requirements
| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | Layout works from 320 px to 1920 px width without horizontal scrolling. |
| NFR-02 | Usability | Any page is reachable from any other page in at most 2 clicks; language switch is visible without scrolling on desktop and within the menu on mobile. |
| NFR-03 | Accessibility | WCAG 2.1 AA basics: correct `lang`, skip link, keyboard navigation with visible focus, alt text, contrast ≥ 4.5:1, Lighthouse Accessibility ≥ 90. |
| NFR-04 | Privacy | No phone, address, grades, IDs or documents; no cookies, trackers or third-party requests. |
| NFR-05 | Security | HTTPS only (redirect from HTTP), security headers, no secrets in the repository, no inline scripts (CSP). |
| NFR-06 | Performance | Each page under 200 KB without photos; Lighthouse Performance ≥ 90 on mobile. |
| NFR-07 | Maintainability | All text in one JSON file per language; no runtime dependencies; README and AGENTS.md describe commands and conventions. |
| NFR-08 | Compatibility | Works in current Chrome, Firefox, Safari and Edge, and on Android and iOS browsers; UTF-8 renders Kazakh letters (ә ғ қ ң ө ұ ү һ і). |

## 7. User stories and acceptance criteria
**US-01** As a teacher, I want to see the student's education on one page, so that I can check the required content quickly.
- AC-01 Given I am anywhere on the page, when I click "Education" in the sticky header, then the page scrolls to KBTU, the major and the high school, and the link is highlighted.

**US-02** As a Kazakh-speaking visitor, I want to read the site in Kazakh, so that I understand everything.
- AC-02 Given I am reading a section in Russian, when I click "Қаз", then the same section opens in Kazakh with `<html lang="kk">` and translated title and navigation.
- AC-03 Given I chose a language, when I come back to the site root later, then I land on that language.

**US-03** As a mobile visitor, I want a menu that fits my screen, so that I can navigate with one hand.
- AC-04 Given a 375 px wide screen, when I open the menu button, then I see all pages and the language switch, and no horizontal scroll appears.

**US-04** As a recruiter, I want to see projects with what they use, so that I can judge skills.
- AC-05 Given I open Projects, when a project has a public link, then the link opens it over HTTPS; projects without safe links show no link.

**US-05** As a visitor, I want a safe way to contact the owner, so that I can reach them without seeing private data.
- AC-06 Given I open Contact, then I see professional links and a privacy statement, and no phone number or address.

**US-06** As a keyboard or screen-reader user, I want to navigate without a mouse, so that I can use the whole site.
- AC-07 Given I press Tab on a page, then the first focus is "Skip to content", and all links and buttons show a visible focus ring.
- AC-08 Given any image, then it has meaningful alt text in the page's language.

**US-07** As a visitor who mistypes a URL, I want a helpful error page, so that I don't get lost.
- AC-09 Given a URL that does not exist, when I open it, then I see the 404 page with links to the home page in three languages.

**US-09** As a visitor reading at night, I want a dark theme, so that the page is comfortable to read.
- AC-11 Given the light theme, when I press the theme switch, then the dark theme is applied and stays after reload.

**US-08** As the owner, I want my site to be served securely, so that visitors trust it.
- AC-10 Given I open `http://<subdomain>/`, then I am redirected to `https://`.

## 8. Backlog and iterations
| Priority | Item | Links | Iteration |
|---|---|---|---|
| Must | Page shell, navigation, language switch | FR-02, FR-09, US-02 | 1 |
| Must | Build script with key-parity and TODO checks | NFR-07, R-02, R-04 | 1 |
| Must | Owner content in RU, then KK and EN | FR-01…FR-08 | 1 |
| Must | Responsive layout and mobile menu | NFR-01, US-03 | 1 |
| Must | Deploy to InfinityFree with HTTPS | AC-10, T8 | 2 |
| Must | Tests, traceability, user test with another person | T6 | 2 |
| Should | Agentic code review and fixes | T7 | 2 |
| Should | Animations (reveal on scroll, reduced-motion safe) | Enhancement | 1 |
| Must | Single-page layout with sticky section nav (owner feedback, iteration 2) | FR-09 | 2 |
| Should | Light/dark theme toggle (owner feedback) | FR-12, US-09 | 2 |
| Could | Photo | FR-01 | 2 |
| Won't | Login, contact form, blog | Exclusions | — |

**Iteration 1 (4 Dec):** requirements, design, first generated version, content.
**Iteration 2 (5–6 Dec):** deployment, testing, review, fixes, report; after comparing with other student portfolios, changed to a single page with sticky section navigation, added a theme switch and two ML projects.

### Checkpoint log
No teacher supervision checkpoints were held during this project, so there is no checkpoint feedback to record. Changes between iterations came from my own review and testing (see Iteration 2 above).
| Checkpoint | Date | Feedback | What changed |
|---|---|---|---|
| #01 Requirements | not held | — | — |
| #02 Design | not held | — | — |
| #03 Prototype | not held | — | — |
| #04 Quality | not held | — | — |
| #05 Launch | not held | — | — |
