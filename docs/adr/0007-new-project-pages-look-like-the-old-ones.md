# 7. New project pages look like the old ones

Date: 2026-12-20 · Status: accepted

## Context

The seven existing project pages have one look: the content on the left, and on the right a panel in the colours of the client, with the logo and a short list of facts.

The first version of the nine new project pages was a plain text page in the colours of the home page. The old and the new pages did not look like parts of the same site.

## Decision

A new project page has the same two parts as an old one:

- On the left: the text of the project, its diagrams and, later, its screenshots.
- On the right: a panel with a gradient in the colours of the client. It shows the name of the client, the sector, the position and a short stack.

The colours are stored per project in `src/content/projects.js`. They follow the colours on the client's own website.

Two things differ from the old pages, on purpose:

- The panel shows no "When". Work from 2020 onward carries no date.
- The stealth client gets neutral grey colours. Its brand colours could identify it.

The panel shows the name of the client as text. A logo is used only when Vasilis supplies the file.

## Consequences

- A new project needs its colours next to its texts.
- A new page is longer than the screen. The page scrolls and the panel stays in place.
- On tablet and mobile the panel is above the text, as on the old pages.
