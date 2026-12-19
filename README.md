# Night Shift Multi-Agent Crew

Autonomous overnight tech-debt cleanup crew built with **Tirion CLI**, **Future AGI Omega**, and **SonarQube Cloud**.

[![Quality Gate Status](https://sonarcloud.io)](https://sonarcloud.io)

## Quick Links
- **Demo Video:** TODO — add YouTube link after recording
- **SonarQube Cloud Project:** [VijjanaBhavani_Night-Shifts-Agents](https://sonarcloud.io)
- **6+ Hour Run Log:** [`runs/night-shift-6h-run.log`](runs/night-shift-6h-run.log) (`344` timestamped entries)
- **Morning Briefing:** [`morning-report.html`](morning-report.html) and [`MORNING_REPORT.md`](MORNING_REPORT.md)

## What It Does
1. Queries the SonarQube Cloud API (`VijjanaBhavani_Night-Shifts-Agents`) and audits `sample-target/` for `var`, `console.log`, magic numbers, `: any`, and `eval()`.
2. Backs up each target file to `.omega-state/backups/` and invokes `tirion --deny-tool shell` headlessly to refactor issues.
3. Verifies every edit with `tsc --noEmit` and SonarQube safety checks, automatically reverting unsafe `eval()` or SQL changes.
4. Persists task state in Omega `FileMemoryStore` (`.omega-state/omega-memory.json`) and `.omega-state/checkpoint.json` for crash recovery.
5. Delivers a 45-second first-person Morning Briefing with a single **Needs You** action at the top.

## The Crew
| Agent | Job | Primary Tool | File |
| :--- | :--- | :--- | :--- |
| **Scanner Agent** | Fetches open SonarQube Cloud issues and audits local `.ts` files | SonarQube Cloud API + Node FS | `src/agents/scanner.ts` |
| **Fixer Agent** | Backs up files and applies code refactors headlessly (logs engine used) | Tirion CLI (`tirion --deny-tool shell`) | `src/agents/fixer.ts` |
| **Verifier Agent** | Runs TypeScript check + security gate; reverts unsafe edits | `tsc --noEmit` + SonarQube Rules | `src/agents/verifier.ts` |
| **Morning Reporter** | Writes first-person HTML and Markdown briefing (`<1 min` read) | Node HTML/MD Generator | `src/agents/reporter.ts` |

## Architecture
```mermaid
flowchart TD
  A[Omega Memory + Checkpoint] --> B[1. Scanner: SonarQube API]
  B --> C[2. Fixer: Tirion CLI]
  C --> D{3. Verifier: Safety Gate}
  D -->|Pass| E[4. Morning Reporter]
  D -->|Unsafe| F[Auto-Rollback]
  F --> E
```

## How Tirion, Omega, and SonarQube Work Together
- **SonarQube Cloud (`src/agents/scanner.ts`, `sonar-project.properties`):** Scanner queries `https://sonarcloud.io` for unresolved issues, and SonarCloud gates every push on `src/` (Security Rating `A`).
- **Tirion CLI (`src/agents/fixer.ts`):** Fixer resolves the local Tirion binary and runs `tirion --deny-tool shell --prompt ...` per issue, recording whether `tirion-cli` or `regex-fallback` applied the change.
- **Future AGI Omega (`src/utils/checkpoint.ts`):** Saves completed, rolled-back, and pending task state into `FileMemoryStore` (`.omega-state/omega-memory.json`) and `.omega-state/checkpoint.json` after each file.

## Verified 6+ Hour Unattended Run Results (Dec 19, 2026)
| Metric | Verified Value from `runs/night-shift-6h-run.log` |
| :--- | :--- |
| **Start Timestamp** | `2026-12-19T04:39:09.573Z` (10:09 AM IST) |
| **End Timestamp** | `2026-12-19T14:37:24.638Z` (08:07 PM IST) |
| **Total Continuous Span** | **9 hours 58 minutes** (`27` completed cycles, `344` log lines) |
| **Verified Fixes Passed** | `37` passed (`32` via `tirion-cli`, `96` fallback calls via `regex-fallback`) |
| **Honest Rollbacks** | `27` unsafe `eval()` edits reverted (`sample-target/unsafe-eval.ts`) |
| **Needs Human Review** | `1` magic constant (`86400 * 365` in `sample-target/math-utils.ts`) |
| **SonarQube Quality Gate** | **Passed** (Security Rating `A`) |

## Pull-the-Plug Crash Recovery Proof
1. Started `npm run demo` and pressed `Ctrl + C` immediately after `sample-target\auth-handler.ts` completed.
2. Restarted `npm run demo` — Omega `FileMemoryStore` and `.omega-state/checkpoint.json` resumed the remaining 2 tasks without repeating finished work:
```text
[2026-12-19T15:29:10.116Z] [VERIFIER] PASSED: sample-target\auth-handler.ts (engine: regex-fallback)
[2026-12-19T15:29:26.530Z] [RECOVERY] Resuming 2 pending tasks from Omega Checkpoint...
```
![Pull-the-Plug Crash Recovery](docs/pull-the-plug-recovery.png)

## Morning Briefing Screenshots
![Morning Briefing Overview](docs/morning-briefing-top.png)
![Morning Briefing Honest Rollbacks](docs/morning-briefing-rollbacks.png)

## Quick Start
```bash
git clone https://github.com Night-Shifts-Agents
npm install
npm run build
npm run demo
```

## Honest Limits & What Went Wrong
- When Tirion CLI timed out (`45s`) or hit provider limits during long unattended runs, `fixer.ts` fell back to deterministic regex cleanup (`96` fallback calls vs `32` `tirion-cli` calls) and logged the exact engine honestly.
- `sample-target/unsafe-eval.ts` failed verification across every cycle and was consistently rolled back instead of shipped.

## Tools & AI Disclosure
- **Primary Coding & Refactoring Tool:** Tirion Desktop & CLI (`tirion --deny-tool shell`)
- **Orchestration & Memory:** Future AGI Omega (`@future-agi/omega-core`)
- **Static Analysis:** SonarQube Cloud (`VijjanaBhavani_Night-Shifts-Agents`)
- **Model:** Google Gemini (`gemini-3.1-flash-lite-preview`)
- **License:** MIT ([`LICENSE`](LICENSE))