---
name: spec-skeleton
description: Step 4 of the SDD playbook — build the minimal runnable app from the approved design (src/, one passing test in tests/), record SETUP/RUN/TEST/BUILD/CHECK/STOP/DEPLOY in AGENTS.md → Commands, and prove them from a clean copy. Use after the design is approved, before planning or building any feature.
---

# spec-skeleton — Step 4: Skeleton

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** none. **Output:** runnable empty app in `src/`, one passing test in `tests/`, `AGENTS.md` → Commands filled.
**Inputs:** `docs/design.md`, decisions. **Gate (hard rule 1):** `docs/design.md` must be Approved with its approval line. If not, stop and say so.

## Steps
1. Create the smallest app that matches the design's stack, parts and folder structure, in `src/`. It starts and shows an empty or "hello" state. No feature logic.
2. Prefer setups that need no global installs (containers, project-local tools, virtual environments). Ask the owner before installing anything system-wide; never do it silently.
3. Add one test in `tests/` that really exercises the app (e.g. it starts and answers), using the test tool named in the design. If the design names a browser / end-to-end tool, wire it up now with one trivial check, so feature plans can rely on it. TEST must pass with only the fake values from `.env.example`: tests replace outside services (online database, payment, email…) with local stand-ins (mocks, fakes, a local container); real services are checked later at acceptance.
4. Configuration: if the app needs settings or secrets, add `.env.example` with every name and **fake** values, and make SETUP create the local `.env` from it. `.env` is never committed (check `.gitignore`).
5. Outside setup (online database, accounts, keys from a service): script it in the repo, or write exact numbered steps in the repo (e.g. a section of `README.md`). Ask the owner before creating any account or anything paid.
6. Fill `AGENTS.md` → Commands with real commands:
   - **SETUP** — install everything from a clean copy: dependencies, all test tooling (e.g. browser binaries for browser tests), `.env` from `.env.example`.
   - **RUN** — start the app locally in the background; fill "Open at" with the URL (or say where to look if there is no URL).
   - **TEST** — run all automatic tests; passes with only `.env.example` values.
   - **BUILD** — if the stack has a build/compile step.
   - **CHECK** — optional lint / format / type checks; add if cheap.
   - **STOP** — required if RUN keeps running; a real command that stops it, not a keyboard shortcut.
   - **DEPLOY** — only if hosting is set up (see step 10).
7. **Prove from a clean copy** (a fresh clone, or a clean temporary copy without ignored files such as dependencies, build output and `.env`): run SETUP → TEST → BUILD (if set) → RUN in the background (with the fake `.env` from `.env.example`, or a real `.env` the owner put in place themselves; say which, never print its values) → confirm the app responds at the "Open at" URL → STOP. Fix and repeat until all pass. If something cannot work, say what blocks and ask.
8. Write the **Proven** line under `AGENTS.md` → Commands: the date, PASS / FAIL for each command run (SETUP, TEST, BUILD if set, RUN with the URL that responded and which `.env`, STOP, and DEPLOY with the live URL if it was done) and short results (e.g. test counts). Later skills check this line before planning or building. Whenever a command changes later, prove it again and update this line.
9. Show the owner in plain words how to start the app and open it themselves.
10. Recommend deploying the empty app now, so the owner can open it on a real device early and hosting problems show up before features exist. Only with the owner's yes; ask before creating accounts or anything paid. If done, record DEPLOY and prove it (open the public address).
11. Commit locally as `AGENTS.md` → Git says (e.g. `skeleton: runnable empty app`).

## Done when (report each as PASS / FAIL / NOT RUN, with evidence)
- [ ] Design was Approved before starting
- [ ] Structure matches design.md
- [ ] `.env.example` with fake values exists if config is needed; `.env` ignored by git
- [ ] Outside setup scripted or written as exact steps in the repo (or "none needed")
- [ ] `AGENTS.md` → Commands filled: SETUP, RUN (with Open at), TEST; BUILD / STOP when they apply; CHECK optional
- [ ] TEST passes with only `.env.example` values (outside services replaced by local stand-ins); SETUP installs all test tooling
- [ ] Clean-copy run seen this session: SETUP, TEST, BUILD (if set), RUN responded at the URL (fake or owner's real `.env` stated), STOP stopped it
- [ ] **Proven** line under `AGENTS.md` → Commands written: date + PASS/FAIL per command (DEPLOY if done) + short results
- [ ] Nothing installed system-wide, no account or paid service created, without the owner's yes
- [ ] Early deploy offered; DEPLOY recorded and proven only if the owner said yes
- [ ] Local commit made

**Next:** `/spec-feature` for the next feature, or `/spec-plan F-##` for a feature already Approved (hard rule 2 is now satisfied).
