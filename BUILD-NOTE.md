# PumpkinPoll - Build Note

Built 2026-12-03 (America/Edmonton) for the Kiroween hackathon, SpecSkeleton, Skeleton Crew category. Submission deadline for the whole entry: 2026-12-04 16:00 Alberta time.

## Files created

All files are under `~/workspace/kiroween/staging-pumpkin-poll/`:

- `index.html` - Gallery and Vote page (card wall + vote buttons + category filters + total vote count)
- `results.html` - Live Results page (ranking by votes, highest first)
- `submit.html` - Submit a Costume page (name, category, optional image upload)
- `styles.css` - Shared mobile-first stylesheet, dark purple/orange Halloween palette
- `app.js` - Shared vanilla JavaScript: seed data, 8 original inline SVG illustrations, localStorage voting, live ranking, submit handling
- `README.md` - What the app is, how to run it, how voting/storage works
- `BUILD-NOTE.md` - This file
- `.kiro/specs/pumpkin-poll-spec.md` - Copy of the spec text from the build brief
- `.kiro/steering/product.md` - Product steering note
- `.kiro/steering/tech.md` - Technical steering note
- `.kiro/steering/structure.md` - Structure steering note

No other files were created. No files were read, copied, or executed from `~/workspace/kiroween/spec-skeleton*`. No git commands, no installs, no network fetches were used.

## How each acceptance criterion is met

1. Vote without login
   - There is no login, account, or sign-in anywhere in the app. The Vote button on `index.html` works immediately for any visitor. Evidence: `app.js` vote() has no auth check; no login form exists in any HTML file.

2. Count changes immediately
   - Clicking Vote increments the stored count in `pumpkinpoll_counts_v1` and calls `renderGallery()` at once, which re-renders the card with the new count and the total at the top of the page. Evidence: `app.js`, click handler in `renderGallery()` calls `vote(id)` then `renderGallery()` and `renderTotal()`.

3. Voted state survives reload
   - Voted costume ids are saved in `pumpkinpoll_voted_v1` in localStorage at vote time. On every page load, `renderGallery()` reads that list and renders a disabled "Voted" button plus "You voted for this costume" for each voted costume. Evidence: `app.js`, `getVoted()` / `renderGallery()`.

4. No horizontal scrolling at 375px
   - Mobile-first CSS: `box-sizing: border-box` on all elements, `overflow-x: hidden` on body, `.wrap` max-width 960px with 16px side padding, single-column grid below 600px, `min-width: 0` on cards and rank items, `flex-wrap: wrap` on nav and filters, vote buttons `width: 100%`, images/SVG `width: 100%; height: auto`. Evidence: `styles.css`. Not verified in a live browser (see below).

5. Pages exist and are reachable by link
   - `index.html` (Gallery and Vote), `results.html` (Results), `submit.html` (Submit a Costume). Every page carries the same header nav with relative links to all three pages (`index.html`, `results.html`, `submit.html`). No absolute paths are used anywhere.

6. Results page ranks live by votes
   - `results.html` renders from `allCostumes()` sorted descending by votes on every load (`renderResults()` in `app.js`), with rank number, category, vote count, and a proportional bar. A vote cast on the gallery changes the stored count, so the next visit to Results shows the new order.

7. Submit form adds the new costume
   - `submit.html` form takes name (required), category (Funniest / Scariest / Most Creative), and an optional image file. On submit, the entry is saved to `pumpkinpoll_custom_v1` with 0 votes, a success message appears, and the costume appears in the gallery (`allCostumes()` merges seed + custom) and in the results ranking. An uploaded image is stored as a data URL in localStorage via FileReader; with no image, a default pumpkin illustration is used.

8. Seed content exact
   - The 8 costumes in `app.js` SEED match the brief exactly: Zombie Accountant (Funniest, 12), Haunted Scarecrow (Scariest, 9), Galaxy Witch (Most Creative, 15), Pumpkin King (Scariest, 7), Disco Skeleton (Funniest, 11), Cyber Vampire (Most Creative, 14), Tiny Ghost (Funniest, 18), Shadow Wraith (Scariest, 6).

9. Original images, no emoji
   - 8 distinct original inline SVG illustrations in `app.js` (`svgFor`), one per costume. No emoji anywhere in code or visible strings. No external images.

10. English only, zero non-ASCII
    - All code and user-visible strings are English ASCII only. Checked by byte scan (see Verification below).

11. Static, relative paths, GitHub Pages subpath safe
    - Zero build step, zero dependencies, zero network fetches. Asset references are `styles.css` and `app.js` (relative); page links are `index.html`, `results.html`, `submit.html` (relative). No absolute paths such as `/costumes/...` or `/_next/...` appear anywhere.

12. Mobile-first visual style
    - Dark purple (`#1a0b2e`, `#2d1155`) and orange (`#ff7518`, `#ff9f1c`) Halloween palette, single-column cards on phones, 2 columns at 600px+, 3 columns at 900px+.

## Verification done (by reading files, no code executed)

- Listed all files in the staging folder; 11 files total.
- Read back `index.html`, `results.html`, `submit.html`, `styles.css`, `app.js` after writing.
- Byte scan for non-ASCII characters across all created files: 0 non-ASCII bytes found (command: `grep -rP '[^\x00-\x7F]'` over the staging folder, no matches).
- Byte scan for emoji: none found (covered by the non-ASCII scan).
- Scan for absolute paths: `grep -rn '"/' ` and `href="/` / `src="/` over HTML/JS/CSS: no matches. All links are relative.
- Scan for external fetches: no `http://` or `https://` asset references in HTML/CSS/JS. The single `http://www.w3.org/2000/svg` string in `app.js` is the SVG XML namespace identifier inside the inline-SVG markup, not a fetched asset. The only other URL is the example GitHub Pages address inside README.md prose, not a fetched asset.
- Seed check: all 8 names, categories, and starting votes present in `app.js` SEED and in README.md.

## What was NOT verified

- Live browser click-testing was NOT done. Per the brief, the coordinator will do live browser click-testing after deploy approval. In particular, the following were validated by reading code only, not by running it in a browser:
  - Tapping Vote and seeing the count change on screen
  - Voted state surviving an actual browser reload
  - Results order changing after a vote
  - Submit form adding a costume and showing it in the gallery
  - No horizontal scrolling at an actual 375px viewport
  - Rendering of the 8 SVG illustrations in a real browser
- No code was executed during this build, per the safety constraints (no running a server, no browser, no Node, no test runner).
