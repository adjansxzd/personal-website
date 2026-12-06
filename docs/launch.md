# T8. Deployment and launch evidence

| Item | Value |
|---|---|
| Public URL | https://24b031632.freedev.app |
| Hosting | InfinityFree free plan, free subdomain `24b031632.freedev.app` (no purchase) |
| Upload method | InfinityFree Online File Manager → `htdocs/` (contents of `dist/`) |
| Launch date | 4 December 2026 (v1, four pages); final single-page version 6 December 2026 |
| Final commit / release | see 04_Demo.txt (tag `v1.0`, source archive `personal-website-v1.0-source.zip`) |
| HTTPS | System-wide certificate on InfinityFree free subdomains; HTTP → HTTPS redirect verified |

## Hosting limitations
- Free subdomains cannot use a custom SSL certificate; the shared system certificate is used.
- InfinityFree may show its own browser check on the first visit and can be slow at peak times; it does not run Node.js, so the site is built locally and uploaded as static files.
- Free plan has daily hit limits; the site is small (largest page < 30 KB), so this is not expected to matter.
- Browsers that opened the first version on 4 Dec may show the cached old page once until reloaded (the first version had no cache headers; fixed in D-10).
- `mod_headers` support was confirmed: CSP, X-Frame-Options, nosniff and Referrer-Policy headers are returned.

## Screenshots
Deployed final version (6 Dec): mobile, Kazakh; desktop, Russian, Projects section in the light theme:

![Live mobile](launch-final-mobile-kk.jpg)

![Live desktop](launch-final-desktop-ru-projects.jpg)

Final version (local build, 6 Dec), Kazakh, light theme, desktop and mobile; dark theme Projects section:

![Final desktop](final-desktop-kk.png)

![Final mobile](final-mobile-kk.png)

![Final dark](final-dark-projects.png)

First version (deployed 4 Dec):

Desktop, Kazakh home page (dark theme), deployed site:

![Desktop](launch-desktop-kk-dark.jpg)

Mobile 375 px, Kazakh About page, deployed site:

![Mobile](launch-mobile-kk-about.jpg)

Local build, desktop home page (Russian, light theme):

![Local desktop](screenshot-home-desktop.png)
