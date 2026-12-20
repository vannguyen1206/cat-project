---
name: spec-bug
description: Record, triage and fix bugs in an SDD-playbook project — B-## with steps to reproduce and severity; the fix enters the build step as a new task with a failing regression test first. Use when the owner reports something broken or wrong, or several bugs are open and need ordering.
---

# spec-bug — When something is broken

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** `docs/_templates/bug.md`. **Output:** `docs/bugs/B-##-<name>.md`.
**Inputs:** the owner's report; the feature(s) and requirements involved; `AGENTS.md` → Commands.

## Record
1. Create B-## (next free number) from the owner's words. Ask for what is missing, at most 5 questions: exact steps **with real values** (what was typed or clicked), what was expected, what happened instead, how often, which device.
2. Link it: the feature and done condition it should satisfy (`F-01 #2`), or the REQ. Set severity: Blocker (cannot use the app, or data is lost or exposed), Major (a feature does not work), Minor (small or cosmetic). Status Open. Commit locally as `AGENTS.md` → Git says.
3. If the bug is in a Done feature: set the result of each affected row in `docs/acceptance/F-##-acceptance.md` (the done conditions and security checks the bug breaks) back to NOT RUN, with a note "reset by B-##". The feature stays Done meanwhile. Say plainly what this bug means for the next release: Blocker, it blocks until fixed (and those rows pass again); Major, it blocks unless you explicitly accept it and it is listed under Known problems; Minor, it never blocks but is listed under Known problems.

## Triage (when more than one bug is Open)
List open bugs by severity, then by how many users or features are hit. Recommend what to fix first and why, in plain words. The owner decides the order.

## Spec gap
If the bug exists because the behaviour was never written down (documents silent or ambiguous), do not decide silently. Tell the owner and open `/spec-change` to add the missing behaviour; the fix then follows that change.

## Fix (status Fixing)
4. Reproduce it with RUN or a test. If you cannot, say so and ask for more detail; do not guess a fix.
5. Hand the fix to `/spec-build F-## B-##` (allowed for a Done feature, since it fixes a bug): it adds a new T-## to the affected feature's plan (Covers = B-##) and runs the normal loop: the **regression test first** (named with the B-## and the `F-## #n` it breaks), seen to **FAIL** for the right reason, then the code, then the full TEST (and BUILD / CHECK when set) green, evidence in the plan, local commit.
6. Record in the B file, in plain words: cause, fix, regression test name, T-##, and the test results seen (red before, green after). Status Fixed.
7. If the feature is Done: run `/spec-accept F-##` for the rows reset in step 3; they must PASS with evidence again. Until then the bug still blocks release.
8. If the owner decides not to fix it: status Won't fix with the reason and date.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] B-## has reproducible steps with real values, link, severity
- [ ] Done feature: affected acceptance rows reset to NOT RUN; release effect told to the owner (Blocker blocks; Major blocks unless accepted and listed; Minor listed only)
- [ ] Done feature: `/spec-accept` re-run for the reset rows after the fix (or NOT RUN, still blocking release)
- [ ] Fix went through `/spec-build` as a new T-## in the affected plan
- [ ] Regression test seen FAIL before the fix and PASS after, this session
- [ ] Full TEST passes
- [ ] Cause and fix recorded; spec gap, if any, handed to `/spec-change`

**Next:** `/spec-accept F-##` again for the affected done condition(s) if the bug was in a Done feature; otherwise continue `/spec-build`.
