---
name: spec-adopt
description: Start an SDD-playbook project from an existing codebase — scan it, write docs/discovery.md, then draft brief, requirements and design from what the code actually does, and record only the commands seen to work. Use when the owner already has an app but no documents.
---

# spec-adopt — Start from existing code

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** `docs/_templates/discovery.md`. **Outputs:** `docs/discovery.md`, then Draft `docs/brief.md`, `docs/requirements.md`, `docs/design.md`.
**Inputs:** the existing code. If the project has no `AGENTS.md` yet, do `/spec-init` first (it keeps existing files).

## Steps
1. Scan, read-only: folder structure, languages and frameworks, dependencies, data (database, files, schemas), outside connections (APIs, services, emails), configuration and secrets handling, entry points, screens or endpoints, existing tests and documentation, where it runs today (hosting, deploy scripts).
2. Find how to set up, run, test and build it (README, scripts, package files). **Try the commands** safely: never against real data or production, never with real secrets. Report honestly what worked, what failed and the error. Note the tests present and whether they pass (PASS / FAIL / NOT RUN).
3. Write `docs/discovery.md` in the owner's language, in plain words, from facts seen in the code. Mark guesses as guesses.
4. Draft brief, requirements (REQ-##, CON-##) and design from what the code actually does, using their templates in `docs/_templates/`. Each file: status Draft, with the line "derived from code, not yet confirmed by the owner". Do not invent goals; if the purpose is unclear, ask.
5. List behaviours you could not understand or that look like mistakes as numbered questions for the owner (at most 5 at a time, with options).
6. Record SETUP, RUN, TEST and BUILD (and STOP, CHECK) in `AGENTS.md` → Commands **only** if you saw them work this session; otherwise leave them `<not set yet>` and say so.
7. Do not change code. Do not approve any draft. Commit `docs/discovery.md` and the drafts locally as `AGENTS.md` → Git says (e.g. `adopt: discovery and drafts`); never commit secrets found in the code, and tell the owner if any are in the repository.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] discovery.md covers structure, tech, data, connections, configuration, how to set up / run / test / build, existing tests
- [ ] Commands tried safely; results reported honestly
- [ ] Commands recorded in `AGENTS.md` only if seen to work
- [ ] Brief, requirements, design drafted, marked Draft and "derived from code"
- [ ] Unclear behaviours listed as questions; secrets in the repository (if any) reported
- [ ] No code changed; local commit made

**Next:** the owner reviews, corrects and approves the drafts (`/spec-brief`, `/spec-requirements`, `/spec-design`); if SETUP, RUN or TEST is missing or broken, `/spec-skeleton`; then the normal flow with `/spec-feature`.
