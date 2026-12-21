# 9. Redirects only for addresses that are gone

Date: 2026-12-21 · Status: accepted

## Context

The plan for the rebuild was to redirect the old `/projects/...` pages, `/projects` and `/about` to new pages. ADR 0006 changed this: the existing pages stay at their addresses. So these addresses need no redirect.

To find the old addresses that are really gone, three sources were compared with the live site:

- the pages of the old site in the git history
- the addresses that the Wayback Machine (a public archive of websites) has stored for vasil.is
- the files that the old build wrote

Every old page still answers. Two kinds of old addresses do not:

- `/sitemap.xml`. The old sitemap plugin wrote this file. The current plugin writes `/sitemap-index.xml`.
- The old CV files under `/static/`. The CV download was removed, because the CV is sent on request only (hard rule 3).

## Decision

The file `static/_redirects` holds the redirects. Netlify reads this file. Every rule has status 301 (moved permanently).

- `/sitemap.xml` leads to `/sitemap-index.xml`.
- Every old CV file leads to the contact section of the home page, `/#contact`. There the visitor finds the "Request CV" link.

A redirect is added only for an address that existed on the old site and is gone now. An address of a page that exists gets no redirect.

The old build put a hash (a short code made from the content of the file) into the name of every CV file. The six names in `static/_redirects` were calculated from the six versions of the file in the git history. One of them is confirmed by the Wayback Machine.

## Consequences

- `scripts/redirects.test.js` checks the file: the format, status 301, no redirect that starts at an existing page, and every target exists.
- A page that is removed or renamed later needs a new rule in `static/_redirects`.
- The site still has no `robots.txt` and no own "page not found" page. These belong to the tickets for SEO and QA.
