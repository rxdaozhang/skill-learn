#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const values = Object.fromEntries(
  args
    .filter((a) => a.includes('='))
    .map((a) => a.replace(/^--/, '').split('='))
);

if (flags.has('--help') || flags.has('-h')) {
  console.log(`skill-learn installer\n\nUsage:\n  npx skill-learn-installer --target=codex\n  npx skill-learn-installer --target=agents\n  npx github:rxdaozhang/skill-learn --target=codex\n\nOptions:\n  --target=codex|agents|auto   Install target. Default: auto\n  --dir=/absolute/path         Override destination skills directory\n  --force                      Overwrite existing skill folder\n  --help                       Show help`);
  process.exit(0);
}

const target = values.target || 'auto';
const customDir = values.dir;
const force = flags.has('--force');

const home = os.homedir();
const codexHome = process.env.CODEX_HOME || path.join(home, '.codex');
const codexSkills = path.join(codexHome, 'skills');
const agentsSkills = path.join(home, '.agents', 'skills');

function resolveInstallDir() {
  if (customDir) return customDir;
  if (target === 'codex') return codexSkills;
  if (target === 'agents') return agentsSkills;

  if (fs.existsSync(codexSkills)) return codexSkills;
  if (fs.existsSync(agentsSkills)) return agentsSkills;
  return codexSkills;
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sourceCandidates = [
  path.resolve(__dirname, '..', 'skills', 'skill-learn'),
  path.resolve(__dirname, '..', 'skill-learn')
];
const sourceDir = sourceCandidates.find((candidate) => fs.existsSync(candidate));
const destRoot = resolveInstallDir();
const destDir = path.join(destRoot, 'skill-learn');

if (!sourceDir) {
  console.error(`Source skill directory not found. Looked in:\n- ${sourceCandidates.join('\n- ')}`);
  process.exit(1);
}

fs.mkdirSync(destRoot, { recursive: true });

if (fs.existsSync(destDir)) {
  if (!force) {
    console.error(`Skill already exists: ${destDir}`);
    console.error('Re-run with --force to overwrite.');
    process.exit(1);
  }
  fs.rmSync(destDir, { recursive: true, force: true });
}

fs.cpSync(sourceDir, destDir, { recursive: true });

console.log('Installed skill-learn successfully.');
console.log(`Destination: ${destDir}`);
console.log('You can now invoke the skill in your next task closure.');
