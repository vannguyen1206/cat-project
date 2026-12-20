---
name: spec-research
description: Gather facts before a decision in an SDD-playbook project — compare options against criteria with cited sources and a recommendation, saved as RS-##. Use when a choice needs knowledge the owner or AI does not yet have.
---

# spec-research — Find out before deciding

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** `docs/_templates/research.md`. **Output:** `docs/research/RS-##-<name>.md` (next free number).
**Inputs:** the question; limits from `docs/brief.md`, `docs/requirements.md` (CON-##), `docs/design.md`.

## Steps
1. Write the question in one sentence and why it matters now (which document or decision is blocked). Confirm with the owner if unclear.
2. Set criteria from the owner's limits: cost, skills needed, effort, risk, fit with what exists. If criteria are unknown, ask at most 5 questions, with options and your recommendation.
3. List 2 to 4 realistic options (include "do nothing / simplest way" when sensible). Do not pad.
4. Gather facts. Use web search or fetch tools when available and read the pages. For every fact give the source (link or document name, and the date read). Anything from memory without a source is marked "from memory, may be outdated". Never invent numbers, prices or versions.
5. Compare in a table: option × criteria, with short plain-words notes; list risks and unknowns.
6. Recommend one option and say why in plain words; say what would change the recommendation. Keep facts (with sources) and the recommendation (labelled as opinion) visibly apart.
7. Give the owner a plain summary. Commit the RS file locally as `AGENTS.md` → Git says (e.g. `RS-01: hosting options`). The choice itself is made in `/spec-decision`, by the owner.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] RS-## has question, criteria, options, comparison, sources, recommendation
- [ ] Every fact has a source or the "from memory" label
- [ ] Criteria trace to the owner's stated limits
- [ ] Owner given a plain summary in their language; local commit made

**Next:** `/spec-decision` to record the choice (the owner decides; the D-## links the RS file).
