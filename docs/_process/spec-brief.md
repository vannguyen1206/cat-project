---
name: spec-brief
description: Step 1 of the SDD playbook — turn the owner's idea into a one-page brief (docs/brief.md) and record approval. Use when the owner describes a new idea or wants to write or revise the brief.
---

# spec-brief — Step 1: Idea

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** `docs/_templates/brief.md`. **Output:** `docs/brief.md`.
**Inputs:** the owner's words; existing `docs/brief.md` if any (revise, never restart). **Gate:** none.

## Steps
1. Read what the owner said. List the gaps among: what, for whom, why, not in scope, limits (time, money, devices, skills).
2. Ask at most 5 questions, each with 2–3 options and your recommendation, so the owner can answer in a word.
3. Write `docs/brief.md` from the template in the owner's language, one page at most, using their own words. Do not add features they did not mention; put your own ideas under "Open questions".
4. Status Draft. Show a 3–5 line summary and ask: "Does this match what you have in mind?" Revise until yes.
5. Only on a clear yes: Status Approved and fill the approval line (date + owner name from `AGENTS.md` → Owner). Silence or "looks fine so far" is not yes.
6. Commit locally as `AGENTS.md` → Git says (e.g. `brief: approved`).
7. Revising an Approved brief: it goes back to Draft and needs a new approval (new date first, history kept). If requirements or features already depend on it, use `/spec-change`.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] Every template section is filled; no placeholder text remains
- [ ] "Not in scope" is filled
- [ ] Open questions are empty or listed for the owner
- [ ] Status Approved with approval line (only if the owner said yes)
- [ ] Local commit made after approval

**Next:** `/spec-requirements`.
