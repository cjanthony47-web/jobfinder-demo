import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';

const required = [
  'README.md',
  'index.html',
  'app.js',
  'styles.css',
  '.env.example',
  '.gitignore',
  'data/demo-target-profile.json',
  'data/demo-ranked-queue.json',
  'data/demo-source-refresh-summary.json',
  'data/demo-approval-queue.json',
  'data/demo-packet-preview.json',
  'data/demo-app-config.json',
  'screenshots/Screenshot-MANIFEST.md',
  'screenshots/Screenshot-SAFETY-REVIEW.md',
  'screenshots/jobfinder-demo-repo-local-app.png',
  'docs/GITHUB-PUBLISH-CHECKLIST.md',
  'docs/PUBLIC-STAGING-MANIFEST.md',
];

const fail = (message) => { console.error(`demo-check FAIL: ${message}`); process.exit(1); };
for (const path of required) if (!existsSync(path)) fail(`missing ${path}`);

const ignoredDirs = new Set(['.git', 'node_modules', 'dist', 'build', 'coverage']);
const textExtensions = new Set(['.md', '.json', '.html', '.js', '.css', '.example', '.gitignore']);
const textFiles = [];
const walk = (dir = '.') => {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      if (!ignoredDirs.has(entry)) walk(path);
      continue;
    }
    if (path.endsWith('.png')) continue;
    if (path === 'src/demo-check.mjs') continue;
    if ([...textExtensions].some((ext) => path.endsWith(ext))) textFiles.push(path);
  }
};
walk();

const all = textFiles.map((path) => `\n--- ${path} ---\n${readFileSync(path, 'utf8')}`).join('\n');
const forbiddenPatterns = [
  [/api[_-]?key\s*[:=]\s*['"]?[A-Za-z0-9_\-]{12,}/i, 'secret-looking API key'],
  [/secret[_-]?key\s*[:=]\s*['"]?[A-Za-z0-9_\-]{12,}/i, 'secret-looking key'],
  [/token\s*=\s*['"]?[A-Za-z0-9_\-]{12,}/i, 'secret-looking token'],
  [/BEGIN PRIVATE KEY/i, 'private key marker'],
  [/\bis\s+production-ready\b/i, 'positive production-readiness claim'],
  [/\bis\s+saas-ready\b/i, 'positive SaaS-readiness claim'],
  [/\bis\s+customer-ready\b/i, 'positive customer-readiness claim'],
  [/application_submitted"\s*:\s*true/i, 'submitted application state'],
  [/outreach_sent"\s*:\s*true/i, 'sent outreach state'],
  [/\/home\/node|\.openclaw|\bOpenClaw\b|\bJXON\b|\bMission Control\b/i, 'private workspace/internal-system marker'],
];
for (const [pattern, label] of forbiddenPatterns) {
  if (pattern.test(all)) fail(`forbidden content: ${label}`);
}

const forbiddenControlLabels = ['Apply', 'Submit', 'Send', 'Outreach', 'Execute', 'Auto-Apply', 'Contact Employer'];
for (const label of forbiddenControlLabels) {
  if (new RegExp(`>(\\s*)${label}(\\s*)<`, 'i').test(all)) fail(`forbidden control label: ${label}`);
}

for (const path of textFiles) {
  const name = basename(path).toLowerCase();
  if (name === 'cron.log' || name.includes('raw-response') || name.includes('receipt')) fail(`forbidden artifact filename: ${path}`);
}

console.log(`demo-check PASS (${textFiles.length} text files scanned)`);
