# 18. The home page has the "Projects" button

Date: 2026-12-21 · Status: accepted

## Context

The project pages, the About page and the page of all projects have a "Projects" button in the left bar. It opens the menu with all project pages. The home page did not have it. Vasilis asked to show it there too (ticket #34).

## Decision

The left bar of the home page shows the "Projects" button. It opens the same menu as on the other pages.

- **Only the button is new.** The home page gets no "home" link and no arrows to the next and the previous project. They make no sense there.
- **The home page is longer than the screen.** As on the new project pages, the page scrolls to the top when the menu opens, because the menu is at the top of the page.
- **"All projects" in the menu is in German on the German pages.** Before, this one line was English everywhere.

## Consequences

- The home page has two ways to the project pages: the cards under "Selected work" and the menu.
- The Tab key has one more stop on the home page.
- `npm run qa` checks on the home page, in English and German, on a desktop and a phone screen: the button is there, it opens the menu, and a link in the menu leads to a project page.
