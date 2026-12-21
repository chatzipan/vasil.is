# 10. Search and sharing data come from one place

Date: 2026-12-21 · Status: accepted, changed by ADR 0011 (Greek was removed)

## Context

Every page had the same English description, in all three languages. The address for sharing (`og:url`) was always the home page. The share image was a picture of old client logos. The site had no `robots.txt` and no structured data (data in the page that tells a search engine who the site is about). The sitemap listed all pages, but it did not say which pages are the same page in another language.

Each page set its own title, so the titles had different forms.

## Decision

`src/content/seo.js` builds the title and the description of every page from the texts that the page shows: the name and the summary of a project, the headline and the intro of the home page, the first "About" paragraph. `src/components/organisms/layout/Seo.js` writes them into the page. No page sets its own title.

- **Title.** A page: "Page name · Vasilis Chatzipanagiotis". The home page: the name and the headline. On Greek pages the name is in Greek.
- **Description.** At most 180 characters. A longer text is cut after a full sentence or after a word.
- **Addresses.** Every page names its own address (`canonical`) and its address in each language (`hreflang`). The sitemap does the same.
- **Share image.** One picture for all pages: `static/og-image.png`, 1200 x 630 pixels, with the name, the headline and the intro. `scripts/make-share-image.js` draws it from the texts in `src/content/site.js`.
- **Structured data.** The home page has a `Person` and a `WebSite` entry (JSON-LD). The person entry has the name, the job title, the intro, the stack, the spoken languages and the links to LinkedIn and GitHub. It has no phone number, no postal address, no email address and no employer.
- **`robots.txt`.** It allows every page and names the sitemap.
- The `keywords` tag is removed. Search engines do not read it, and its words were out of date.

## Consequences

- A change of a text in `src/content/site.js` or `src/content/projects.js` changes the description too. The share image is the exception: run `node scripts/make-share-image.js` after a change of the name, the headline or the intro.
- A new page that is not a project page needs its title and description in `src/content/seo.js`. Without them it gets the title and the description of the home page, and the test "no two pages of one language share a title or a description" fails.
- `scripts/seo.test.js` checks the titles, the descriptions, the addresses, the structured data, the share image and `robots.txt`.
- The share image is in English for all languages.
- Netlify marks its preview addresses as "do not index" by itself, so `robots.txt` can be the same file everywhere.
