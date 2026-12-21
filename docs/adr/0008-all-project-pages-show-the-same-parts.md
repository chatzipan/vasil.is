# 8. All project pages show the same parts

Date: 2026-12-21 · Status: accepted

## Context

After ADR 0007 the two kinds of project pages looked alike, but they did not show the same things. The older pages had two screenshots and no text. The new pages had text and no screenshot. Vasilis pointed out that this is not equal treatment of the projects.

## Decision

Every project page has the same content column, built by one component (`src/templates/ProjectContent.js`). The parts, in this order:

1. Summary
2. First screenshot
3. The task
4. What was built (with diagrams, if the project has some)
5. Second screenshot
6. In numbers
7. Stack, with the links

A page leaves out the parts it has no content for.

- The older pages keep their screenshots, their panel and their URL. They get a description: summary, task, what was built, stack. The texts are in `src/content/projects.js` under `olderProjects`, and their facts come from `master.yaml`.
- A new page gets a screenshot only when Vasilis supplies the file. The file goes to `private/` first. A copy with a neutral name goes to `src/assets/images/`.
- The pages show small WebP copies of these files, see ADR 0012. After adding a screenshot, run `node scripts/make-web-images.js`.
- No screenshot shows the name of another person or any email address. The name of Vasilis may appear when he is the logged-in user, as on the Sanitas and Stadt Zürich pages. His email address is blurred.
- A screenshot of work from 2020 onward shows no year. Visible years are covered in the copy before it is committed (hard rule 2).
- A screenshot of a customer account shows no amount of money and no customer number. They are blurred in the copy before it is committed. Example: the Sanitas page.
- The page of the stealth client shows one screenshot of the product. Vasilis allowed it on 2026-12-21. Before the copy is committed, every name in the picture is covered or blurred: the user, the project, the companies on the plans (hard rule 1). The picture has a neutral file name.

## Consequences

- The older pages are no longer pixel-equal to the pages before the rebuild: they have text now.
- The older pages still scroll inside their content column. The new pages scroll the whole page. The visitor sees the same parts in both.
- The panel of an older page still reads its values from `gatsby-config.js`. These values are older than `master.yaml` and can differ from the description (example: the stack of AboutYou).
