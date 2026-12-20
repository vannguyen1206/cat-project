---
name: spec-design
description: Step 3 of the SDD playbook — write the overall design (docs/design.md: technology, parts, data, where it runs for users and what it costs, how to set up, run, test and build) from the requirements, with decisions recorded, and get approval. Use when requirements are approved and the owner is ready to choose how to build.
---

# spec-design — Step 3: Overall design

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** `docs/_templates/design.md`. **Output:** `docs/design.md`.
**Inputs:** `docs/requirements.md` (Approved), `docs/brief.md`, existing decisions and research. **Gate:** feeds hard rule 1 (no skeleton until design is Approved).

## Steps
1. Read requirements, brief and decisions. Note every REQ-## and CON-##.
2. Propose technology suited to the owner: simple, free or cheap, well-known, easy to run on their own computer, few moving parts. Explain each choice in everyday terms (what it is, why it fits, what it costs, what is hard later). Add nothing the requirements do not need.
3. Write `docs/design.md` from the template, every section, status Draft. Required content:
   - Stack, main parts and how they talk; what data is stored and where; outside services (or "None").
   - **Where it runs for users / how it gets there / cost:** where users will reach the app (their phone, a web address, a shop download, only this computer), how a new version gets there, and the monthly and one-off cost. Check the cost against every money CON-##. This is usually a hard-to-undo choice: record it as a D-##.
   - **How to set up, run, test and build:** the planned SETUP, RUN, TEST and BUILD (if the stack has a build step). Step 4 turns these into real commands in `AGENTS.md` → Commands.
   - **Test tooling:** name the tool for every kind of test the project will need: unit tests always; browser / end-to-end tests if there is a user interface; anything else the requirements imply (e.g. API tests). A plan may only use test types named here.
   - What is deliberately left out.
4. Every significant or hard-to-undo choice (where data lives, web vs phone app, hosting service, paid service) goes through `/spec-decision`; link the D-## in the design. Never choose silently. If facts are unknown (prices, limits, what works), use `/spec-research` first.
5. Check: every REQ and CON-## is covered by something in the design (report any that are not); no choice contradicts a Decided decision.
6. **Security:** if the app keeps personal data, has accounts or logins, handles money, or is reachable on the internet, `/spec-security` is required before approval. Only if the owner explicitly declines, record that in the design ("security review declined by the owner on <date>") and go on.
7. Offer `/spec-review design` (fresh-context review) before approval.
8. Show a plain summary (parts, where it runs, cost, how to run and test) and ask for approval. Only on a clear yes: Status Approved with approval line (date + owner name). Commit locally as `AGENTS.md` → Git says.
9. Changing an Approved design: back to Draft and re-approve; if a skeleton or features exist, use `/spec-change`.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] Every REQ and CON-## is covered
- [ ] Where it runs for users, how it gets there and the cost are written; cost checked against CON-##; D-## recorded
- [ ] Planned SETUP, RUN, TEST (and BUILD if needed) are written
- [ ] A test tool is named for every test type the project needs
- [ ] Every significant choice has a Decided D-##
- [ ] `docs/security.md` Approved, or the owner's explicit decline recorded, when personal data / accounts / money / internet apply
- [ ] Status Approved with approval line (only if the owner said yes); local commit made

**Next:** `/spec-skeleton` (not before design is Approved).
