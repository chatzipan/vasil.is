# 14. The home page shows that it scrolls

Date: 2026-12-21 · Status: accepted

## Context

The hero of the home page fills the whole first screen. Nothing showed that the page goes on below. Vasilis asked for a very minimal sign.

## Decision

A small arrow sits at the bottom of the hero, in the accent colour, in line with the text.

- **It is a link**, `#work`, to the "Selected work" section. So it works with a mouse, a finger and the keyboard, and also without JavaScript. With JavaScript the page glides to the section.
- **It has a name** for screen readers, in English and German: `hero.scrollHint` in `src/content/site.js`.
- **It moves three times, then it stands still.** The moves take less than five seconds in total. Moving content that runs longer needs a pause button (WCAG 2.2.2). For visitors who asked for less motion, it does not move and the page jumps to the section.
- **The hero is as high as the visible screen** (`100svh`). On a phone, `100vh` is higher than the visible screen while the address bar of the browser shows. The arrow would sit below the edge.
- **A section title leaves room above itself** when a link leads to it (`scroll-margin-top`). This also holds for `/#contact`.

## Consequences

- The home page has one more stop of the Tab key.
- `npm run qa` checks on a desktop and a mobile screen, in both languages: the arrow is on the first screen, it has a name, and a click brings the section into view.
- When the hero text is longer than one screen, the arrow sits below the edge. The cut text then shows that the page goes on.
