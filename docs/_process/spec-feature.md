---
name: spec-feature
description: Step 5 of the SDD playbook — write or revise a feature (docs/features/F-##-<name>.md) with a real example and checkable done conditions, and record approval. Use when the owner wants to describe, review or approve a feature.
---

# spec-feature — Step 5: Feature

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** `docs/_templates/feature.md`. **Output:** `docs/features/F-##-<name>.md`.
**Inputs:** `docs/requirements.md`, design (if any), decisions, existing features.
**Gates:** none to write or approve. Writing and approving features before the skeleton exists is allowed (`AGENTS.md` hard rule 2 only blocks plan and build). Changing an Approved or Done feature goes through `/spec-change`; re-approval after a change happens here.

## Write or revise
1. Pick the REQ(s) it serves. New feature: next free F-##. Check it does not overlap another feature and is not too big (more than a few sessions of work); suggest a split if so.
2. Ask at most 5 questions, with options and your recommendation. Unclear items go to "Open questions".
3. Write it so nobody has to guess:
   - an **example with real values** (e.g. "add 45,000 for lunch on 3 Mar");
   - the **information shown and stored** (fields, with type and limits);
   - the **screens or places** involved;
   - **special and error cases** (empty input, too long, duplicate, no connection, ...);
   - **done conditions** as "When … then …" with concrete values, numbered `#1, #2…`, never renumbered or reused.
4. A hard-to-undo choice: propose `/spec-decision`; do not choose silently.
5. Optionally offer `/spec-prototype` so the owner can see and click the screens first.
6. Status Draft.

## Approve
1. Go through the template's "Before approval checklist" item by item (do not copy it here; the template is the source) and report each item PASS / FAIL. Open questions must be empty.
2. Offer `/spec-review spec F-##` (fresh context), especially for big or risky features.
3. Show a plain summary: what the user can do, the example, the done conditions. Ask for a clear yes.
4. Only on that yes: Status Approved + approval line (date + owner name from `AGENTS.md` → Owner). Silence or "looks fine so far" is not yes. Re-approval after a change: new date first, history kept.
5. Commit locally as `AGENTS.md` → Git says (e.g. `F-02: approved`).

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] Example with real values, fields, screens, special and error cases present
- [ ] Every done condition is "When … then …", concrete and checkable
- [ ] Serves at least one REQ; no overlap with other features; no open questions
- [ ] Template's "Before approval checklist" gone through and reported
- [ ] Status Approved with approval line (only if the owner said yes)
- [ ] Local commit made after approval

**Next:** `/spec-plan F-##` once the skeleton exists (SETUP, RUN, TEST in `AGENTS.md` → Commands with a **Proven** line showing PASS); otherwise `/spec-skeleton` first, or the next `/spec-feature`.
