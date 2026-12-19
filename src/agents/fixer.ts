import * as fs from 'node:fs';
import * as path from 'node:path';
import { execFileSync } from 'node:child_process';

export type FixEngine = 'tirion-cli' | 'regex-fallback';

function resolveTirionPath(): string {
  if (process.env.TIRION_PATH && fs.existsSync(process.env.TIRION_PATH)) {
    return process.env.TIRION_PATH;
  }
  const localApp = process.env.LOCALAPPDATA ?? '';
  const candidates = [
    path.join(localApp, 'Tirion', 'bin', 'tirion.exe'),
    path.join(localApp, 'Programs', 'Tirion', 'tirion.exe')
  ];
  return candidates.find((p) => fs.existsSync(p)) ?? '';
}

export class Fixer {
  fix(task: { file: string; issue: string }): FixEngine {
    const backupDir = path.join('.omega-state', 'backups');
    if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });
    fs.copyFileSync(task.file, path.join(backupDir, path.basename(task.file)));
    const tirionBin = resolveTirionPath();
    if (tirionBin) {
      try {
        execFileSync(tirionBin, ['--deny-tool', 'shell', '--prompt', 'Fix ' + task.issue + ' in ' + task.file], { timeout: 45000, shell: false });
        return 'tirion-cli';
      } catch {
        // Fall back to deterministic AST/regex transform
      }
    }
    const content = fs.readFileSync(task.file, 'utf8');
    fs.writeFileSync(task.file, content.replace(/\bvar\s+/g, 'const ').replace(/: any\b/g, ': unknown'));
    return 'regex-fallback';
  }
}