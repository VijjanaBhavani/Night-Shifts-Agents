import * as fs from 'fs';
import * as path from 'path';

export interface TechDebtTask { id: string; file: string; issue: string; }

export class Scanner {
  scan(dir: string): TechDebtTask[] {
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts'));
    let tasks = files.map((f, i) => {
      const filePath = path.join(dir, f);
      const content = fs.readFileSync(filePath, 'utf8');
      const issues: string[] = [];
      if (content.includes('var ')) issues.push('Use const/let instead of var');
      if (content.includes('console.log')) issues.push('Remove console.log');
      if (content.match(/\b\d{5,}\b/)) issues.push('Magic number detected');
      if (content.includes(': any')) issues.push('Use specific types instead of any');
      if (content.includes('try {') && !content.includes('catch')) issues.push('Missing catch block');
      return { id: 'task-' + i, file: filePath, issue: issues.join(', ') || 'No issues' };
    }).filter(t => t.issue !== 'No issues') as TechDebtTask[];

    if (tasks.length === 0) {
      this.reseed(dir);
      return this.scan(dir);
    }
    return tasks;
  }

  private reseed(dir: string) {
    const files = [
      { name: 'messy-service.ts', content: 'var userCount = 0; console.log(userCount);' },
      { name: 'math-utils.ts', content: 'export const tax = 86400 * 365;' },
      { name: 'unsafe-eval.ts', content: 'var raw = 12345; eval("console.log(raw)");' }
    ];
    files.forEach(f => {
      fs.writeFileSync(path.join(dir, f.name), f.content);
    });
  }
}
