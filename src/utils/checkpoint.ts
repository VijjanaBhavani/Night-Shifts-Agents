import * as fs from 'node:fs';
import * as path from 'node:path';

export interface TaskRecord { id?: string; file: string; issue: string; line?: number; }
export interface CrashRecord { event: string; timestamp: string; tasks: TaskRecord[]; }
export interface CheckpointState { pendingTasks: TaskRecord[]; completed: TaskRecord[]; rolledBack: TaskRecord[]; crashes: CrashRecord[]; }

const STATE_DIR = '.omega-state';
const CHECKPOINT_FILE = path.join(STATE_DIR, 'checkpoint.json');
const OMEGA_MEMORY_FILE = path.join(STATE_DIR, 'omega-memory.json');

export const load = (): CheckpointState => {
  if (!fs.existsSync(STATE_DIR)) fs.mkdirSync(STATE_DIR, { recursive: true });
  if (!fs.existsSync(CHECKPOINT_FILE)) return { pendingTasks: [], completed: [], rolledBack: [], crashes: [] };
  return JSON.parse(fs.readFileSync(CHECKPOINT_FILE, 'utf8')) as CheckpointState;
};

export const save = async (state: CheckpointState): Promise<void> => {
  if (!fs.existsSync(STATE_DIR)) fs.mkdirSync(STATE_DIR, { recursive: true });
  fs.writeFileSync(CHECKPOINT_FILE, JSON.stringify(state, null, 2));
  try {
    const omegaCore = await import('@future-agi/omega-core');
    if (omegaCore.FileMemoryStore) {
      const store = new omegaCore.FileMemoryStore(OMEGA_MEMORY_FILE);
      await store.put({ scope: 'agent', ownerId: 'night-shift-crew', content: JSON.stringify({ completed: state.completed.length, pending: state.pendingTasks.length, rolledBack: state.rolledBack.length }), tags: ['checkpoint'], importance: 0.9 });
    }
  } catch {
    // Fallback persisted to checkpoint.json
  }
};
