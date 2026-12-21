# 17. The colour panel of a new project page shows the logo

Date: 2026-12-21 · Status: accepted

## Context

The older project pages show the logo of the client at the top of the colour panel. The new project pages showed the name of the client as text there. The logo files exist since ticket #22 (ADR 0016). Vasilis asked for the logos in the panel (ticket #32).

## Decision

A new project page shows the logo of its client at the top of the panel, in white.

- **Which logo:** `logo` of the project in `src/content/projects.js`, the same entry that the page of all projects uses.
- **White:** the logo files use `currentColor`, and the panel sets the colour to white. The AXA logo keeps its red line and the Swisscom logo keeps its coloured symbol.
- **Sanitas:** the file has its own green colours. They do not show on the green panel. A CSS filter makes the logo white there. The file stays as it is, for the page of all projects.
- **The main heading stays.** The page still has one `h1` with the name of the project. It is hidden for the eye when the logo says the same name. Screen readers read the heading and skip the logo (`aria-hidden`).
- **A project with its own name shows it.** "UBS Card Center" is more than "UBS". The name stands as a small line under the logo.
- **The client in stealth has no logo.** Its page keeps the name as text, as before.

## Consequences

- `npm run qa` checks every new project page: a logo in the panel, one main heading with the name, and text instead of a logo for the client in stealth.
- A new client needs a look at its logo on its panel: size and colour.
