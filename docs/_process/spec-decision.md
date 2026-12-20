---
name: spec-decision
description: Lay out options for a choice (tool, service, hosting, technical approach) in plain terms, get the owner's pick, and record it (docs/decisions/D-##-<name>.md). Use when a choice is hard to undo or worth remembering why; can be called any time.
---

# spec-decision — Record a decision

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** `docs/_templates/decision.md`. **Output:** `docs/decisions/D-##-<name>.md`.
**Inputs:** the question; `docs/requirements.md` (CON-##), existing decisions, research. **Gate:** none; it protects hard rule 6 (documents first).

## Steps
1. State the question in one or two sentences and which REQ / CON / F it affects. Take the next free D-##.
2. If key facts are unknown (cost, limits, what works), do `/spec-research` first.
3. Give 2–3 real options. For each: the good and the bad in everyday terms (money, time, effort, risk, what gets hard later). Explain tech names in words first.
4. Give your recommendation and why, in one short paragraph. Check it against every CON-## and earlier Decided decisions.
5. Write the file, status Proposed. Ask the owner to choose.
6. Only after the owner clearly chooses: fill "Decision" and "What we accept"; status Decided with the date and owner name. Commit locally as `AGENTS.md` → Git says (e.g. `D-03: decided`).
7. Overturning an older decision: write a new D-## and mark the old one "Replaced by D-##". Never delete or rewrite history. Then run `/spec-change` for affected design, features or code.

Small, easily reversed choices need no file: make them and mention them.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] Options, recommendation and "What we accept" are written
- [ ] Recommendation checked against CON-## and earlier decisions
- [ ] The owner's choice is recorded; status Decided (only after the owner chose)
- [ ] No older decision deleted; replaced ones point to the new D-##
- [ ] Affected design or features listed; local commit made

**Next:** return to the step that asked for it (`/spec-design`, `/spec-feature`, `/spec-plan` or `/spec-build`).
