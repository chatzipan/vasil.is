# 1. Upgrade Gatsby 2 in place to Gatsby 5

Date: 2026-12-20 · Status: accepted

## Context

The site ran on Gatsby 2.13 from 2019. It built only with Node 10 and an old `node_modules` folder; a clean install failed. Three options were on the table: keep Gatsby 2, upgrade to Gatsby 5, or rebuild on another static framework. The audit recommended a rebuild.

## Decision

Vasilis chose the upgrade in place: Gatsby 5, React 18, Node 24, npm.

## Consequences

- The existing components, styles and look stay.
- Plugins without Gatsby 5 or React 18 support were replaced. `gatsby-plugin-transition-link` became a small local `TransitionLink`; node-sass and `gatsby-image` were removed.
- Gatsby receives few updates. A later move to another framework stays possible, because the site is small.
