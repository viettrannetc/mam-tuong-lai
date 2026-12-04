# Mầm — Grade 4 pilot

Static, buildless learning prototype. Serve `dist/` with an HTTP server; `npm test` runs the native Node test suite. No package installation required.

## Scope

- Grade4 is the default experience, with four Math and four English mini-lessons.
- 40 original questions across practice, diagnostic and initial checkpoints, plus generated checkpoint variations. All are authored pilot material, not school/Cambridge exam papers or validated full-year curriculum.
- Math: fractions, same-denominator operations, rectangle perimeter/area, two-step word problems.
- English: directions, simple descriptions, short reading and sequence. Optional device English TTS is listening practice only; no speaking or independent listening assessment.
- Distinct assisted practice and unassisted checkpoint flows; cautious skill evidence, weak-skill recommendations, pause/resume, local notes, backup export and confirmed import.
- Robot grid: one/two-package modes, command queue, obstacles, wrong destination behavior, replay and alternate map. Game activity never awards Math/English competence.
- Legacy AI literacy pages are retained at `ai-journey.html`; prior storage key remains untouched.

## Data and claims

One local profile per browser, key `mam.grade4.learning.v1`. No server-side learner database or true child/parent permissions; shared-browser users can see local material. Corrupt data is not overwritten silently. Backup may contain learner notes; export is explicit. No direct model API or live AI tutoring; the UI states this. Current sharing audience is inherited from the existing private Site.

Reading lessons does not equal mastery. Two latest unseen checkpoint items correct without hints permit only “Tự làm được trong bài mẫu”; repeated prompt/options/passage signatures cannot award new-item evidence. This is a heuristic, not psychometric validation. Different item difficulty and transfer are not calibrated. Scores are not CEFR, school rankings or predicted admissions outcomes.

## Validation

Native tests cover question bank structure, cautious evidence, recommendation, invalid data rejection and delivery state invariants. Browser QA covered diagnostic completion, pause/reload/resume, wrong and right practice feedback, English8-item checkpoint and persisted skill view, local desktop/mobile layout, robot8-step win and parent view. No real-child usability or independent educator validation has occurred.
