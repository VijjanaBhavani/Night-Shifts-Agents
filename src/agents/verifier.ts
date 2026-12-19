import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

export class Verifier {
  verify(task: { file: string; issue: string }): { success: boolean; rolledBack: boolean; needsReview?: boolean } {
    const content = fs.readFileSync(task.file, 'utf8');
    
    if (content.includes('eval(') || content.includes('sql')) {
      this.rollback(task);
      return { success: false, rolledBack: true };
    }

    try {
      execSync('npx tsc --noEmit', { stdio: 'ignore' });
      
      const needsReview = task.issue.includes('Magic number');
      return { success: true, rolledBack: false, needsReview };
    } catch {
      this.rollback(task);
      return { success: false, rolledBack: true };
    }
  }

  rollback(task: { file: string }) {
    const backup = path.join('.omega-state', 'backups', path.basename(task.file));
    if (fs.existsSync(backup)) fs.copyFileSync(backup, task.file);
  }
}
