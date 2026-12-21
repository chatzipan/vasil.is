# 6. The existing project pages stay

Date: 2026-12-20 · Status: accepted

## Context

The site has seven project pages (AboutYou, Oasa.Live, OTTO, SinnerSchrader, Volkswagen, Xing, Zalando) and a page that lists all projects. The plan for the rebuild was to replace them with nine new project pages.

The first version of the new home page had no link to these pages. They still existed, but a visitor could not reach them. Vasilis decided that this work stays on the site.

## Decision

The seven existing project pages and the list of all projects stay. New project pages are added next to them.

The home page links to every project page. An existing page, or a link to it, is removed only when Vasilis says so.

## Consequences

- The old `/projects/...` URLs keep working as they are. They need no redirect.
- "Selected work" on the home page ends with "More projects", which links to the existing pages.
- The list of all projects has to show the old and the new project pages.
- Texts on the old pages that are English in every language stay a known gap.
- The old pages keep their year ranges, for example "2017 - 2019", and the old "About" page keeps the words "currently based in Zurich". Vasilis decided this on 2026-12-21, when the QA ticket asked about hard rule 2.
