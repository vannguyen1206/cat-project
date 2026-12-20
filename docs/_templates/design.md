<!--
TEMPLATE — Step 3: Design (/spec-design).
File name: docs/design.md
Write the filled document in the owner's language, headings and status words included (see AGENTS.md → Status words).
One document for the whole technical picture, readable by a non-technical owner: every section starts with ONE plain sentence saying what the section is.
Hard choices go in docs/decisions/D-##-*.md; link them here.
Done when: the owner understands each section, every REQ and CON is covered, no open questions remain, and the owner has approved it. No skeleton work before that.
-->
# Design — <Project name>

**Status:** Draft <!-- Draft → Approved (owner says yes). -->
**Approved:** <!-- "<yyyy-mm-dd> by <owner>". On re-approval after a change, write the new date first and keep the history: "<date> by <owner> (re-approved after CH-##; first <date>)". -->
**Based on:** requirements.md

## Summary
<!-- In plain words: what we are building and how, in 3–5 sentences. -->

## Main parts
<!-- First sentence: "The software is made of these pieces." Then a table: part | what it does | talks to. A small text or mermaid diagram is optional. -->
| Part | What it does | Talks to |
|---|---|---|
| <...> | <...> | <...> |

## Technology choices
<!-- First sentence: what tools/languages we use and why. One line of reason each; link the decision. -->
| Need | Choice | Why (one line) | Decision |
|---|---|---|---|
| <...> | <...> | <...> | D-01 |

## Data
<!-- First sentence: what information the product keeps. Per kind: fields at a high level, and where it is stored. -->
- **<Kind of information>** — fields: <...> — stored in: <...>

## Connections to outside services
<!-- First sentence: which other services the product talks to. Write "None" if none. What for, cost, what if it is down. -->
- <...>

## Screens / map of the app
<!-- First sentence: where the user can go. List main screens or entry points (commands, pages, endpoints) with one line each. -->
- <...>

## Where it runs for users
<!-- First sentence: where the finished app lives and how users reach it. Where it is hosted, how users get to it (web address / app store / installer), what it costs per month, and check that cost against the CON-## about money. Usually linked to a decision D-##. Write "Only on the owner's own computer" if that is the plan. -->
- Hosted at: <...>
- Users reach it by: <URL / app store / installer>
- Cost per month: <...> (checked against CON-##)
- Decision: D-##

## Security and privacy basics
<!-- First sentence: who may see what and how secrets are kept. Secrets never go in the repository. docs/security.md is REQUIRED when the product holds personal data, has accounts, handles money, or is reachable from the internet, unless the owner declines; if the owner declines, record that here with the date. -->
- Who can see what: <...>
- Secrets (passwords, keys): <...>
- security.md: <required / not needed / owner declined on <yyyy-mm-dd>>

## Configuration and outside setup
<!-- First sentence: what must be configured outside the code. List what goes in .env and .env.example (names only; real values never in the repo), and which online accounts or databases must be created. Their setup must be scripted or written down step by step in the repo. Write "None" if none. -->
- In `.env` / `.env.example`: <names of settings>
- Online accounts / databases to create: <...> — setup is <scripted in ... / written in ...>

## How to run and test
<!-- First sentence: how anyone starts the app and runs its checks. Planned commands; final values are recorded in AGENTS.md → Commands by step 4. For every kind of test needed, name the tool: unit tests always; browser / end-to-end tests too if the app has a screen. -->
- SETUP (planned): <...>
- RUN (planned): <...>
- TEST (planned): <...>
- BUILD (planned): <or "no build step">
- Test types and tooling:
  | Test type | Tool | Used for |
  |---|---|---|
  | unit | <...> | <...> |
  | browser / end-to-end (if there is a UI) | <...> | <...> |

## Constraints covered
<!-- First sentence: how each general condition is met. -->
| Condition | How |
|---|---|
| CON-01 | <...> |

## Open questions
<!-- Must be empty before approval. -->
