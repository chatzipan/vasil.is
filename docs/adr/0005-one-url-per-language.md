# 5. Every language has its own URL

Date: 2026-12-20 · Status: accepted, changed by ADR 0011 (Greek was removed)

## Context

The old site had one URL per page. JavaScript looked at the browser language and swapped the texts after loading. The HTML that the server sent was always English.

That had four problems:

- Search engines saw only the English text. The German and Greek versions could not be found.
- A link could not point to a page in a chosen language.
- Without JavaScript the page stayed English.
- The page showed English first and changed a moment later. React 18 reports this as an error.

## Decision

Every page is built once per language, as static HTML. English is at the root (`/about/`), German under `/de/` and Greek under `/el/`. `gatsby-node.js` creates the pages, and the language of a page comes from its URL. The language switch is a normal link to the same page in the next language. Every page names its other versions with `hreflang` links.

The site does not redirect by browser language. A visitor who opens `/` gets English and can switch.

## Consequences

- Each language can be indexed and linked on its own.
- Every new text needs all three languages. German uses Swiss spelling (ss, not ß).
- The number of pages is three times the number of page templates.
