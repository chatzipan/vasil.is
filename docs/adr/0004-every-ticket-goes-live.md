# 4. Every ticket merges to master and goes live

Date: 2026-12-20 · Status: accepted

## Context

Netlify deploys every push to `master`. The rebuild is split into tickets. The alternative was a collection branch that goes live once, at the end.

## Decision

Vasilis chose to merge each ticket to `master`. One ticket is one branch and one pull request, and the next ticket starts after the previous one is merged.

## Consequences

- During the rebuild the live site is partly old and partly new.
- Every pull request must leave the site in a state that can be public.
