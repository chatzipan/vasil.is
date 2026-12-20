# 2. Site content is written by hand

Date: 2026-12-20 · Status: accepted

## Context

The facts about the projects live in a private file, `master.yaml`, that also drives the CV. The first plan was a script that merges this file with an overlay and writes sanitised JSON for the site. The private file holds data that must never be public, and the site texts are rewritten shorter than the CV texts in any case.

## Decision

No script reads the private file. The site content is written by hand into one committed content file. Each fact is checked against the private file when it is written.

## Consequences

- No code path can copy private data into the repo.
- The site does not update itself when the private file changes. Content changes are manual.
