# vasil.is

Public portfolio of Vasilis Chatzipanagiotis. Gatsby 5, static output, hosted on Netlify.

## Hard rules

These four rules override everything else.

1. **One client is in stealth.** It appears only as "German AI startup (stealth)", under the id `stealth-ai`, and its work is described as "vision-language models on technical documents". Its real names exist only in `private/`. This holds for committed files, the built site, commit messages, branch names, pull requests, issues, image file names and alt text.
2. **The site is not a timeline.** Work from 2020 onward appears without a date, a duration or an order that implies chronology, and nothing says where Vasilis works "currently". Work before 2020 may show a single year.
3. **The CV is sent on request only.** The site offers a "Request CV" mail link. It serves no CV file.
4. **Every fact has a source.** Facts, numbers and technologies come from `master.yaml`. A missing fact becomes a question to Vasilis.

## Private material

The GitHub repo is public. `private/` and `master.yaml` are gitignored and stay on this machine.

- `private/Brief rebuild vasil.is (export).md` is the brief. Read it before any work on content or structure: it holds the page list, the decisions taken so far and the extra limits for the stealth entry.
- `master.yaml` is the source of facts for rule 4. It is read by hand; no script uses it.
- `private/banned-terms.txt` is the word list of the guard.

## Guard

`npm run check:public` fails when a banned term is in committed files or in `public/`. Git hooks run it on every commit and every commit message, and `gatsby build` runs it on the build output. A failure means private text reached a public place: remove that text and keep the guard as it is. Background: `docs/adr/0003-public-content-guard.md`.

## QA

- `npm test` runs the unit tests. They need no build.
- `npm run qa` opens every built page in Chrome and checks it: content, language, accessibility (axe, WCAG 2.1 AA), keyboard, reduced motion, no request to another server, no PDF. Run `npm run build` first.
- `npm run qa:lighthouse` runs Lighthouse on one page of each kind. Every category needs 95 or more.
- Run all three before asking for a merge. Background: `docs/adr/0012-qa-checks-in-a-real-browser.md`.
- `npm run build` empties the Gatsby cache first, and on Netlify the adapter in `gatsby-config.js` runs without its cache. Keep both: with a warm cache, a change in a CSS file does not reach the pages. Background: `docs/adr/0013-every-build-starts-with-an-empty-cache.md`.

## Workflow

- One ticket (a GitHub issue) is one branch and one pull request. The next ticket starts after the previous pull request is merged.
- A merge to `master` is live on vasil.is within minutes. Vasilis approves every merge.
- Texts exist in English and German (Swiss spelling). A new text needs both. Background: `docs/adr/0005-one-url-per-language.md` and `docs/adr/0011-the-site-has-english-and-german.md`.
- German says "Sie" to the reader and "KI" in compound words. Background: `docs/adr/0015-wording-rules-for-german.md`.
- A client logo is an SVG file in one format. Background: `docs/adr/0016-client-logos-in-one-format.md`.
- Every pull request gets a Netlify preview. Check the preview before asking for the merge.
- Record each decision as a short ADR in `docs/adr/`.
