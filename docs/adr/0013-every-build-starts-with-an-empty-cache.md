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

### Addition: the Netlify adapter runs without its cache

The decision above was not enough on Netlify. It showed in ticket #22: a commit changed only a CSS file, and the Netlify preview kept the old layout.

The cause: on Netlify, Gatsby loads `gatsby-adapter-netlify` by itself. At the start of `gatsby build` the adapter puts `.cache` and `public` of the last build back. This happens after `gatsby clean` has emptied them.

So `gatsby-config.js` now sets the adapter itself, on Netlify only, and removes its `cache` part. The adapter still writes the response headers (security headers, long caching for files with a hash in the name). `gatsby-adapter-netlify` is a dependency in `package.json` for this. On other machines no adapter runs, as before.

## Consequences

- A build takes about two minutes, also when nothing has changed.
- An error that comes back in the second run still stops the build. That includes the public-content guard.
- When the cause of "Couldn't find temp query result" is found, the second run can go.
- `gatsby develop` is not affected.
- `scripts/build.test.js` checks that the adapter has no cache on Netlify and that no adapter is set elsewhere.
