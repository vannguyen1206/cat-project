---
name: spec-userguide
description: Write end-user guides in docs/user-guide/ from Done features and the real screen text in the code, task-first, in the users' language, with no technical words. Use when the app (or a feature) is Done and people will need instructions.
---

# spec-userguide — Guide for the people who use the app

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** none. **Output:** `docs/user-guide/<topic>.md`.
**Inputs:** features with status Done (`docs/features/`), their acceptance files, the real screen text in `src/`, `AGENTS.md` → Commands.

## Steps
1. Ask the owner who the end users are and which language they read (it may differ from the owner's). At most 5 questions with options.
2. List Done features only. Skip Draft and Approved ones; tell the owner which are left out.
3. Plan guides by task, as the user would ask: "How do I add an expense?", "How do I see my monthly total?". One file per task group, plus a short "Getting started" (how to open the app: the address or where to find it).
4. For each task: what you need first, numbered steps, what you should see, what to do if something goes wrong (from the feature's error cases). Use the exact words on buttons, menus and messages as they appear in the code, in quotes.
5. No technical words (no database, API, server, error codes). If one is unavoidable, explain it in a few simple words.
6. Verify against the running app when possible: start it with RUN, follow your own steps, stop it with STOP. Anything you could not verify is marked clearly, e.g. "[not verified in the running app]", and listed to the owner.
7. Do not describe features that do not exist. If a feature's behaviour in the code differs from its document, tell the owner and use `/spec-change`; do not pick one yourself.
8. When the owner is happy with the guides, commit them locally as `AGENTS.md` → Git says (e.g. `user guide: add expense`).

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] Every guide maps to Done features only
- [ ] Screen text matches the code
- [ ] Steps walked in the running app, or marked not verified
- [ ] No technical words; written in the end users' language
- [ ] Local commit made after the owner's OK

**Next:** the owner reads the guides; run `/spec-userguide` again after each release that adds features.
