---
name: spec-security
description: Security pass for an SDD-playbook project with personal data, accounts, payments or internet exposure — threats, counter-measures, data handling, secrets, each tied to a check (docs/security.md). Use when the app handles sensitive data or is reachable on the internet; the design step requires it in those cases unless the owner declines.
---

# spec-security — Security and personal data

Read `AGENTS.md` first and follow it. Status names below are English; in documents use the words from `AGENTS.md` → Status words. Never approve, decide or accept on the owner's behalf.

**Template:** `docs/_templates/security.md`. **Output:** `docs/security.md` (Draft → Approved by the owner).
**Inputs:** `docs/requirements.md`, `docs/design.md`, features, decisions, code if it exists.

## Steps
1. Ask whether the app keeps personal data, has accounts or logins, handles money or payments, or is reachable on the internet. If none apply, tell the owner this step is not needed and stop. At most 5 questions, with options and your recommendation.
2. Describe in plain words what is protected (data, accounts, money) and who could attack or make mistakes (an outsider, another user, a lost laptop or phone, the owner by accident).
3. Threat table: threat · what could go wrong in plain words · counter-measure · how we check it (a done condition `F-## #n`, a named test, or exact manual steps). Every row needs a check; a row without one is marked "not checked yet" and listed to the owner.
4. Personal data: what is collected, why, where stored, who sees it, how long kept, how deleted. Collect only what the features need.
5. Secrets: where passwords and keys live (never in code or documents; in `.env`, which git ignores, with fake values in `.env.example`), and how to replace them if leaked.
6. Security checks list: the checks to run at acceptance (per feature) and at release (all). `/spec-accept` and `/spec-release` run them and report PASS / FAIL / NOT RUN.
7. If approved features or the approved design are affected, list the security done conditions or design changes and propose them through `/spec-change`. Do not edit approved documents directly.
8. Ask for the owner's clear yes to approve `docs/security.md`; record date and owner name. Commit locally as `AGENTS.md` → Git says. If the owner declines the whole step, record that in `docs/design.md` (through `/spec-design` or `/spec-change`) and stop.

## Done when (report each as PASS / FAIL / NOT RUN)
- [ ] Threat table complete; each row tied to a check, or marked "not checked yet" and told to the owner
- [ ] Personal data and secrets sections filled
- [ ] Security checks list written for acceptance and release
- [ ] Affected approved documents handed to `/spec-change`
- [ ] Owner's approval recorded and committed (or the document left Draft, or the decline recorded in the design)

**Next:** back to `/spec-design` approval, `/spec-change` for added security conditions, or continue the normal flow.
