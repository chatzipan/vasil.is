# 11. The site has English and German

Date: 2026-12-21 · Status: accepted

## Context

The site had three languages: English, German and Greek (ADR 0005). Every text had to exist three times, and every page was built three times. Vasilis decided to remove Greek.

## Decision

The site has two languages: English at the root (`/about/`) and German under `/de/` (`/de/about/`). The rest of ADR 0005 stays: every language has its own address, and the language of a page comes from its address.

- The Greek texts and the Greek translation file are removed.
- The language switch goes from English to German and back.
- Every old Greek address leads to the same page in English, with status 301: `/el/about/` leads to `/about/`. The rules are in `static/_redirects`. The Greek pages were live and in the sitemap, so their addresses must not end as "not found".
- Language links (`hreflang`), the sitemap and `og:locale` name English and German only.
- The name of the person is one text for both languages. The Greek spelling of the name is no longer in the structured data.

## Consequences

- A new text needs two languages.
- The fact that Vasilis speaks Greek stays in the "About" text and in the structured data.
- The Greek flag stays in the text of the old "About" page ("originally from Athens"). It is no longer in the language switch.
- A visitor with a Greek browser gets the English pages.
