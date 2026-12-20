<!--
TEMPLATE — Step 6: Plan (/spec-plan F-##); tasks updated during step 7.
File name: docs/plans/F-##-plan.md
Write the filled document in the owner's language, headings and status words included (see AGENTS.md → Status words).
Only for a feature whose Status is Approved (or Done, for fixes from bugs, reviews and changes).
RULE: every done condition has at least one test scenario and at least one task. Test types and tooling used here must exist in design.md → How to run and test.
If the feature changes later: keep this file, adjust it, and reset affected results in the acceptance file to NOT RUN.
Done when: the owner has seen the plan, and every done condition is covered by scenarios and tasks.
-->
# Plan — F-## <Feature name>

**Feature:** ../features/F-##-<short-name>.md
**Updated:** <yyyy-mm-dd>

## Technical approach
<!-- Plain words first. Which parts of the app change, new data or fields, new screens, decisions (D-##) relied on. -->
- Parts changed: <...>
- New data / fields: <...>
- New screens: <...>
- Decisions relied on: D-##

## Test scenarios
<!-- One row per done condition at least. Written before the tasks. Type: automatic unit / integration / end-to-end (browser), or by hand. Tooling: the tool named in design.md for that type. Tests that depend on time, date, time zone or randomness must pin them (fixed clock / time zone / seed): say how.
Security checks from docs/security.md that concern this feature get a row too (Done condition column: "Security 2" = check 2 in security.md): an automatic test or command, or an owner check with exact steps. -->
| Done condition | Test name | Type | Tooling | Expected |
|---|---|---|---|---|
| F-## #1 | <test name> | automatic unit | <tool from design.md> | <...> |
| Security 2 | <check name, e.g. "no secret key in the code"> | automatic command (or owner check) | <command, or the owner's exact steps> | <e.g. the command prints nothing> |

## Tasks
<!--
Rules: small, in order. Exactly one task Doing at a time.
Each test belongs to exactly one task: the last task it needs, so the whole suite is green after every task.
Per task: write its tests first and see them FAIL for the expected reason, then code until they pass, then run the FULL TEST command (and BUILD / CHECK when set).
Fixes from reviews, bugs, changes and failed acceptance enter as NEW tasks (never edit a Done task) with Covers such as `R-01 #2`, `B-01`, `CH-01`, `F-01 #3`.
Status: To do / Doing / Done / Blocked.
Evidence (filled when Done): red seen: <the reason it failed first>; full TEST: <n passed>; BUILD/CHECK: <result>.
-->
| T-## | What | Covers | Tests written in this task | Status | Evidence |
|---|---|---|---|---|---|
| T-01 | <...> | F-## #1 | <test names> | To do | |

## Risks / unknowns
<!-- Things that might go wrong or that we do not know yet. -->
- <...>

## Notes
<!-- Surprises, shortcuts taken, follow-ups. -->
