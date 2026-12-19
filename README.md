# Night Shift Multi-Agent System

Automated Tech Debt & Code Quality Cleanup.

## Architecture
- Scanner: Identifies issues in sample-target/.
- Fixer: Refactors code via Tirion CLI or AI fallback.
- Verifier: Validates changes and performs rollback on failure.
- Reporter: Generates daily summary dashboard.

## Setup
1. 
pm install
2. 
pm run build
3. 
pm run demo
4. 
pm run night-shift

## Crash Recovery
The system checkpoints state in .omega-state/checkpoint.json and resumes automatically on restart.
