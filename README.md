# Cloud9 Scout — VALORANT Tactical Scouting, Utility Placement & Operator Profiler

Category: **VALORANT Tactical Scouting, Utility Placement & Operator Profiler**
(Cloud9 x JetBrains: Sky's The Limit Hackathon 2026)

A coach-facing scouting board that turns VOD review into decisions:

1. **Utility placement coverage** — place Smoke / Flash / Recon / Trap on an
   abstract training board; every choke zone gets a live coverage %, a weighted
   coverage score, and explicit gap warnings.
2. **Operator angle profiler** — sightline length, escape route, off-angle and
   exposure count combine into a 0–100 grade with plain-language notes.
3. **Opponent tendency profiler** — enter round counts from your own VOD review
   (A exec / B exec / Mid / Eco rush); get percentages and a stack/default/info
   read.
4. **Exportable scouting report** — recommendations as JSON download or print/PDF.

Demo counts are synthetic and labelled in the UI. The board is an abstract
training diagram, not a VALORANT map asset. No GRID data is required; the
tendency inputs are designed so GRID exports can be pasted in as counts later.

## Run
No dependencies. Serve the folder (ES modules need http):
```bash
python3 -m http.server 4175
# open http://localhost:4175
```
Tests: `node --test test/scout.test.mjs`

## JetBrains tooling
Developed in a JetBrains WebStorm workflow: project is a standard WebStorm
static-web project (`.idea/` run configuration for the built-in server and the
Node test runner is included), code formatted/inspected with WebStorm defaults,
and the methodology write-up in `docs/METHODOLOGY.md` documents the workflow
for the Best AI-Powered Workflow Story bonus. **Before submitting, open the
project in WebStorm once on the entrant's machine and keep a screenshot** —
the hackathon requires building with at least one JetBrains tool, and this
repo alone does not prove that step.

## License
MIT — see LICENSE.
