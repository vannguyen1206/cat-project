<!--
TEMPLATE — Step 8: Acceptance (/spec-accept F-##).
File name: docs/acceptance/F-##-acceptance.md
Write the filled document in the owner's language, headings and status words included (see AGENTS.md → Status words).
HONESTY RULE: PASS only with evidence written down: a check the AI ran in this session and saw pass (command + result, or exact steps seen), or an owner-reported result (who, date, exactly what they did and saw). Otherwise FAIL or NOT RUN. Never guess.
Done when: every row is decided and the owner has tried it; the feature becomes Done only when all done conditions and security checks PASS with evidence, the review verdict is GO and the owner says yes.
-->
# Acceptance — F-## <Feature name>

**Feature:** ../features/F-##-<short-name>.md
**Plan:** ../plans/F-##-plan.md
**Date:** <yyyy-mm-dd>

## Setup and build
<!-- Commands from AGENTS.md. SETUP only if needed (e.g. new dependencies). -->
- SETUP command: <from AGENTS.md, or "not needed">
- SETUP result: PASS / FAIL / NOT RUN
- BUILD command: <from AGENTS.md, or "no build step">
- BUILD result: PASS / FAIL / NOT RUN

## Full test run
- TEST command: <from AGENTS.md>
- Result: PASS / FAIL / NOT RUN
- Counts: <passed / failed / skipped>

## App run
<!-- Checks against real outside services use RUN with the owner's real .env, which the owner puts in place themselves. Never print or commit its values. -->
- RUN command: <from AGENTS.md>
- `.env` used: <fake values from .env.example / owner's real .env (values not shown)>
- URL opened: <...>
- Did the app start and open? PASS / FAIL / NOT RUN
- STOP command run: PASS / FAIL / NOT RUN

## Done-condition results
<!-- One row per done condition. "How checked": the test name, or the exact manual/browser steps so the owner can repeat them. "Evidence": the command and its result, or the steps seen this session, or "owner-reported: <who>, <date>, did <...>, saw <...>". No evidence = not PASS; an owner's bare "ok" is not evidence. -->
| Condition | Result | How checked | Evidence (command + result, steps seen, or owner-reported) | Note |
|---|---|---|---|---|
| F-## #1 <...> | NOT RUN | <test name or steps> | | |

## Security checks
<!-- The checks from docs/security.md that concern this feature, each with result and evidence (same evidence rule as above). Write "no security.md" if the project has none. -->
| Check | Result | Evidence |
|---|---|---|
| <...> | NOT RUN | |

## Independent code review
- Review: R-## (../reviews/R-##-<name>.md)
- Verdict: GO / FIX FIRST
- Re-check after fixes: <date and verdict from the Re-check section of R-##, or "no code changed for findings"> <!-- if code changed to fix findings, only a later re-check's GO counts -->
- Independent (fresh context): yes / no <!-- a non-independent review counts only with the owner's explicit acceptance, recorded here -->

## Owner tried it
- Tried: yes / no
- Date: <yyyy-mm-dd>
- Comments: <...>

## Verdict
<!-- Done only when ALL rows above are PASS with evidence, the review is GO (from the re-check if code changed for findings), and the owner tried it and said yes. Otherwise list what is left. -->
- Feature Done: yes / no
- Done date: <yyyy-mm-dd, only if yes>
- Left to do: <...>
