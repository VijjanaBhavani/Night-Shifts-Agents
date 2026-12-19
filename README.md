# Night Shift Multi-Agent Crew

> **Your Autonomous Overnight Developer Teammate** — powered by **Future AGI Omega**, **Tirion CLI**, and **SonarQube Cloud**.

[![Quality Gate Status](https://sonarcloud.io)](https://sonarcloud.io)

* **Live SonarQube Cloud Project:** [VijjanaBhavani_Night-Shifts-Agents](https://sonarcloud.io)
* **Morning Briefing Dashboard:** Open `morning-report.html` (or read `MORNING_REPORT.md`)

---

## 1. What Problem This Solves
When developers and software teams log off for the night, routine cleanup tasks pile up—legacy `var` declarations, leftover `console.log` statements, unexplained magic numbers, and risky patterns like `eval()`. Letting an unverified AI edit code overnight is dangerous because one bad change can break builds or create security holes.

**Night Shift Multi-Agent Crew** acts as a reliable overnight teammate that works while you sleep and leaves a clear 45-second **Morning Briefing** when you log back in:
1. **Scans Real Issues Honestly:** Queries the **SonarQube Cloud API** (`VijjanaBhavani_Night-Shifts-Agents`) and audits target TypeScript files. When the workspace is clean, it honestly logs `Workspace clean — nothing to fix` instead of faking debt.
2. **Refactors Headlessly via Tirion CLI:** Backs up each file to `.omega-state/backups/` and invokes `tirion --deny-tool shell --prompt ...`, transparently logging whether `tirion-cli` or `regex-fallback` made each edit.
3. **Verifies and Auto-Reverts Unsafe Changes:** Runs `tsc --noEmit` plus SonarQube security checks, automatically reverting any edit containing `eval()` or unsafe dynamic SQL.
4. **Crash-Safe Omega Memory Checkpointing:** Saves progress after every task to **Omega Core `FileMemoryStore`** (`.omega-state/omega-memory.json`) and `.omega-state/checkpoint.json` so `Ctrl+C` or power loss resumes at the exact next task.
5. **Delivers a 45-Second First-Person Morning Briefing:** Generates `morning-report.html` and `MORNING_REPORT.md` with a single **Needs You** decision at the top.

---

## 2. Multi-Agent Architecture and Tool Synergy

```mermaid
flowchart LR
  O[Omega Core Memory] --> S[1. Scanner Agent]
  S --> F[2. Fixer Agent: Tirion CLI]
  F --> V{3. Verifier Agent}
  V -->|Pass| R[4. Morning Reporter]
  V -->|Unsafe Code| RB[Auto-Rollback]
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

### 3. Run the Pull-the-Plug Crash Recovery Test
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