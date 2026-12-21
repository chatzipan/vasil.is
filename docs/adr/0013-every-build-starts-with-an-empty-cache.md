# 13. Every build starts with an empty cache

Date: 2026-12-21 · Status: accepted

## Context

Gatsby keeps a cache between builds and writes a page again only when it thinks the page has changed. Gatsby puts the CSS inside every page. A change that touches only a CSS file does not count as a change of the page. So the page keeps the old CSS.

This was found in the QA ticket. The start animation of the home page was made shorter, in one CSS file. The local build and the Netlify preview both passed, and both still had the old animation times inside the pages. Netlify keeps the Gatsby cache between its builds too.

A second problem showed up on the same day. A build sometimes stops with "Couldn't find temp query result". It happened with an empty cache and with a full cache. The next build passed every time. The cause is not known.

## Decision

`npm run build` is `gatsby clean && (gatsby build || gatsby build)`.

- `gatsby clean` empties the cache, so every page is written new, with the current CSS.
- If the build stops, it runs one more time. The sources are the same in both runs, so the second run cannot keep old CSS.

`netlify.toml` sets the build command of Netlify to `npm run build`. So Netlify builds the same way as a developer.

## Consequences

- A build takes about two minutes, also when nothing has changed.
- An error that comes back in the second run still stops the build. That includes the public-content guard.
- When the cause of "Couldn't find temp query result" is found, the second run can go.
- `gatsby develop` is not affected.
