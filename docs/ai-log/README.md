# AI-use record (T7, 03_AI_Evidence)

Tool: Claude (Anthropic), model Claude Opus 5.5, used through a Claude project thread with access to the repository files.

| # | Date | Phase | Prompt summary | Output used | Problems found | Changes made | Verification |
|---|---|---|---|---|---|---|---|
| 01 | 2026-12-04 | Planning | Uploaded the TSIS #01 PDF: "here is the whole project and everything I need to do" | Requirements summary in Russian, list of questions, first scaffold, draft T1/T3 | Generic placeholder content; no personal facts yet | Gave my real data instead of letting AI invent | Read every requirement against the PDF |
| 02 | 2026-12-04 | Implementation | Sent my name, programme, year, subjects, hobbies, camp organizer role, plans, style wish ("not too simple, at least one interesting feature or animation") | Content in kk/ru/en, learning portfolio, neural-network hero animation | Subjects in progress shown as "completed"; years guessed | Renamed section to "Learning portfolio"; confirmed years | Read texts in 3 languages; screenshots |
| 03 | 2026-12-04 | Testing | Sent contacts, olympiads, completed subjects, lyceum years | Automated checks (16), Lighthouse runs, T2/T6 docs | Lighthouse: favicon 404, relative hreflang; test AT-14 false positive | Added favicon, absolute hreflang via SITE_URL, fixed test | Lighthouse 100×4, 16/16 checks |
| 04 | 2026-12-04 | Debugging / deploy | Asked for commits only under my name; sent InfinityFree subdomain | History rewritten to my author identity; release zip; upload steps | — | — | git log shows only my name |
| 05 | 2026-12-04 | Testing on host | "проверяй" after upload | Deployed checks in the browser: 12 pages, links, 404, HTTPS, language memory, mobile | Missing HSTS header | Added HSTS | Header check, screenshots |
| 06 | 2026-12-04 | Review / refactoring | Agentic review prompt (docs/agentic-review.md) | 6 findings: 4 accepted, 1 corrected, 1 rejected | Suggestions R-04 and R-05 did not fit requirements | Applied R-01..R-03 | Strict build, 16/16 checks |
| 07 | 2026-12-06 | Design change | Asked for a single page with a sticky section bar like a classmate's site, light/dark theme, my two ML projects | Single-page layout, theme switch, projects, later my own race-track animation, photo, GitHub link | Similar ML theme to the classmate's site; mobile horizontal scroll; duplicated intro text | Replaced the animation with my own idea; removed duplicated text | Browser tests, Lighthouse 99–100 |
| 08 | 2026-12-06 | Fixes | Name should change with the language; one animation per project (F1 and football), not on the home screen | Name localised in ru/kk; F1 and football animations in the project cards | Theme report was most likely the cached old version | Checked the result | 19/19 checks; screenshots light/dark |

Exact prompts and complete responses are copied from the project thread into 03_AI_Evidence.pdf.
