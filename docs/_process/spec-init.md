---
name: spec-init
description: Start a new SDD-playbook project in a folder (docs/ folders, templates, procedures, AGENTS.md/CLAUDE.md with the owner's name and language, .gitignore, git repository). Use when the owner wants to start a new project with the SDD playbook.
---

# spec-init — Set up a new project

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

A brand-new folder has no `AGENTS.md` yet: ask for the language and owner name below, then talk to the owner in that language.

**Inputs:** target folder (default: current folder), owner's name, owner's language. **Gate:** none. The script never overwrites existing files.

## Steps
1. **Find the kit.** The kit is two folders above this skill's base directory (the skill folder is usually a link into the kit). Resolve links portably (no `readlink -f`, which macOS may lack):
   `KIT="$(cd -P "<this skill's base directory>/../.." && pwd -P)"`
   Check that `"$KIT/new-project.sh"` exists. If not (for example you are reading this as `docs/_process/spec-init.md`), tell the owner the kit could not be found and give them the command to run themselves from the kit folder: `bash <kit folder>/new-project.sh <target folder> "<language>" "<owner name>"`. Then stop.
2. **Look before creating.** List what the target folder already holds. If it already has real code (source files, `package.json`, `requirements.txt`, `pyproject.toml`, `go.mod`, etc.), tell the owner and recommend `/spec-adopt` after setup instead of `/spec-brief`. Check this now: the script creates `src/` itself.
3. **Ask** (one message, at most 2 questions, each with your recommendation):
   - The owner's name (recorded in `AGENTS.md` → Owner; only this person approves).
   - The language for documents and conversation. Recommend the language the owner writes to you in.
4. **Run** `bash "$KIT/new-project.sh" "<target folder>" "<language>" "<owner name>"`.
   The script never stops on existing files: it keeps them and prints them under "Kept existing files". If a `CLAUDE.md` already existed, the script appends a line `@AGENTS.md` to it instead of replacing it. It also writes `.gitignore` (unless one exists) and starts a git repository if there is none.
5. **Check:** `AGENTS.md`, `CLAUDE.md`, `.gitignore`, `docs/_templates/`, `docs/_process/` exist; no `<OWNER_` placeholder is left in `AGENTS.md` (if `AGENTS.md` was kept from before, it may not be from this kit: tell the owner and compare it with `$KIT/templates/AGENTS.md`).
6. **Report** in plain words: what was created; every kept existing file the script listed; that a git history was started and nothing is committed yet; that `bash "$KIT/new-project.sh" --refresh "<target folder>"` later updates `docs/_process` and `docs/_templates` from a newer kit (it does not touch `AGENTS.md`); the next step.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] Existing code checked before running; `/spec-adopt` suggested if found
- [ ] Owner name and language asked and passed to the script
- [ ] The script ran without error
- [ ] `AGENTS.md`, `CLAUDE.md`, `.gitignore`, `docs/_templates/`, `docs/_process/` exist; no `<OWNER_` placeholder left
- [ ] Kept existing files (if any) reported to the owner

**Next:** `/spec-brief` ("tell me your idea and I will write a one-page brief"), or `/spec-adopt` if code already exists.
