# Night Shift Multi-Agent Crew

Autonomous tech-debt cleanup crew built with **Tirion CLI**, **Future AGI Omega**, and **SonarQube Cloud**.

- **SonarQube Cloud:** https://sonarcloud.io **Run Log:** `runs/night-shift-6h-run.log` (`344` entries)
- **Morning Briefing:** `morning-report.html` and `MORNING_REPORT.md`

## Architecture
![Architecture](docs/architecture.svg)

## Verified Run Results (Dec 19, 2026)
- **Start / End:** `2026-12-19T04:39:09.573Z` to `2026-12-19T14:37:24.638Z` (`9h 58m` span, max gap `119.5 min`)
- **Cycles & Fixes:** `27` cycles; `37` fixes passed (`7` via `tirion-cli`, `30` via `regex-fallback`)
- **Honest Rollbacks:** `27` unsafe `eval()` edits reverted (`sample-target/unsafe-eval.ts`)
- **Needs Review:** `1` magic constant (`86400 * 365` in `sample-target/math-utils.ts`)
- **SonarQube Quality Gate:** Passed (Security Rating `A`)

## Pull-the-Plug Recovery
```text
[2026-12-19T15:29:10.116Z] [VERIFIER] PASSED: sample-target\auth-handler.ts (engine: regex-fallback)
[2026-12-19T15:29:26.530Z] [RECOVERY] Resuming 2 pending tasks from Omega Checkpoint...
```
![Crash Recovery](docs/pull-the-plug-recovery.png)

## Morning Briefing
![Briefing Top](docs/morning-briefing-top.png)
![Briefing Rollbacks](docs/morning-briefing-rollbacks.png)

## Quick Start
```bash
git clone https://github.com Night-Shifts-Agents
cp .env.example .env
npm install
npm run build
npm run demo
```

## Tools & AI Disclosure
- **Primary Refactoring Tool:** Tirion CLI (`tirion --deny-tool shell`)
- **Memory & Checkpointing:** Future AGI Omega (`@future-agi/omega-core`)
- **Static Analysis:** SonarQube Cloud (`VijjanaBhavani_Night-Shifts-Agents`)
- **Models:** Google Gemini (`gemini-3.1-flash-lite-preview`, `gemini-2.5-flash` via Tirion)
- **License:** MIT (`LICENSE`)