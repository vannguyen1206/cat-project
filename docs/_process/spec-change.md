---
name: spec-change
description: Handle a change of mind, or a mismatch between code and documents — record it as CH-##, find everything affected, update documents first, re-approve, then send code work to the build step as new tasks. Use when the owner wants to change, add or drop something, or says the code and the documents disagree.
---

# spec-change — When the owner changes their mind

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

Order is always: **documents → re-approval → code** (`AGENTS.md` hard rule 6).
**Template:** `docs/_templates/change.md`. **Output:** `docs/changes/CH-##-<name>.md` (next free number, status Proposed).
**Inputs:** the owner's request; all of `docs/`; `src/` and `tests/` for impact.

## Steps
1. Restate the change in one sentence and ask the owner to confirm you understood it. Write it in the CH file.
2. Impact analysis. Look through brief, requirements (REQ/CON), design, security, decisions (D), features (F), plans, acceptance results, code and tests. Also find every feature that cites a changed requirement or decision, even if its text does not name the change. List each affected item with its impact in plain words ("F-02 needs a new done condition; the monthly total screen changes"). Say "not affected" for the rest, so the owner sees you looked.
3. Show the list to the owner. Ask for approval of the **change** (clear yes only; record date and owner name; status Approved). If the owner says no: status Rejected, change nothing else. Commit locally as `AGENTS.md` → Git says.
4. Update documents. Keep IDs; never renumber or reuse. Dropped items are struck through with the reason. An overturned decision stays in place, marked Replaced by D-##, with a new D-## (via `/spec-decision`).
5. **Every edited document goes back to Draft and needs re-approval** — brief, requirements, design, security and features alike (re-approval line: new date first, history kept). Features are re-approved with `/spec-feature`; the others with their own step (`/spec-brief`, `/spec-requirements`, `/spec-design`, `/spec-security`). Do not touch plans or code before the affected documents are re-approved.
6. After re-approval: if the approach or test scenarios of a plan change, update it with `/spec-plan F-##` (it adds T-## with Covers = CH-##, keeping old tasks and their evidence); set the result of every affected done condition in `docs/acceptance/` back to NOT RUN. A feature changed by a CH-## is Draft (step 5), not Done: it does not stay Done meanwhile, and becomes Done again only after re-approval, build and `/spec-accept`.
7. Hand code work to `/spec-build F-## CH-##`: it runs the T-## covering CH-## (adding one if the plan has none) through the normal test-first loop.
8. Tick the CH file's follow-up checklist as each item finishes. When all are ticked, status Applied; commit locally.

## Code and documents disagree
Explain the difference in plain words (what the document says, what the code does, who is affected). Ask the owner which is right.
- Documents right: record a CH, then fix the code through `/spec-build` as a new T-##.
- Code right: record a CH, update the documents, re-approve them (step 5).

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] CH-## file has the restated change, the impact list and the owner's approval line (or Rejected)
- [ ] Every affected document updated; no ID renumbered or reused; dropped items struck through
- [ ] Every edited document (brief / requirements / design / security / feature) back to Draft and re-approved before code
- [ ] Every affected plan has a T-## covering the change; affected acceptance results reset to NOT RUN
- [ ] Code work sent to `/spec-build`, never done outside a task
- [ ] Follow-up checklist fully ticked before Applied; local commits made

**Next:** re-approval of each edited document, then `/spec-build F-##`, then `/spec-accept F-##`.
