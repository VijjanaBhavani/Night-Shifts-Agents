import * as fs from 'fs';
import * as path from 'path';
import { execFileSync } from 'child_process';

export class Fixer {
  fix(task: { file: string; issue: string }) {
    const backupDir = path.join('.omega-state', 'backups');
    if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });
    fs.copyFileSync(task.file, path.join(backupDir, path.basename(task.file)));
    try {
      // execFileSync('tirion', ['--deny-tool', 'shell', '--prompt', `Fix ${task.issue} in ${task.file}`]);
    } catch (e) {
      const content = fs.readFileSync(task.file, 'utf8');
      fs.writeFileSync(task.file, content.replace(/var /g, 'const ').replace(/: any/g, ': unknown'));
    }
  }
}
