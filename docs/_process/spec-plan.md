---
name: spec-plan
description: Step 6 of the SDD playbook — plan an approved feature (docs/plans/F-##-plan.md): technical approach, a test scenario for every done condition, small ordered tasks that each write their own tests. Use when the owner wants to plan the work for a feature.
---

# spec-plan — Step 6: Plan

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** `docs/_templates/plan.md`. **Output:** `docs/plans/F-##-plan.md`. **Argument:** F-##.
**Inputs:** the feature, `docs/design.md`, decisions, `docs/security.md` (if any), existing code and tests.
**Gates:** hard rule 2 — SETUP, RUN and TEST exist in `AGENTS.md` → Commands **and** the **Proven** line there shows PASS for SETUP, TEST and RUN; if not, stop and send the owner to `/spec-skeleton`. You may re-run TEST to confirm it is still green. Hard rule 3 — the feature is Approved with its approval line, or Done when planning a fix from a bug, review or change (B-##, R-##, CH-##); if not, stop and send the owner to `/spec-feature`.

## Steps
1. Read the feature, design and decisions. List the done conditions (`F-## #n`) and any security checks from `docs/security.md` that concern this feature (by its wording, e.g. who may see what, input limits, secrets).
2. Write the technical approach, consistent with the design and decisions: parts changed, where in `src/`, new data or fields, new screens. A new hard-to-undo choice: stop and propose `/spec-decision`.
3. Write a **test scenario for every done condition**: setup, action, expected result, with the concrete values from the feature, and its type (unit, integration, browser / end-to-end, or by hand).
   - Every test type used must have its tool named in `docs/design.md`. If not, stop: the design needs `/spec-decision` or `/spec-change` first.
   - Tests that depend on the time, date, time zone or randomness must pin them (fixed clock, fixed time zone, fixed seed), so they give the same result on any machine and any day.
   - Tests use only the fake values from `.env.example`; outside services are replaced by local stand-ins. Checks against the real services are listed as acceptance checks (RUN with the owner's real `.env`).
   - Treat each security check from step 1 like a done condition: a test scenario (or, if it cannot be automated, an owner check with exact steps) and a task that covers it.
4. Split the work into small ordered tasks (T-##), each finishable in one sitting, status To do. Fill each task's "Covers" (the done conditions and security checks) and "Tests written in this task".
   - Each test belongs to **exactly one** task: the last task it needs, so it can pass at the end of that task. Then the full TEST is green after every task (hard rule 4).
   - No task leaves a test written but failing for a later task.
5. Check and report: every done condition and every security check for this feature has a scenario (or owner check) and at least one task; every test in the scenarios is written by exactly one task; no task is too big.
6. If `docs/plans/F-##-plan.md` already exists (re-approval after a change, or a fix): update it. Keep Done tasks and their Evidence; add new T-## (Covers = CH-##, B-## or R-## #k when it is a fix; never renumber); never restart.
7. For risky features offer `/spec-review plan F-##`.
8. Show the owner the task list in a few plain lines; no code details. Commit locally as `AGENTS.md` → Git says (e.g. `F-02: plan`).

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] Commands existed with a **Proven** line showing PASS for SETUP, TEST and RUN; the feature was Approved (or Done, for a fix) before planning
- [ ] Approach matches design and decisions
- [ ] Every done condition has a test scenario with concrete values
- [ ] Every security check from `docs/security.md` that concerns the feature has a scenario (or owner check) and a task
- [ ] Every test type has a tool named in design.md
- [ ] Time / date / time-zone / random-dependent tests pin those values
- [ ] Every test is written by exactly one task; every done condition is covered by a task
- [ ] All tasks small, with a status and an empty Evidence column until built; local commit made

**Next:** `/spec-build F-##`.
