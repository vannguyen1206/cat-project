---
name: spec-status
description: Read-only overview of an SDD-playbook project — what is done, in progress, waiting for the owner, not started, and what breaks the AGENTS.md hard rules or is inconsistent. Use when the owner asks where things stand or what to do next.
---

# spec-status — Where are we, what next

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** none; output is chat only. **Read-only:** change no file, commit nothing.
**Inputs:** everything under `docs/`, `AGENTS.md` (Owner, Commands, hard rules), `src/`, `tests/`.

## Steps
1. Read statuses and approval lines from every document: brief, requirements, design, security, decisions, features, plans (task statuses and evidence), acceptance, changes, bugs, reviews, releases.
2. Build the report in the owner's language, plain words, short. Sections:
   - **Done:** features Done (with date); last release.
   - **In progress:** per feature, the step it is at (written, approved, planned, building T-## x of y, accepting) and acceptance counts ("3 of 5 done conditions PASS").
   - **Waiting for the owner:** drafts to approve, Proposed decisions and changes, open questions, findings awaiting the owner, Open Blocker bugs.
   - **Not started:** REQ-## and CON-## that no feature serves.
   - **Problems:** each with the file and the `AGENTS.md` hard rule (by number) or the reason it breaks.
3. Problems to look for (report each check PASS / FAIL / NOT RUN):
   - a. Skeleton work before design Approved (rule 1).
   - b. A plan or build before the skeleton: SETUP / RUN / TEST missing in `AGENTS.md` → Commands, or the **Proven** line missing, still a placeholder, or showing FAIL for SETUP, TEST or RUN (rule 2).
   - c. A plan or build for a feature that is not Approved (rule 3); a Done feature counts only for tasks covering B-##, R-## or CH-##.
   - d. More than one task Doing in any plan (tasks are done one at a time).
   - e. A done condition with no test scenario or no task.
   - f. PASS in an acceptance file, or a Done task in a plan, with no evidence (rule 5).
   - g. REQ / CON with no feature.
   - h. Open Blocker bugs; Done features with Open Blocker/Major bugs (they block release).
   - i. Reviews with verdict FIX FIRST that were never redone; "not independent" reviews without the owner's acceptance.
   - j. Drift between docs and code: code and tests exist for Done features. Run TEST only if it is cheap; otherwise NOT RUN.
   - k. Overlapping or oversized features: suggest a split or merge.
   - l. Old procedures: only if the kit is installed at `~/.claude/skills/spec-*/SKILL.md`, compare those with `docs/_process/spec-*.md`; if they differ, suggest `new-project.sh --refresh`. If the kit is not found, NOT RUN.
   - m. `AGENTS.md` → Owner still shows the `<OWNER_NAME>` placeholder (approval lines cannot name the owner): flag it; the owner's name must be asked and filled in.
   - n. A review whose findings led to code changes but has no later re-check; an acceptance PASS whose evidence is neither from a session run nor owner-reported (who, date, what they did and saw).
4. Never guess. A check you did not do is NOT RUN.
5. End with exactly one recommended next command and why, in one sentence.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] All five sections present (empty ones say "none")
- [ ] Every problem names the file and the hard rule or reason
- [ ] No file changed
- [ ] One next command recommended

**Next:** the recommended command.
