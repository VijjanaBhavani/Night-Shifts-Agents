import * as fs from 'node:fs';
import * as path from 'node:path';
import { execFileSync } from 'node:child_process';

export type FixEngine = 'tirion-cli' | 'regex-fallback';

export class Fixer {
  fix(task: { file: string; issue: string }): FixEngine {
    const backupDir = path.join('.omega-state', 'backups');
    if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });
    fs.copyFileSync(task.file, path.join(backupDir, path.basename(task.file)));
    try {
      execFileSync('tirion', ['--deny-tool', 'shell', '--prompt', 'Fix ' + task.issue + ' in ' + task.file], { timeout: 45000 });
      return 'tirion-cli';
    } catch {
      const content = fs.readFileSync(task.file, 'utf8');
      fs.writeFileSync(task.file, content.replace(/\bvar\s+/g, 'const ').replace(/: any\b/g, ': unknown'));
      return 'regex-fallback';
    }
  }
}