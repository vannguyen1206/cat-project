<!--
TEMPLATE — Step 5: Feature (/spec-feature).
File name: docs/features/F-##-<short-name>.md
Write the filled document in the owner's language, headings and status words included (see AGENTS.md → Status words).
Describe behaviour, not code. No tech names unless the owner chose them in a decision.
HARD RULE: no plan or build until Status is Approved and the approval line is filled in after the owner's clear yes.
Done when (for approval): every item in "Before approval checklist" is ticked and reported to the owner.
-->
# F-## <Feature name>

**Status:** Draft <!-- Draft → Approved (owner says yes) → Done (all done conditions and security checks PASS with evidence, independent code review GO, and the owner tried it and said yes); or Dropped. Any change after approval sets it back to Draft. -->
**Approved:** <!-- "<yyyy-mm-dd> by <owner>". On re-approval after a change, write the new date first and keep the history: "<date> by <owner> (re-approved after CH-##; first <date>)". -->
**Done:** <!-- "<yyyy-mm-dd>", filled by /spec-accept when the feature becomes Done. -->

## Summary
<!-- Two or three sentences: what the user can do after this feature exists. -->

## Serves
<!-- At least one REQ-##, and CON-## if relevant. -->
- REQ-##

## Example with real values
<!-- One concrete walk-through with actual numbers and text, e.g. "Lan opens the app, types 45000 and 'lunch', presses Save; the list now shows 'Lunch  45,000' at the top and the total changes from 120,000 to 165,000." -->

## Information shown or stored
<!-- Every piece of information this feature shows or keeps. -->
| Name | Meaning | Example | Rules (required? limits? format?) |
|---|---|---|---|
| <...> | <...> | <...> | <...> |

## Screens or places involved
<!-- Which screens, pages, commands or entry points, new or changed. -->
- <...>

## How it works
<!-- Numbered steps: what the user does, what the product shows or does in reply. -->
1. <...>

## Special and error cases
<!-- Wrong input, empty input, nothing to show, no connection, doing it twice, very large values... and what happens in each. Each needs a done condition below. -->
- <...>

## Done conditions
<!-- Each line one checkable fact: "When <concrete situation with values>, then <visible result>". Numbered, never renumbered or reused. Referenced as F-## #n; they become test scenarios in the plan and rows in acceptance. -->
1. When <...>, then <...>.

## Not included
<!-- What a reader might expect here but this feature does not do. -->

## Open questions
<!-- Must be empty before approval. -->

## Before approval checklist
<!-- The AI ticks each box only if true, and reports the result to the owner. Unticked = not ready to approve. -->
- [ ] Example with real values written (actual numbers and text, not placeholders)
- [ ] Screens or places involved are named
- [ ] Every done condition is concrete (real values) and checkable
- [ ] Every special and error case has a done condition
- [ ] Every piece of information is defined (name, meaning, example, rules)
- [ ] Serves at least one REQ-##
- [ ] No open questions
- [ ] Consistent with design.md and the decisions
- [ ] No overlap or conflict with other features (same data, same screen, contradicting rules)
