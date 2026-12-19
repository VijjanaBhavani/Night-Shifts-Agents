# Night Shift Multi-Agent Crew

> **Autonomous Overnight Tech Debt and Code Quality Engineer** powered by **Future AGI Omega**, **Tirion CLI**, and **SonarQube Cloud**.

[![Quality Gate Status](https://sonarcloud.io)](https://sonarcloud.io)

* **Live SonarQube Cloud Dashboard:** [VijjanaBhavani_Night-Shifts-Agents](https://sonarcloud.io)
* **Morning Briefing Dashboard:** Open `morning-report.html` (or read `MORNING_REPORT.md`)

---

## 1. What Problem This Solves
Engineering repositories accumulate tech debt overnight: legacy `var` declarations, debug `console.log` statements, unexplained magic numbers, and unsafe constructs like `eval()`. Running unverified AI edits overnight is risky—one bad refactor can break compilation or introduce security vulnerabilities.

**Night Shift Multi-Agent Crew** solves this with an autonomous, verifiable loop:
1. **Queries SonarQube Cloud API and Audits Target Files:** Fetches open issues from SonarQube Cloud (`VijjanaBhavani_Night-Shifts-Agents`) and scans target TypeScript files. When a workspace is clean, it honestly logs `Workspace clean — nothing to fix` instead of staging or re-seeding fake debt.
2. **Refactors Headlessly via Tirion CLI:** Backs up the target file to `.omega-state/backups/` and invokes `tirion --deny-tool shell --prompt ...` (logging honestly whether `tirion-cli` or `regex-fallback` applied the patch).
3. **Verifies and Auto-Reverts Unsafe Edits:** Runs `tsc --noEmit` plus SonarQube security checks, automatically rolling back any edit containing `eval()` or unsafe dynamic SQL.
4. **Crash-Safe Omega Memory Checkpointing:** Persists task state after every item to **Omega Core `FileMemoryStore`** (`.omega-state/omega-memory.json`) and `.omega-state/checkpoint.json` so `Ctrl+C` or power loss resumes at the exact next task.
5. **Delivers a 45-Second First-Person Morning Briefing:** Generates `morning-report.html` and `MORNING_REPORT.md` with a single **Needs You** decision at the top.

---

## 2. Multi-Agent Architecture and Tool Synergy

```mermaid
flowchart LR
  O["Omega Core Memory: FileMemoryStore + Checkpoint"] --> S["1. Scanner Agent: SonarQube API + File Audit"]
  S --> F["2. Fixer Agent: Tirion CLI Headless Refactor"]
  F --> V{"3. Verifier Agent: tsc + SonarQube Gate"}
  V --|Pass| R["4. Morning Reporter: 45s First-Person Briefing"]
  V --|Unsafe eval or SQL| RB["Auto-Rollback and Honest Log"]
  RB --> R
```

### Tool Synergy Breakdown
| Tool | Role in Runtime Pipeline | Concrete Evidence in Repo |
| :--- | :--- | :--- |
| **Future AGI Omega** (`@future-agi/omega-core`) | Durable memory and crash-safe checkpointing across multi-hour runs | `src/utils/checkpoint.ts` (`FileMemoryStore` -> `.omega-state/omega-memory.json`) |
| **Tirion CLI** (`tirion --prompt`) | Headless autonomous code refactoring worker invoked per issue | `src/agents/fixer.ts` (`execFileSync('tirion', ['--deny-tool', 'shell', '--prompt', ...])`) |
| **SonarQube Cloud and Verifier** | Live issue ingestion + runtime rollback guard + CI quality gate | `src/agents/scanner.ts`, `src/agents/verifier.ts`, `sonar-project.properties` |

---

## 3. Quick Start and Verification Guide

### 1. Install and Build
```bash
npm install
npm run build
```

### 2. Run Fast Demo Mode
```bash
npm run demo
```
Runs one full `Scanner -> Tirion Fixer -> Verifier -> Morning Reporter` cycle and generates `MORNING_REPORT.md` and `morning-report.html`.

### 3. Run the "Pull-the-Plug" Crash Recovery Test
1. Start `npm run demo` or `npm run night-shift`.
2. Press `Ctrl + C` mid-cycle while tasks are processing.
3. Re-run the same command: the crew reads `.omega-state/checkpoint.json` and Omega `FileMemoryStore`, logs `[RECOVERY] Resuming ... pending tasks`, and continues without repeating completed tasks.

### 4. Run 6-Hour Unattended Night Shift Mode
```bash
npm run night-shift
```
Runs continuously every 15 minutes, writing timestamped logs (`[ISO-TIMESTAMP]`) to `runs/night-shift.log` and updating `morning-report.html`.

---

## 4. Transparent AI and Tool Disclosure
* **Autonomous Coding and Runtime Refactoring:** Tirion Desktop and CLI (`tirion --prompt`)
* **Agent Orchestration and Persistent Memory:** Future AGI Omega (`@future-agi/omega-core`, `@future-agi/omega-memory`)
* **Underlying Model:** Google Gemini (`gemini-3.1-flash-lite-preview`)
* **Static Analysis and Quality Gate:** SonarQube Cloud (`VijjanaBhavani_Night-Shifts-Agents`)