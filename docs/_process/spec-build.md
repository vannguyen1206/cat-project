---
name: spec-build
description: Step 7 of the SDD playbook — build the tasks of a planned, approved feature test-first, one at a time, keeping the full test suite green, with evidence and a local commit per task; also the single entry point for fixes from reviews, failed done conditions, bugs and changes. Use when the owner wants a feature built, continued or fixed.
---

# spec-build — Step 7: Build

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** none (updates `docs/plans/F-##-plan.md`). **Argument:** F-##, optionally with what to fix (R-## #k, F-## #n, B-##, CH-##).
**Inputs:** the feature, its plan, `AGENTS.md` → Commands.
**Gates:** hard rule 2 (SETUP, RUN, TEST exist in `AGENTS.md` → Commands and the **Proven** line shows PASS for SETUP, TEST and RUN; else `/spec-skeleton`), hard rule 3 (feature Approved, or Done when fixing B-##, R-## or CH-##; plan exists, else `/spec-plan`), hard rule 4 (test first, never leave it broken). Stop if the feature went back to Draft.

## Step 0 — start green
Run the full TEST (and BUILD / CHECK when set) before touching anything; this also confirms the Proven line still holds. If it is not green, report what fails and do not start; the failure is fixed first (as a bug via `/spec-bug`, or as a fix task below).

## Fixes enter as tasks
If called with a review finding (R-## #k), a failed done condition (F-## #n), a bug (B-##) or an applied change (CH-##): first add a new T-## to the plan (next free number) with Covers = that ID and the tests it will write, status To do — unless the plan already has a To do T-## whose Covers names that ID; then use that one. Then run the normal loop below. Never fix outside a task.

## The loop — one task at a time, in plan order
Exactly one task is Doing at any time.
1. Set the task Doing.
2. Write the task's tests first ("Tests written in this task"), named or commented with feature and condition (e.g. `F-01 #2`). Run them: they must **FAIL for the expected reason** (missing behaviour, not a typo or import error). If they fail for the wrong reason, fix the test and rerun.
3. Write the code. Run the task's tests until they PASS.
4. Run the full TEST (and BUILD / CHECK when set). Everything must pass.
5. Record evidence in the plan's **Evidence** column for this task: red seen (the failing reason), full TEST result (passed/failed counts), BUILD / CHECK result if set.
6. Only then set the task Done. Commit locally as `AGENTS.md` → Git says (e.g. `F-01 T-03: <what>`). Tell the owner in one plain line what now works.

## Rules
- Still red after reasonable attempts: set the task Blocked, report what failed and why, and stop. Never weaken, delete or skip a test without the owner's agreement.
- Spec wrong or incomplete: stop, explain, ask; the fix goes through `/spec-change` (documents first), never a quietly different build.
- Small, reversible choices: make and mention. Hard-to-undo: stop, `/spec-decision`.
- Report each result as PASS / FAIL / NOT RUN, only for what you ran in this session.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] Gates held: Proven line with PASS for SETUP, TEST, RUN; feature Approved (or Done, for a fix)
- [ ] Full TEST was green before starting (step 0)
- [ ] Every fix request became its own T-## before any code
- [ ] Never more than one task Doing
- [ ] Each task's tests were seen FAIL for the expected reason, then PASS; evidence recorded in the plan
- [ ] Full TEST (and BUILD / CHECK when set) passes now
- [ ] Every task Done (or Blocked with the reason reported); local commit after each Done task
- [ ] Every done condition has a named test

**Next:** `/spec-accept F-##` (or back to `/spec-accept` if this was a fix it asked for).
