# 12. QA checks run in a real browser

Date: 2026-12-21 · Status: accepted

## Context

The unit tests read the content files. They do not see what a visitor gets: the built page in a browser. Problems of that kind were found by hand, with scripts that were not in the repo.

The first run of the new checks found 239 problems on the 38 pages. They were of eight kinds: links without a name, pages without a main heading, pink text with too little contrast, animations that ignored the "reduce motion" setting, a wrong attribute on the flag in the "About" text, two pages with too little content for the check, no "page not found" page, and focus stops that were not visible yet.

## Decision

Two scripts in `qa/` check the built site. They are not part of the build and not part of `npm test`, because they need a build and Chrome.

- `npm run qa` (`qa/pages.js`) opens every page in every language with Playwright:
  - smoke test on a desktop and a mobile screen
  - the content is there without JavaScript
  - axe finds no problem of WCAG 2.1 A and AA, in the light and in the dark theme
  - on one page of each kind: every stop of the Tab key is visible and shows the focus, and nothing moves under "reduce motion"
  - the build has no PDF and no link to a PDF, and an unknown address gets the "page not found" page
- `npm run qa:lighthouse` (`qa/lighthouse.js`) runs Lighthouse as a mobile phone on one page of each kind. Every category needs 95 or more.
- `qa/server.js` serves `public/` for both scripts, with compression and status 404 for unknown addresses.

Changes to the site that the checks made necessary:

- **Accent colour.** The pink is `#f05d5d` instead of `#ff8181`. The old pink had a contrast of 2.4:1 on white. Large text needs 3:1. The new pink has 3.3:1.
- **"Projects" label of the menu.** It is at least 19px bold. From this size on, 3:1 is enough.
- **Links with only an icon** (email, LinkedIn, GitHub, start page, next and previous project) have a name for screen readers.
- **Main heading.** The older project pages, "About" and "All projects" have a main heading (`h1`) that is not shown. Screen readers and search engines read it.
- **Reduced motion.** One rule in `src/styles/layout.css` switches off every animation and transition for visitors who asked for less motion.
- **Page background.** In the dark theme the page itself (`html`) has the dark colour, not only an inner element. axe needs this to measure the contrast in the fixed side bar.
- **"Page not found" page.** `src/pages/404.js`, once, with the text in English and German.
- **Start animation of the home page.** The five lines of the hero appear within 1 second instead of 4. Lighthouse measures a page about one second after it has loaded. Before, the text still faded in at that moment, and Lighthouse reported too little contrast. The accessibility score of the home page went from 95 to 100.
- **Screenshots.** The pages no longer load the source files, which have up to 3.5 MB each. `scripts/make-web-images.js` writes two WebP copies per screenshot (640 and 1280 pixels wide) into `src/assets/images/web/`, and the browser takes the one that fits. The first screenshot of a page loads with high priority, the second one only when the visitor scrolls to it. This took the Lighthouse performance of the project pages from 78–89 to 96–98.

## Consequences

- The scripts need Chrome on the machine. `playwright-core` and `axe-core` are development dependencies. Lighthouse is loaded by `npx` when its script runs.
- The local server does not know the redirects. They are tested in `scripts/redirects.test.js` and on the Netlify preview.
- Lighthouse numbers change from run to run, and they drop when the machine is busy. The performance of "All projects" is exactly 95, because its logos appear one after the other. This animation was not changed.
- **Test a clean build.** Run `npm run clean` before the build that the checks run on. A build with a warm cache kept the old CSS inside the pages after a change that touched only a CSS file.
- A build with an empty cache sometimes stops with "Couldn't find temp query result". It happened on this machine about every second time on 2026-12-21, and the next build passed. The cause is not known. The Netlify builds passed.
- A new or changed screenshot needs a line in `scripts/make-web-images.js` and a run of that script. `scripts/images.test.js` fails when a copy is missing.
- axe finds only a part of all accessibility problems. A check by a person with a screen reader is not replaced.
