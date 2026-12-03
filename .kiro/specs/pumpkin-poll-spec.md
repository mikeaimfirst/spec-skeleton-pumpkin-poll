# PumpkinPoll Spec

## What to build

A Halloween costume-voting static web app.

Pages:

- Gallery (costume card wall: image, name, category, votes)
- Vote (tap a card to vote, voted state shown after)
- Results (live ranking by votes)
- Submit (submit your own costume: name, category, one image)

Data: costume entries (name, image, category); vote counts.

Voting rule: one vote per costume per browser, stored in localStorage; no login.

Categories: Funniest, Scariest, Most Creative.

Acceptance: vote without login; count changes immediately; voted state survives reload; no horizontal scrolling at 375px.

## Seed content (8 costumes)

1. Zombie Accountant - Funniest - 12 votes
2. Haunted Scarecrow - Scariest - 9 votes
3. Galaxy Witch - Most Creative - 15 votes
4. Pumpkin King - Scariest - 7 votes
5. Disco Skeleton - Funniest - 11 votes
6. Cyber Vampire - Most Creative - 14 votes
7. Tiny Ghost - Funniest - 18 votes
8. Shadow Wraith - Scariest - 6 votes

## Technical requirements

- Pure static site, zero build step, zero external dependencies, zero network fetches for assets. HTML + CSS + vanilla JS only.
- Must work when served from a GitHub Pages PROJECT subpath, so use RELATIVE paths only - never absolute paths like /costumes/... or /_next/....
- Multi-page is fine (index.html gallery+vote, results.html, submit.html with relative links) or a single-page app - every spec page must exist and be reachable by link.
- Real working function, not a shell: voting updates the count immediately and persists in localStorage; voted state survives reload; results page ranks live by votes; submit form adds the new costume (name + category + optional image upload stored as data URL in localStorage) and it appears in the gallery.
- Costume images: author ORIGINAL inline SVG illustrations (one per costume, simple, charming, distinct). Do NOT use emoji anywhere.
- Code and all user-visible strings: ENGLISH ONLY, zero non-ASCII characters anywhere (no emoji, no curly quotes, no accented letters). Filenames Windows-legal.
- Mobile-first: no horizontal scrolling at 375px. Paper-light visual style is NOT required here - this is a fun Halloween app: dark purple/orange Halloween palette is fine and expected.
- Include a README.md (what the app is, how to run: open index.html or serve statically, how voting/storage works) and a .kiro/ directory with: specs/pumpkin-poll-spec.md (this file), steering/product.md, steering/tech.md, steering/structure.md (each short, a few lines, English only).
- Also write BUILD-NOTE.md listing every file created and how each acceptance criterion is met.
