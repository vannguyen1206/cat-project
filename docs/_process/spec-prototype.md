---
name: spec-prototype
description: Build a clickable single-file HTML preview with fake data of a feature or the whole app, so the owner can see and react before approving the spec. Use when the owner cannot picture a feature from text alone.
---

# spec-prototype — Preview the screens

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** none. **Output:** `prototype/<name>.html`. This is a picture to react to, not the app.
**Inputs:** the feature file(s) `docs/features/F-##-*.md`, or `docs/requirements.md` and `docs/design.md` for the whole app.

## Steps
1. Choose scope (one feature or the whole app) and list the screens from the documents. Tell the owner the list.
2. Build **one self-contained HTML file**: all styles and scripts inline; no external network (no CDN, web fonts, remote images or API calls). It must open by double-click, offline.
3. Use fake but realistic data (the real values from the feature examples). Screens are clickable: buttons and menus move between screens; forms may show the success result and the error cases from the feature. Nothing is saved.
4. Show a visible banner on every screen: "PREVIEW — not the real app, fake data" (in the owner's language).
5. Add no screens or behaviour the documents do not describe. If something is missing, ask the owner or mark it "to be decided" on screen.
6. Tell the owner how to open it (file path, double-click) and what to try, in plain words. Ask what they like, what is missing, what is wrong.
7. Put the owner's feedback into the **feature document** (new or changed behaviour, examples, done conditions) and keep it Draft until approved with `/spec-feature`. If the feature was already Approved, use `/spec-change`. Do not turn the prototype into app code and do not edit `src/`.
8. Update the prototype after the document changes if the owner wants another look. Commit the prototype locally together with the feature document when that document is approved (`AGENTS.md` → Git).

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] File opens with no network (no `http`/`https` links to outside resources) — opened or checked this session
- [ ] Every screen of the scope is reachable by clicking
- [ ] Preview banner visible on every screen; only fake data
- [ ] Owner feedback written into the feature document, not into code

**Next:** `/spec-feature` to finish and approve the spec.
