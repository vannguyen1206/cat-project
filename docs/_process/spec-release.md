---
name: spec-release
description: Prepare a release of an SDD-playbook project — choose the version, run the pre-release checks, write the release notes (docs/releases/vX.Y.Z.md), and deploy or hand over exact deploy steps. Use when the owner wants to publish, ship or version the app.
---

# spec-release — Release

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** `docs/_templates/release.md` (holds the pre-release checklist). **Output:** `docs/releases/vX.Y.Z.md`, status Planned → Released. The `docs/releases/` folder is the project's change history; there is no separate changelog file.
**Inputs:** all features and acceptance files, requirements, bugs, `docs/security.md` (if any), `AGENTS.md` → Commands.

## Steps
1. List what is in this release: Done features and Fixed bugs since the last release. Features not Done are not in the release.
2. Propose a version. Use 0.x until real users rely on it. One plain line to the owner: "Version numbers read major.minor.patch: patch = fixes only, minor = new things, major = changes that break what people used."
3. Run the pre-release checks and report each PASS / FAIL / NOT RUN with evidence (command and result seen this session, or owner-reported: who, date, what they did and saw), written next to each checklist item:
   - Every included feature is Done with an acceptance file whose rows are all PASS.
   - Every REQ and CON is served by a Done feature, or listed under "Known problems" with the owner's yes.
   - No release blocker: no Open Blocker bug; an Open Major bug only if the owner explicitly accepts it and it is listed under "Known problems"; Open Minor bugs never block but are listed under "Known problems". Acceptance rows reset by a bug follow that bug's rule (a row reset by a Blocker or unaccepted Major bug must be PASS again); every other acceptance row of an included feature must be PASS.
   - The security checks in `docs/security.md` run (if that file exists).
   - From a clean copy (fresh clone or clean temporary copy) with only `.env.example` values: SETUP → TEST → BUILD (if set) → RUN responds at the "Open at" URL → STOP.
   - If the app uses real outside services: RUN with the owner's real `.env` (the owner puts it in place; never print or commit it) and check the app works against them.
   - Existing users' data considered: backup before deploy, and what happens to old data (migration) — written in the release file.
4. Any FAIL: stop and tell the owner what to fix (fixes go through `/spec-build` or `/spec-bug`); do not mark the release Released.
5. Write `docs/releases/vX.Y.Z.md` from the template, status Planned, in user-facing language: what people can now do, what was fixed, known problems, how to roll back. Commit locally as `AGENTS.md` → Git says.
6. Ask the owner for a clear go. Only then set status Released with the date; commit locally.
7. **Deploy:** only if the owner asks. Use DEPLOY from `AGENTS.md` → Commands (if hosting is new, record DEPLOY there once seen to work) and check the live app responds. Otherwise give exact numbered steps (what to run, where, how to check it works, how to go back).
8. **Git tag** `vX.Y.Z` only if the owner asks. Never push unless asked.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] Every pre-release check reported with its evidence note (this session, or owner-reported)
- [ ] Every REQ/CON served by a Done feature or a Known problem accepted by the owner
- [ ] Release notes written in plain user language in `docs/releases/vX.Y.Z.md`
- [ ] Owner's go recorded before Released; local commit made
- [ ] Deploy and tag done only on the owner's ask; otherwise exact steps handed over

**Next:** owner deploys or asks you to; afterwards `/spec-bug` for problems found, `/spec-userguide` if features were added.
