<!--
TEMPLATE — Loop: Release (/spec-release).
File name: docs/releases/vX.Y.Z.md (0.x before the first real users)
Write the filled document in the owner's language, headings and status words included (see AGENTS.md → Status words).
The folder docs/releases/ is the change history; these notes are the record.
Done when: every checklist item is ticked, the owner said go, and Status is Released.
-->
# vX.Y.Z

**Status:** Planned <!-- Planned → Released. -->
**Date:** <yyyy-mm-dd>

## What's new for users
<!-- Plain words, from the user's point of view. -->
- <...>

## Features included
<!-- Each F-## must be Done and have an acceptance file. -->
- F-## <name>

## Bugs fixed
- B-## <...>

## Known problems
<!-- Open Minor bugs, owner-accepted Major bugs, limits the user should know. "None" is valid. -->

## Pre-release checklist
<!-- Tick an item only with its evidence note: the command and its result seen in this session, or "owner-reported: <who>, <date>, did <...>, saw <...>". No evidence = not ticked (NOT RUN). -->
- [ ] All included features are Done with an acceptance file whose rows are all PASS — evidence: <...>
- [ ] Every REQ-## and CON-## is served by a Done feature, or listed under Known problems with the owner's yes — evidence: <...>
- [ ] Security checks from docs/security.md run (or "no security.md") — evidence: <...>
- [ ] Clean copy, fake values only: SETUP → TEST → BUILD (if set) → RUN responds at the URL → STOP, with `.env` from `.env.example` — evidence: <commands + results>
- [ ] Real services (if any): RUN with the owner's real `.env` (put in place by the owner, never printed or committed), the app works against them — evidence: <...>, or "no outside services"
- [ ] No open Blocker bug; no open Major bug unless the owner explicitly accepted it and it is listed under Known problems; open Minor bugs listed under Known problems (they never block); rows reset by a bug follow that bug's rule — evidence: <...>
- [ ] Data backup / migration considered — evidence: <...>
- [ ] Owner said go (date: <...>)
- [ ] DEPLOY run only because the owner asked (exact steps recorded below), or not needed
- [ ] Git tag created only because the owner asked, or not asked

## Deploy steps
<!-- Only if the owner asked to deploy: the exact steps / DEPLOY command run, and the result. Otherwise "not deployed". -->

## How to roll back
<!-- Exact steps to return to the previous version, and what happens to data. -->
