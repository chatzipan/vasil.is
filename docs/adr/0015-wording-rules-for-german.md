# 15. Wording rules for German

Date: 2026-12-21 · Status: accepted

## Context

The German ticket read every German text of the site. The texts were complete and used Swiss spelling. But they did not agree with each other:

- Some texts said "AI" ("AI-Plattform"), others said "KI" ("KI-Startup").
- The new pages said "Sie". The old "About" page said "du" ("Lass uns …"), and "All projects" said "Sie" and "ihr" in the same heading.
- The old "About" page had grammar errors.
- Some labels were English on German pages: the theme switch, the alt text of the logos, and five entries of the stack lists that are words and not product names.

## Decision

- **"KI" in compound words**: "KI-Agenten", "KI-Code-Review". The German source texts of Vasilis use "KI". Names stay as they are: "AI Agentic Engineer", "Vercel AI SDK".
- **The reader is "Sie".**
- **Stack entries that are words get a German form**, for example "Vision-Language-Modelle" and "Barrierefreiheit (WCAG 2.1 AA)". Product names are the same in both languages. A stack entry is a string, or an object with `en` and `de`.
- **The language switch has its name in the language it leads to**: "Auf Deutsch wechseln" on English pages, "Switch to English" on German pages, with a `lang` attribute. The visitor who needs the switch may not read the language of the page.
- **The label of the sector is "Branche"**, not "Bereich".
- The German of the old "About" page was corrected. Its statements did not change.
- Fourteen text keys that no page used were removed from the files in `src/locales/`.

## Consequences

- `npm test` fails when a German text has "AI-" in a compound word, or addresses the reader with "du" or "ihr".
- The structured data for search engines keeps the English stack names.
- Most German sentences of the new pages are translations or rewrites: the German source is written as short CV lines. A private review list marks every text. Vasilis reads it. His changes come in a later pull request.
