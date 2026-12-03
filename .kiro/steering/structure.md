# Structure

- index.html - Gallery and Vote page
- results.html - Live Results page
- submit.html - Submit a Costume page
- styles.css - Shared mobile-first stylesheet
- app.js - Shared logic: seed data, SVG art, voting, ranking, submit handling
- README.md - Run and storage notes
- BUILD-NOTE.md - File list and acceptance evidence
- .kiro/specs/pumpkin-poll-spec.md - The spec
- .kiro/steering/ - Short steering notes (product, tech, structure)

Shared behaviour lives in app.js so all three pages stay in sync. Page-specific rendering is guarded by element presence checks.
