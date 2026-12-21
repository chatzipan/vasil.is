# 16. Client logos come from public sources, in one format

Date: 2026-12-21 · Status: accepted

## Context

The page of all projects (`/projects/`) showed the logos of the older clients only. The clients of the new project pages were missing (ticket #22). Vasilis asked to take the missing logos from the internet, in a format like the old ones.

## Decision

### Where the logos come from

| Client | Source |
| --- | --- |
| AXA | Wikimedia Commons, `AXA Logo.svg` |
| RWE | Wikimedia Commons, `RWE Logo 2020.svg` |
| Stadt Zürich | Wikimedia Commons, `Logo Stadt Zürich.svg` |
| Swisscom | Wikimedia Commons, `Swisscom Logo.svg` |
| UBS | English Wikipedia, `UBS Logo.svg` |
| Engel & Völkers | The header of the company's own website |
| HappyHotel | The company's own website |
| Sanitas | Was in the repo already |

A logo is the trademark of its owner. The site shows it only to name a client, as it does with the older logos. If a client asks, the logo goes and the name stays as text.

### The format of a logo file

The file is `src/assets/svgs/<client>_logo.svg`. It follows the older files:

- **A `<title>` with the name of the client.** Screen readers read it.
- **The main shapes use `currentColor`.** They take the colour of the text, so the logo is dark on the light theme and light on the dark theme.
- **No data of the drawing program**, no script and no link to another server.
- **Every id starts with the name of the client**, for example `swisscom-radial-gradient`. All logos are in one page. An id that is in two files points to the wrong shape in one of them.

Four logos needed a decision:

- **AXA.** The square takes the text colour. The letters are cut out of it, so the background of the page shows through them.
- **UBS.** One colour, as in the one-colour version of the logo. The red letters turned dark grey on this page and were hard to read on the dark theme.
- **HappyHotel.** One colour. The file from the website is one shape.
- **Swisscom.** The word takes the text colour. The symbol keeps its colours, because it is drawn with colour gradients.

### The client in stealth

It has no logo, and it is not on this page. A first version showed its neutral name as text after the logos. Vasilis decided on 2026-12-21 to leave it out. Its project page and its card on the home page stay.

### The page

- A new client gets `logo` in `src/content/projects.js`: the key of the logo in `src/components/atoms/Logo.js` and the name of the client.
- The entries are in the order of the alphabet. The order says nothing about time.
- The logos stand in rows: 6 in a row on a wide screen, 4 on a tablet, 3 on a phone. A row that is not full stands in the middle (Vasilis, 2026-12-21).
- The page does not scroll. So all sizes use one unit that gets smaller when the window is low, and the list with the line below it always fits on one screen.

## Consequences

- `scripts/logos.test.js` checks the logo files and that only the client in stealth has no logo.
- `npm run qa` checks on `/projects/` and `/de/projects/` that every client is there and that the list fits on the first screen.
- The page has 22 logos now. More logos need smaller sizes or a page that scrolls.
- The logos are not links (Vasilis, 2026-12-21). Only some clients have a project page.
- The logos in the colour panel of the new project pages: `docs/adr/0017-the-colour-panel-shows-the-logo.md`.
