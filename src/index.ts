import { Scanner } from './agents/scanner';
import { Fixer } from './agents/fixer';
import { Verifier } from './agents/verifier';
import { Reporter } from './agents/reporter';
import * as checkpoint from './utils/checkpoint';
import * as fs from 'fs';
import * as path from 'path';

const mode = process.argv.find(a => a.startsWith('--mode='))?.split('=')[1];

async function runCycle() {
  const scanner = new Scanner();
  const fixer = new Fixer();
  const verifier = new Verifier();
  const reporter = new Reporter();
  let state = checkpoint.load();
  const logStream = fs.createWriteStream('runs/night-shift.log', { flags: 'a' });

  if (state.pendingTasks.length > 0) {
    state.crashes.push({ event: 'Crash recovery', timestamp: new Date().toISOString(), tasks: [...state.pendingTasks] });
  }

  if (state.pendingTasks.length === 0) {
    console.log('[SCANNER] Scanning sample-target for tech debt...');
    state.pendingTasks = scanner.scan('sample-target');
  }

  const needsReview: { file: string; issue: string }[] = [];

  while (state.pendingTasks.length > 0) {
    const task = state.pendingTasks[0];
    console.log(`[FIXER -> TIRION] Applying fix to: ${task.file}`);
    fixer.fix(task);
    console.log(`[VERIFIER] Verifying: ${task.file}`);
    const result = verifier.verify(task);
    if (result.success) {
      state.completed.push(task);
      if (result.needsReview) {
        needsReview.push(task);
      }
    } else if (result.rolledBack) {
      state.rolledBack.push({ ...task, issue: task.issue + ' (ROLLED_BACK)' });
    }
    state.pendingTasks.shift();
    checkpoint.save(state);
  }
  
  console.log('[REPORTER] Generating dashboard report...');
  reporter.generate({ fixed: state.completed, rolledBack: state.rolledBack, crashes: state.crashes, needsReview });
  logStream.write(`${new Date().toISOString()} - Cycle complete\n`);
}

if (mode === 'demo') {
  runCycle();
} else if (mode === 'night-shift') {
  setInterval(runCycle, 15 * 60 * 1000);
  runCycle();
}
