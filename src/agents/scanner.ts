import * as fs from 'node:fs';
import * as path from 'node:path';

export interface TechDebtTask { id: string; file: string; issue: string; source: 'sonarqube-cloud' | 'local-audit'; }

interface SonarApiIssue { key: string; component: string; message: string; }

export class Scanner {
  async scan(dir: string): Promise<TechDebtTask[]> {
    const tasks: TechDebtTask[] = [];
    try {
      const res = await fetch('https://sonarcloud.io');
      if (res.ok) {
        const data = (await res.json()) as { issues?: SonarApiIssue[] };
        for (const item of data.issues ?? []) {
          const rel = item.component.split(':')[1] ?? item.component;
          if (fs.existsSync(rel)) {
            tasks.push({ id: item.key, file: rel, issue: '[SonarQube] ' + item.message, source: 'sonarqube-cloud' });
          }
        }
      }
    } catch {
      // Offline fallback to local workspace audit
    }
    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts'));
      files.forEach((f, i) => {
        const filePath = path.join(dir, f);
        const content = fs.readFileSync(filePath, 'utf8');
        const issues: string[] = [];
        if (content.includes('var ')) issues.push('Use const/let instead of var');
        if (content.includes('console.log')) issues.push('Remove console.log');
        if (/\b\d{5,}\b/.test(content)) issues.push('Magic number detected');
        if (content.includes(': any')) issues.push('Use specific types instead of any');
        if (issues.length > 0) {
          tasks.push({ id: 'local-' + i + '-' + f, file: filePath, issue: issues.join(', '), source: 'local-audit' });
        }
      });
    }
    return tasks;
  }
}