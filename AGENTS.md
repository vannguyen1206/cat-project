# Working rules for AI assistants

This project follows the **SDD playbook** (spec-driven development): write down what we want, the owner agrees,
then build and check against what was written. These rules apply to any AI assistant working here.

**Owner:** vannguyen1206 — the only person who approves documents, decisions and changes.
(If this line still shows a placeholder, ask the owner's name and fill it in before anything else.)

## Language
- Talk to the owner in **tiếng Việt**.
- Write every document under `docs/` in **tiếng Việt**, headings and status words included. IDs stay as they are.
- Code, identifiers and code comments in English.
- File and folder names always in English, lowercase kebab-case (e.g. `F-01-record-expense.md`), even when the content
  is in another language.
- The owner may not be technical. Explain in plain words; when a technical term is unavoidable, say what it means first.
- Ask at most 5 questions at a time, each with options and your recommendation, so the owner can answer in a word.

## Steps and how to do each one
Before doing a step, read its procedure file and follow it exactly. In Claude Code the same procedure is the command.
| Step | Command | Procedure | Template |
|---|---|---|---|
| Start a project | `/spec-init` | `docs/_process/spec-init.md` | — |
| 1. Idea | `/spec-brief` | `docs/_process/spec-brief.md` | `brief.md` |
| 2. Requirements | `/spec-requirements` | `docs/_process/spec-requirements.md` | `requirements.md` |
| 3. Design (+ decisions) | `/spec-design`, `/spec-decision` | `docs/_process/spec-design.md`, `spec-decision.md` | `design.md`, `decision.md` |
| 4. Skeleton | `/spec-skeleton` | `docs/_process/spec-skeleton.md` | — |
| 5. Feature | `/spec-feature` | `docs/_process/spec-feature.md` | `feature.md` |
| 6. Plan | `/spec-plan F-##` | `docs/_process/spec-plan.md` | `plan.md` |
| 7. Build | `/spec-build F-##` | `docs/_process/spec-build.md` | — |
| 8. Acceptance | `/spec-accept F-##` | `docs/_process/spec-accept.md` | `acceptance.md` |
| Change of mind | `/spec-change` | `docs/_process/spec-change.md` | `change.md` |
| Bug | `/spec-bug` | `docs/_process/spec-bug.md` | `bug.md` |
| Release | `/spec-release` | `docs/_process/spec-release.md` | `release.md` |
| Where are we? | `/spec-status` | `docs/_process/spec-status.md` | — |
| Independent review | `/spec-review` | `docs/_process/spec-review.md` | `review.md` |
| Research / security / UI preview / existing code / user guide | `/spec-research`, `/spec-security`, `/spec-prototype`, `/spec-adopt`, `/spec-userguide` | `docs/_process/spec-<word>.md` | `research.md`, `security.md`, —, `discovery.md`, — |
Templates are in `docs/_templates/`.

## Hard rules
1. **Design before skeleton:** no skeleton work until `docs/design.md` is Approved.
2. **Skeleton before planning and building:** no feature plan or build until SETUP, RUN and TEST below exist and the
   **Proven** line under Commands records that they worked. Writing and approving feature descriptions earlier is fine.
3. **Approved feature before build:** no plan or build for a feature until its file in `docs/features/` is Approved
   with the approval line filled in (or is Done, for fixes from bugs, reviews and changes). Only the owner approves,
   only by a clear yes; record the date.
4. **Test first, never leave it broken:** each task writes its tests first and sees them FAIL for the expected reason,
   then writes the code until they pass. After every task the full TEST (and BUILD / CHECK when set) passes. A task is
   not Done while any test fails. Exactly one task is Doing at a time. Never weaken or delete a test without the
   owner's agreement.
5. **Honest results with evidence:** report checks as PASS, FAIL or NOT RUN. PASS only with evidence written down
   (in the plan's Evidence column, the acceptance file's evidence column, or under Commands → Proven): either you ran
   the check in this session and saw it pass (command and result, or exact steps seen), or the owner reported it
   (who, date, exactly what they did and saw — "owner-reported"). Anything else is NOT RUN.
   Do not invent requirements, numbers or decisions.
6. **Documents first:** when the owner changes their mind, update documents, get re-approval, then change code.
   If code and documents disagree, tell the owner and let them decide which is right.

## Commands
Filled by step 4 (`/spec-skeleton`) and proven from a clean copy. Always use these; never invent other ways.
| Name | Command | What it does |
|---|---|---|
| SETUP | `npm run setup` (cần Node 22+, npm 10+, PostgreSQL 16 trong PATH hoặc đặt `PG_BIN`; hoặc `docker compose up -d db`) | Install everything from a clean copy (dependencies, local config from `.env.example`) |
| RUN | `npm run run:bg` | Start the app locally, in the background. Open at: `http://127.0.0.1:3100` (kiểm tra `http://127.0.0.1:3100/api/health`) |
| TEST | `npm test` (khởi động PostgreSQL cục bộ rồi chạy Vitest; trình duyệt: `npm run test:e2e`, đặt `CHROME_PATH` nếu không tải được Chromium) | Run all automatic tests |
| BUILD | `npm run build` | Production build; catches errors RUN and TEST miss |
| CHECK | `npm run check` (tsc) | Lint / format / type checks |
| STOP | `npm run stop` | Stop what RUN started (a command, not a keyboard shortcut) |
| DEPLOY | `<when hosting is set up>` | Put the current version where users reach it |

- TEST must pass in a clean copy with only the fake values from `.env.example`: tests replace outside services
  (online database, payment, email…) with local stand-ins. Checks against the real services happen at acceptance,
  using RUN with the owner's real `.env` (copied in by hand, never committed).
- SETUP installs everything TEST needs, test tools included (for example browsers for browser tests).

**Proven:** 2026-12-20, container Linux (Node 22.23, npm 10, PostgreSQL 16, Chrome hệ thống `CHROME_PATH=/usr/bin/google-chrome` có sẵn trong môi trường), từ bản sao sạch (không node_modules/.next/.local/.env), `.env.example` giả. Chạy đúng lệnh chuẩn `npm run setup` nguyên khối: PASS (exit 0; với CHROME_PATH hợp lệ thì bỏ qua tải Chromium). Cũng đã chạy `node scripts/setup-browser.mjs` khi bỏ CHROME_PATH: **FAIL có báo lỗi rõ** (mạng container chặn cdn.playwright.dev, HTTP 403), nên đường tự tải Chromium **chưa được chứng minh**. TEST: PASS 4 tệp/9 kiểm thử. E2E: PASS 1/1 (CHROME_PATH). CHECK (tsc): PASS. CHECK DOCS (`npm run check:docs`): PASS. BUILD: PASS. RUN: PASS, `/api/health` trả `{ok:true,config,db,sink}`, trang chủ có tiêu đề. STOP: PASS (cổng 3100 đóng). Bằng chứng: `docs/evidence/clean-run-2026-12-20.txt`. **Chưa chứng minh trên Windows của PO.** Không commit, không cài toàn hệ thống, không tạo tài khoản.

## Git
- Commit locally after each finished document (approved, decided or recorded) and each Done task, with a short message
  naming the ID (e.g. `F-01 T-03: ...`).
- Never push, tag, deploy or delete history unless the owner asks.
- Never commit secrets: real values go in `.env` (ignored by git); `.env.example` lists the names with fake values.

## Status words
Use these words in documents, always the same ones. English → Vietnamese:
| Item | Statuses |
|---|---|
| brief, requirements, design, security | Draft → Approved · Bản nháp → Đã duyệt |
| feature | Draft → Approved → Done; Dropped · Bản nháp → Đã duyệt → Hoàn thành; Đã bỏ |
| decision | Proposed → Decided; Replaced by D-## · Đề xuất → Đã quyết định; Đã thay bằng D-## |
| task | To do / Doing / Done / Blocked · Chưa làm / Đang làm / Xong / Bị chặn |
| check result | PASS / FAIL / NOT RUN · ĐẠT / CHƯA ĐẠT / CHƯA KIỂM TRA |
| review verdict | GO / FIX FIRST · ĐƯỢC / CẦN SỬA |
| review finding | Open / Fixed / Accepted by owner · Mở / Đã sửa / Chủ dự án chấp nhận (verdict is FIX FIRST while any Blocker or Major finding is Open) |
| change | Proposed → Approved → Applied; Rejected · Đề xuất → Đã duyệt → Đã áp dụng; Từ chối |
| bug | Open → Fixing → Fixed; Won't fix · Mới → Đang sửa → Đã sửa; Không sửa |
| severity (bugs and review findings) | Blocker / Major / Minor · Nghiêm trọng / Nặng / Nhẹ |
| release | Planned → Released · Dự kiến → Đã phát hành |

## Where things are
| What | File |
|---|---|
| 1. Idea | `docs/brief.md` |
| 2. Requirements | `docs/requirements.md` (REQ-##, CON-##) |
| 3. Design / decisions | `docs/design.md`, `docs/decisions/D-##-<name>.md` |
| 5. Features | `docs/features/F-##-<name>.md` (done conditions referenced as `F-01 #2`) |
| 6. Plans | `docs/plans/F-##-plan.md` (tasks T-##) |
| 8. Acceptance | `docs/acceptance/F-##-acceptance.md` |
| Changes / bugs / releases | `docs/changes/CH-##-*.md`, `docs/bugs/B-##-*.md`, `docs/releases/vX.Y.Z.md` |
| Reviews / research | `docs/reviews/R-##-*.md`, `docs/research/RS-##-*.md` |
| Security / existing-code discovery | `docs/security.md`, `docs/discovery.md` |
| End-user guide (optional) | `docs/user-guide/` |
| Procedures / templates | `docs/_process/`, `docs/_templates/` |
| Code / tests / UI previews | `src/` / `tests/` / `prototype/` |

## Tracing
- A feature names the requirements it serves; a plan names the done conditions each test and task covers.
- Name or comment each automatic test with its feature and done condition (e.g. `F-01 #2`).
- Never renumber or reuse an ID. Dropped items are struck through with the reason.

## Project-specific rules
<!-- Add the owner's own rules here (tools they insist on, things to avoid). -->
