---
name: spec-accept
description: Step 8 of the SDD playbook — verify a built feature against every done condition (setup, tests, build, running the app, security checks, independent code review), fill the acceptance record, and mark the feature Done with the owner's yes. Use when a feature is built and needs to be checked.
---

# spec-accept — Step 8: Acceptance

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** `docs/_templates/acceptance.md`. **Output:** `docs/acceptance/F-##-acceptance.md`. **Argument:** F-##.
**Inputs:** the feature, its plan, code and tests, `docs/security.md` (if any), `AGENTS.md` → Commands.
**Gates:** hard rules 3, 4 and 5. The feature is Approved (or Done, when re-checking after a fix from a bug, review or change) and every plan task is Done; if not, stop and send to `/spec-build`.

## Steps
1. **Setup:** run SETUP if needed (new dependencies, fresh checkout). If a done condition or security check needs a real outside service (online database, payment, email…), ask the owner to put the real values in `.env` themselves (copied by hand from where they keep them). Never ask them to paste secrets into the chat, never print `.env` values, never commit `.env`. Without real values, those rows stay NOT RUN.
2. **Tests:** run the full TEST; record command and counts. Run BUILD if set; record the result.
3. **Run and walk:** start the app with RUN in the background (with the owner's real `.env` for checks against real services; write in the file which `.env` was used: fake from `.env.example` or the owner's real one). Walk **every** done condition with the feature's example values. Use browser automation if this session has it; otherwise give the owner exact numbered steps. A condition the owner checks becomes PASS only when their result is written down as owner-reported evidence: who, date, exactly what they did and what they saw. Until then, or if they only say "ok" without what they saw (ask again), it is NOT RUN. Stop the app with STOP.
4. **Security:** if `docs/security.md` exists, run each of its checks that concern this feature; record PASS / FAIL / NOT RUN with evidence (same evidence rule as step 3).
5. **Review:** run `/spec-review code F-##` in a fresh context.
6. **Fixes:** send every failed condition, failed check and Open Blocker/Major finding to `/spec-build F-##` (it adds a new T-## per fix). If a condition fails because the spec is wrong, use `/spec-change` instead. After fixes, repeat steps 2–4 for what changed. If code changed to fix review findings, ask for a **re-check** of the same R-## file (`/spec-review re-check R-##`, fresh context again); a GO counts only from a re-check made after the last such code change.
7. **Record:** fill the acceptance file: one row per done condition and security check, result PASS / FAIL / NOT RUN, how checked, evidence: command and output, or exact steps seen this session, or owner-reported (who, date, what they did and saw). No PASS without evidence; a check nobody ran is NOT RUN, never PASS.
8. **Verdict:** the review verdict must be GO, from the first review if no code changed for its findings, otherwise from the latest re-check. A review marked "not independent" counts only if the owner explicitly accepts it; write that down.
9. **Owner tries it:** report in plain words what works, what does not, what still needs their try. Ask the owner to try the feature themselves and say yes or no.
10. **Done:** only when every row is PASS with evidence, the verdict is GO and the owner clearly says yes: set the feature Status to Done with the Done date. Commit locally as `AGENTS.md` → Git says (e.g. `F-01: done`). After a bug or review fix on a Done feature, only the rows reset to NOT RUN are walked again; the feature stays Done meanwhile. After a change (CH-##) the feature is Draft, then re-approved; it becomes Done again only through this acceptance, with every row that the change reset walked again.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] SETUP run if needed; full TEST passed this session; BUILD passed if set
- [ ] App started with RUN (which `.env` recorded; real `.env` only from the owner, never printed or committed); every done condition walked (or NOT RUN awaiting owner-reported evidence)
- [ ] Security checks for this feature run (or no `docs/security.md`)
- [ ] Code review done in a fresh context
- [ ] All fixes went through `/spec-build` as new T-##
- [ ] Every row has a result; every PASS has evidence (this session, or owner-reported with who, date, what they did and saw)
- [ ] Review verdict GO, from a re-check if code changed for findings (non-independent only with the owner's explicit acceptance)
- [ ] The owner tried it and said yes
- [ ] Feature Done with date; local commit made

**Next:** next feature (`/spec-feature`), or `/spec-release` when a useful set of features is Done.
