---
name: spec-requirements
description: Step 2 of the SDD playbook — write or update the requirements (docs/requirements.md, REQ-## and CON-##) from the brief, check them against it, and record approval. Use when the owner wants to list what the product must do, or add, change or drop a requirement.
---

# spec-requirements — Step 2: Requirements

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** `docs/_templates/requirements.md`. **Output:** `docs/requirements.md`.
**Inputs:** `docs/brief.md` (must be Approved; if missing or Draft, do `/spec-brief` first). **Gate:** brief first.

## Steps
1. Draft one line per ability (REQ-##) and per general condition (CON-##: limits, devices, privacy, cost, speed, languages). Each line must be checkable later, written from the user's point of view, no tech names.
2. Updating an existing list: keep every ID; never renumber or reuse. Dropped lines are struck through with the reason. An Approved file that changes goes back to Draft and needs re-approval; if features already exist, use `/spec-change`.
3. Mark vague lines ("fast", "easy", "secure"). Ask at most 5 questions, each with options and your recommendation, to make them checkable.
4. Check against the brief: everything under "What" is covered; nothing contradicts "Not in scope"; every limit in the brief became a CON-##. Report each mismatch.
5. Show the owner the list in plain words and ask for agreement; write the agreed version as Draft.
6. Only on a clear yes: Status Approved with approval line (date + owner name). Re-approval: new date first, history kept.
7. Commit locally as `AGENTS.md` → Git says (e.g. `requirements: approved`).
8. Suggest a grouping into features (F-01, F-02...): smallest useful first; each feature buildable in a few sessions; list which REQ each serves. This is a suggestion, not a feature file.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] Every brief "What" item is covered by a REQ
- [ ] Nothing contradicts "Not in scope"; every brief limit is a CON-##
- [ ] Each line is checkable and free of tech names
- [ ] Feature grouping suggested
- [ ] Status Approved with approval line (only if the owner said yes)
- [ ] Local commit made after approval

**Next:** `/spec-design`.
