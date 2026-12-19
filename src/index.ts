import { Scanner } from './agents/scanner';
import { Fixer } from './agents/fixer';
import { Verifier } from './agents/verifier';
import { Reporter } from './agents/reporter';
import * as checkpoint from './utils/checkpoint';
import * as fs from 'node:fs';

const mode = process.argv.find(a => a.startsWith('--mode='))?.split('=')[1];

async function runCycle(): Promise<void> {
  const scanner = new Scanner();
  const fixer = new Fixer();
  const verifier = new Verifier();
  const reporter = new Reporter();
  const state = checkpoint.load();
  if (!fs.existsSync('runs')) fs.mkdirSync('runs', { recursive: true });
  const logLine = (msg: string): void => {
    const line = '[' + new Date().toISOString() + '] ' + msg;
    console.log(line);
    fs.appendFileSync('runs/night-shift.log', line + '\n');
  };

  if (state.pendingTasks.length > 0) {
    logLine('[RECOVERY] Resuming ' + state.pendingTasks.length + ' pending tasks from Omega Checkpoint...');
    state.crashes.push({ event: 'Crash recovery', timestamp: new Date().toISOString(), tasks: [...state.pendingTasks] });
  } else {
    logLine('[SCANNER] Querying SonarQube Cloud API and auditing sample-target/...');
    state.pendingTasks = await scanner.scan('sample-target');
  }

  if (state.pendingTasks.length === 0) {
    logLine('[SCANNER] Workspace clean — nothing to fix.');
    reporter.generate({ fixed: state.completed, rolledBack: state.rolledBack, crashes: state.crashes, needsReview: [] });
    return;
  }

  const needsReview: { file: string; issue: string }[] = [];

  while (state.pendingTasks.length > 0) {
    const task = state.pendingTasks[0];
    logLine('[FIXER] Refactoring ' + task.file + ' (' + task.issue + ')...');
    const engine = fixer.fix(task);
    logLine('[FIXER] Edit applied via engine: ' + engine);
    logLine('[VERIFIER] Running TypeScript and SonarQube safety gate on ' + task.file + '...');
    const result = verifier.verify(task);
    if (result.success) {
      logLine('[VERIFIER] PASSED: ' + task.file + ' (engine: ' + engine + ')');
      state.completed.push({ ...task, issue: task.issue + ' [engine: ' + engine + ']' });
      if (result.needsReview) needsReview.push(task);
    } else if (result.rolledBack) {
      logLine('[VERIFIER] ROLLED_BACK: ' + task.file + ' failed safety gate (engine: ' + engine + ')');
      state.rolledBack.push({ ...task, issue: task.issue + ' [ROLLED_BACK, engine: ' + engine + ']' });
    }
    state.pendingTasks.shift();
    await checkpoint.save(state);
  }

  logLine('[REPORTER] Writing Morning Briefing (MORNING_REPORT.md and morning-report.html)...');
  reporter.generate({ fixed: state.completed, rolledBack: state.rolledBack, crashes: state.crashes, needsReview });
  logLine('[CYCLE] Complete.');
}

if (mode === 'demo') {
  void runCycle();
} else if (mode === 'night-shift') {
  setInterval(() => { void runCycle(); }, 15 * 60 * 1000);
  void runCycle();
}