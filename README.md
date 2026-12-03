# PumpkinPoll

A Halloween costume-voting static web app, built for the Kiroween hackathon (SpecSkeleton, Skeleton Crew category).

Vote for the best Halloween costume. No login, no account, no server. One vote per costume, per browser.

## Pages

- `index.html` - Gallery and Vote: costume card wall (image, name, category, votes) with category filters. Tap Vote on a card to vote.
- `results.html` - Live Results: costumes ranked by votes, highest first, with a vote bar for each entry.
- `submit.html` - Submit a Costume: add your own costume (name, category, optional image). It appears in the gallery with 0 votes.

## Seed costumes

1. Zombie Accountant - Funniest - 12 votes
2. Haunted Scarecrow - Scariest - 9 votes
3. Galaxy Witch - Most Creative - 15 votes
4. Pumpkin King - Scariest - 7 votes
5. Disco Skeleton - Funniest - 11 votes
6. Cyber Vampire - Most Creative - 14 votes
7. Tiny Ghost - Funniest - 18 votes
8. Shadow Wraith - Scariest - 6 votes

Categories: Funniest, Scariest, Most Creative.

## How to run

Pure static site. Zero build step, zero external dependencies, zero network fetches for assets. HTML + CSS + vanilla JavaScript only.

Option 1 - open directly:

- Open `index.html` in a browser.

Option 2 - serve statically (recommended, same behaviour as GitHub Pages):

- `python3 -m http.server 8000` from this folder, then open `http://localhost:8000/`
- Or any static host. All links and asset references are relative, so it works from a GitHub Pages project subpath such as `https://mikeaimfirst.github.io/spec-skeleton-pumpkin-poll/`.

## How voting and storage works

All state lives in the browser's localStorage. Nothing is sent to a server.

- `pumpkinpoll_counts_v1` - vote total per costume id. Seeded from the 8 starting counts above on first visit. Each vote adds 1 and saves at once.
- `pumpkinpoll_voted_v1` - list of costume ids this browser has voted for. A costume already in this list shows a disabled "Voted" button and a "You voted for this costume" note, and cannot be voted for again in this browser. This is the one-vote-per-costume-per-browser rule. It survives reload because it is read from localStorage on every page load.
- `pumpkinpoll_custom_v1` - costumes submitted through the form (name, category, optional image). Submitted costumes start at 0 votes and appear in the gallery and in the results ranking.

An uploaded image is read with FileReader as a data URL and stored in `pumpkinpoll_custom_v1`. No file is uploaded anywhere.

To reset the demo, clear localStorage for the site (or run `localStorage.clear()` in the browser console) and reload. The 8 seed costumes return to their starting votes.

## Images

All 8 seed costume illustrations are original inline SVG drawings in `app.js` (`svgFor`). No emoji, no stock photos, no external images.

## Files

- `index.html`, `results.html`, `submit.html` - the three pages
- `styles.css` - shared mobile-first styles
- `app.js` - shared logic: seed data, SVG art, voting, ranking, submit handling
- `.kiro/specs/pumpkin-poll-spec.md` - the spec this app was built to
- `.kiro/steering/product.md`, `.kiro/steering/tech.md`, `.kiro/steering/structure.md` - short steering notes
- `BUILD-NOTE.md` - file list and acceptance-criteria evidence
