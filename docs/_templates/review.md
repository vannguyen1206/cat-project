<!--
TEMPLATE — Any time: Independent review (/spec-review <spec|design|plan|code> <target>).
File name: docs/reviews/R-##-<target>.md
Write the filled document in the owner's language, headings and status words included (see AGENTS.md → Status words).
RULE: the reviewer works in a fresh context and judges from the files only, never from the author's summary.
RULE: the verdict is FIX FIRST while any Blocker or Major finding is Open; a GO from a non-independent review counts only with the owner's explicit acceptance.
RULE: after fixes, the same file is re-checked in a fresh context (Re-check section); acceptance counts a GO only from a re-check made after the last code change for findings.
Done when: verdict given and every finding has a status.
-->
# R-## Review of <target>

**Mode:** spec <!-- spec / design / plan / code -->
**Date:** <yyyy-mm-dd>
**Reviewer:** <!-- fresh-context AI (subagent) or person -->
**Independent:** <!-- yes (fresh context or the owner's copy-paste prompt in another chat/tool) / no (only if the owner declined that) -->
**Verdict:** <!-- filled last: GO / FIX FIRST. FIX FIRST while any Blocker or Major finding is Open. A non-independent GO counts only with the owner's explicit acceptance. After a re-check, show the latest verdict here. -->

## Files read
- <...>

## Findings
<!-- Severity: Blocker / Major / Minor. Status: Open / Fixed / Accepted by owner. -->
| # | Severity | Where | Problem | Suggested fix | Status |
|---|---|---|---|---|---|
| 1 | Major | <file/section> | <...> | <...> | Open |

## Checked and fine
<!-- What was examined and found good, so nobody re-checks it. -->
- <...>

## Re-check
<!-- After fixes: a fresh-context reviewer reads this file and the current files again. One block per re-check, newest last. New problems become new numbered findings above. -->
- Date: <yyyy-mm-dd>
- Independent: <!-- yes / no -->
- Finding statuses: <!-- e.g. #1 Fixed, #2 Open, #3 Accepted by owner (<date>) -->
- New verdict: <!-- GO / FIX FIRST, by the same rule -->
