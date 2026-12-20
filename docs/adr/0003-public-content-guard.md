# 3. A guard checks for banned terms, on the local machine

Date: 2026-12-20 · Status: accepted

## Context

The repo is public, and some terms must never appear in it or on the site: the names of a client in stealth, phone numbers and postal addresses. The list of these terms is itself private.

## Decision

`scripts/check-public.js` reads the list from `private/banned-terms.txt`, which is gitignored. It checks the files as git will commit them, the build output in `public/`, and commit messages. It runs as a `pre-commit` and a `commit-msg` hook (`.githooks/`, activated by `npm install`) and at the end of `gatsby build`.

The list has two scopes. Names and numbers are checked in every file. Everyday words that only matter in the site's own text are skipped in third-party code (lock files, bundles, source maps), where they cause false alarms.

The output never prints a banned term in full.

## Consequences

- The guard works only on a machine that has the list. On Netlify and in CI it reports that it was skipped.
- On a machine without the list, commits and builds fail until `CHECK_PUBLIC_SKIP=1` is set. This is deliberate: the default is to check.
- Pull request and issue texts are written outside git and are not covered. They need the same care by hand.
