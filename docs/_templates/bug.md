<!--
TEMPLATE — Loop: Bug (/spec-bug).
File name: docs/bugs/B-##-<short-name>.md
Write the filled document in the owner's language, headings and status words included (see AGENTS.md → Status words).
Fix flow: write a regression test first and see it FAIL; the fix enters the affected feature's plan as a new task T-## (Covers: B-##); then fix and run the full TEST command.
Done when: Status is Fixed with the test name, check result and date filled in.
-->
# B-## <Short title>

**Status:** Open <!-- Open → Fixing → Fixed; or Won't fix (with reason). -->
**Severity:** <!-- choose: Blocker (cannot use the product) / Major (a feature broken) / Minor (small annoyance). -->
**Related:** <!-- F-## #n / REQ-## -->
**Fix task:** <!-- T-## in docs/plans/F-##-plan.md, added by /spec-build when fixing starts. -->
**Environment:** <!-- Where seen: version, device, browser, data. -->

## What happened
<!-- Plain words. -->

## What should happen
<!-- Per the feature or requirement. -->

## Steps to reproduce
<!-- Real values. 1. ... 2. ... -->
1. <...>

## Cause
<!-- Plain words; filled when found. -->

## Fix
<!-- What was changed. -->

## Regression test
- Test name: <...> <!-- written first, seen to FAIL before the fix -->
- Failed before fix: yes / no

## Check result
- Full TEST: PASS / FAIL / NOT RUN
- Date fixed: <yyyy-mm-dd>
