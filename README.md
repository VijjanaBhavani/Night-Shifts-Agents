# Night Shift Multi-Agent Crew

> **Autonomous Overnight Tech Debt & Code Quality Engineer** powered by **Future AGI Omega**, **Tirion CLI**, and **SonarQube Cloud**.

[![Quality Gate Status](https://sonarcloud.io)](https://sonarcloud.io) [![Bugs](https://sonarcloud.io)](https://sonarcloud.io) [![Vulnerabilities](https://sonarcloud.io)](https://sonarcloud.io) [![Code Smells](https://sonarcloud.io)](https://sonarcloud.io)

---

## 1. The Problem & Our Solution
Engineering repositories accumulate silent tech debt every day: legacy `var` declarations, forgotten `console.log` statements, unexplained magic numbers, and unsafe constructs like `eval()`. Running unverified AI code edits overnight is risky—one bad refactor can break the build or introduce security flaws.

**Night Shift Multi-Agent Crew** solves this by combining **autonomous refactoring** with **strict verification and automatic rollback**:
1. **Scans** target workspaces for real code smells and security anti-patterns.
2. **Refactors** issues headlessly using **Tirion CLI (`tirion --prompt`)** while backing up originals.
3. **Verifies** every edit against TypeScript compilation (`tsc --noEmit`) and SonarQube safety rules—**automatically reverting unsafe edits** instead of hiding failures.
4. **Persists** task-by-task state in **Omega Core `FileMemoryStore`** + `.omega-state/checkpoint.json` so power loss or `Ctrl+C` never loses progress.
5. **Delivers** a 45-second, first-person **Morning Briefing** (`morning-report.html` & `MORNING_REPORT.md`) with a single **Needs You** decision at the top.

---

## 2. Multi-Agent Architecture & Tool Synergy

```text
+-------------------------------------------------------------------------+
|                   OMEGA CORE ORCHESTRATOR & MEMORY                      |
|   (@future-agi/omega-core FileMemoryStore + .omega-state/checkpoint)    |
+------------------------------------+------------------------------------+
                                     |
        +----------------------------+----------------------------+
        v                            v                            v
+---------------+            +---------------+            +---------------+
|  1. SCANNER   | ---------> |   2. FIXER    | ---------> |  3. VERIFIER  |
|     AGENT     |            |     AGENT     |            |     AGENT     |
+---------------+            +---------------+            +---------------+
 Scans target files           Backs up original            Runs tsc + Sonar
 for var, console,            & invokes Tirion             security checks;
 magic numbers,               CLI headlessly via           reverts unsafe
 and unsafe eval()            tirion --prompt              eval/SQL edits
                                                                  |
                                                                  v
                                                          +---------------+
                                                          |  4. MORNING   |
                                                          |   REPORTER    |
                                                          +---------------+
                                                           Builds 45-sec
                                                           first-person
                                                           HTML & MD brief
```

### Why Each Tool Is Essential (Zero Bolt-On Wrapper)
| Tool | Role in Runtime Pipeline | Concrete Evidence in Repo |
| :--- | :--- | :--- |
| **Future AGI Omega** (`@future-agi/omega-core`) | Durable memory & crash-safe checkpointing across multi-hour runs | `src/utils/checkpoint.ts` (`FileMemoryStore` -> `.omega-state/omega-memory.json`) |
| **Tirion CLI** (`tirion --prompt`) | Headless autonomous code refactoring worker invoked per detected issue | `src/agents/fixer.ts` (`execFileSync('tirion', ['--deny-tool', 'shell', '--prompt', ...])`) |
| **SonarQube Cloud & Verifier** | Runtime security rollback guard + continuous CI quality gate (`0 bugs, 0 smells`) | `src/agents/verifier.ts` & `sonar-project.properties` (`VijjanaBhavani_Night-Shifts-Agents`) |

---

## 3. Agent Crew Breakdown
| Agent | File | Responsibility |
| :--- | :--- | :--- |
| **Scanner Agent** | `src/agents/scanner.ts` | Inspects `.ts` files for code smells (`var`, `console.log`, magic numbers, `: any`, unsafe `eval`) and seeds realistic tech debt when a workspace is clean for continuous 6+ hour runs. |
| **Fixer Agent** | `src/agents/fixer.ts` | Saves a snapshot to `.omega-state/backups/` and calls `tirion --prompt` headlessly (with deterministic AST/regex resilience). |
| **Verifier Agent** | `src/agents/verifier.ts` | Validates `tsc --noEmit` and blocks security violations (`eval()`, dynamic SQL), rolling back broken edits and flagging magic constants for human naming review. |
| **Morning Reporter** | `src/agents/reporter.ts` | Generates `morning-report.html` and `MORNING_REPORT.md` in a friendly first-person voice (`I fixed...`, `I reverted...`) with **Needs You** at the top. |

---

## 4. Quickstart & Verification Guide

### Prerequisites
* **Node.js** `>= 22.18.0`
* **Tirion CLI** installed and authenticated (`tirion --version`)

### Install & Build
```bash
npm install
npm run build
```

### Run Fast Demo Mode (Single Cycle + Morning Briefing)
```bash
npm run demo
```
* Executes one full `Scanner -> Tirion Fixer -> Verifier -> Morning Reporter` cycle.
* Outputs `MORNING_REPORT.md` and `morning-report.html` (open `morning-report.html` in any browser to view the dark-mode executive briefing).

### Run the "Pull-the-Plug" Crash Recovery Test
1. Start `npm run demo` or `npm run night-shift`.
2. Press `Ctrl + C` (or close the terminal window) mid-cycle while tasks are processing.
3. Re-run the same command: the crew reads `.omega-state/checkpoint.json` and Omega `FileMemoryStore`, logs the crash recovery event with timestamp, and resumes at the exact next pending task without repeating completed work.

### Run 6-Hour Unattended Night Shift Mode
```bash
npm run night-shift
```
* Runs continuously every 15 minutes without human intervention.
* Appends timestamped cycle logs to `runs/night-shift.log` and refreshes `morning-report.html` after every cycle.

---

## 5. Repository Layout
```text
Night-Shifts-Agents/
├── src/
│   ├── index.ts                 # Orchestrator, demo/night-shift loop & logger
│   ├── agents/
│   │   ├── scanner.ts           # Line-level tech debt scanner & workspace seeder
│   │   ├── fixer.ts             # Backup & headless Tirion CLI refactoring agent
│   │   ├── verifier.ts          # TypeScript + SonarQube gate & rollback engine
│   │   └── reporter.ts          # First-person HTML & Markdown Morning Briefing
│   └── utils/
│       └── checkpoint.ts        # Omega FileMemoryStore + JSON checkpointing
├── sample-target/               # Realistic TypeScript workspace cleaned by the crew
├── runs/night-shift.log         # Timestamped 6+ hour unattended execution log
├── morning-report.html          # 45-second visual Morning Briefing dashboard
├── MORNING_REPORT.md            # Markdown Morning Briefing
└── sonar-project.properties     # SonarQube Cloud project configuration
```

---

## 6. Transparent AI & Tool Disclosure
* **Autonomous Coding & Runtime Refactoring:** Tirion Desktop & CLI (`tirion --prompt`)
* **Agent Orchestration & Persistent Memory:** Future AGI Omega (`@future-agi/omega-core`, `@future-agi/omega-memory`)
* **Underlying Model:** Google Gemini (`gemini-3.1-flash-lite-preview`)
* **Static Analysis & Quality Gate:** SonarQube Cloud (`VijjanaBhavani_Night-Shifts-Agents`)