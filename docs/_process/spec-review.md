---
name: spec-review
description: Independent review of a feature spec, the design, a plan or code in an SDD-playbook project, run in a fresh context, producing docs/reviews/R-##-<target>.md with numbered findings and a GO or FIX FIRST verdict. Use before approving something important, during acceptance, or when the owner wants a second opinion.
---

# spec-review — Independent review

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Usage:** `/spec-review <spec|design|plan|code> <target>` (e.g. `spec F-02`, `design`, `plan F-02`, `code F-02`); after fixes, `/spec-review re-check R-##`.
**Template:** `docs/_templates/review.md`. **Output:** `docs/reviews/R-##-<target>.md` (next free number).

## Independence (mandatory)
Run the review in a fresh context, e.g. a subagent if your tool has one. Give it only the file paths and the checklist for the mode below; do **not** pass your own summary or opinion. Tell it to read the files itself and return numbered findings.
If your tool cannot start a fresh context, write a copy-paste prompt for the owner instead: the list of file paths to read, the checklist for the mode below, the finding format (numbered, severity Blocker / Major / Minor, where, problem, suggested fix) and the GO / FIX FIRST rule, with "read the files yourself; you have no other information". Ask the owner to paste it into a new chat or another AI tool and bring back the answer; write that answer into the R-## file as an independent review (Reviewer: the tool the owner used).
Only if the owner declines that, mark the review "not independent" in the file and tell the owner plainly: "This review is not independent: I wrote or read these files myself. It counts only if you explicitly accept it."

## Checklists
- **spec** (one feature, `docs/features/F-##`): example with real values; fields shown or stored; screens or places named; special and error cases covered; every done condition is "When … then …" with concrete values and checkable; no open questions; consistent with requirements, design and decisions; **overlaps or conflicts with every other feature** (same data, same screen, contradicting rules) checked.
- **design** (`docs/design.md`): every REQ and CON covered; where it runs for users, how it gets there and the cost written and within the CON limits; choices fit the owner's limits (budget, skills, tools); simplest thing that works; SETUP / RUN / TEST / BUILD planned; a test tool named for every test type needed; security basics (secrets, access, personal data) and the `/spec-security` need considered.
- **plan** (`docs/plans/F-##-plan.md`): every done condition has a test scenario and a task; every test written by exactly one task; tasks small and in a sensible order; time / date / time zone / random-dependent tests pinned; test types have tools in the design; approach consistent with design and decisions.
- **code** (the feature's code and tests): does exactly what the feature says, no more, no less; tests really check the done conditions and would fail if the code were broken; no skipped or weakened tests; errors handled as specified; no secrets in code; no obvious security problems (injection, missing access checks, unsafe input); readable code.

## Steps
1. Choose mode and target; collect file paths: the target, its upstream documents (requirements, design, decisions, the feature), and for code the `src/` and `tests/` files; for spec also the other feature files.
2. Run the review as above.
3. Write the file: scope, files read, independent or not, findings numbered 1..n each with severity (Blocker / Major / Minor), where, what is wrong, suggested fix, status Open. The verdict starts empty.
4. Set the verdict: **FIX FIRST** while any Blocker or Major finding is Open; otherwise **GO**. A "not independent" review counts as GO only with the owner's explicit acceptance, recorded in the file.
5. Tell the owner the verdict and the top findings in plain words. Do not fix or approve anything in this skill.

## Re-check (after fixes)
When findings were fixed, re-check the **same** R-## file (`/spec-review re-check R-##`), again in a fresh context (or the copy-paste prompt above): give it the R-## file and the current files, nothing else. For each finding it sets the status: Fixed (seen fixed in the files), still Open, or Accepted by owner (only the owner's explicit choice, recorded). New problems found are added as new numbered findings. Fill the file's Re-check section: date, each finding's status, the new verdict by the same rule. The file's Verdict line shows the latest verdict. Acceptance counts a GO only from a re-check made after the last code change for findings.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] Review ran in a fresh context (or via the owner's copy-paste prompt), or the file says "not independent" because the owner declined that, and the owner was told
- [ ] Every checklist line for the mode applied
- [ ] R-## file written with numbered findings, severities and statuses
- [ ] Verdict set by the rule (FIX FIRST while any Blocker/Major is Open)
- [ ] Owner informed in plain words
- [ ] For a re-check: Re-check section filled (date, every finding's status, new verdict), fresh context again

**Next:** fix the findings (`/spec-feature`, `/spec-design`, `/spec-plan`, or `/spec-build F-##` with `R-## #k` for code), then `/spec-review re-check R-##` (always after code changed for findings).
