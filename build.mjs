import { cpSync, mkdirSync } from 'node:fs';
import { execSync } from 'node:child_process';

execSync('tsc -p tsconfig.app.json', { stdio: 'inherit' });
mkdirSync('dist', { recursive: true });
cpSync('index.html', 'dist/index.html');
cpSync('src/styles.css', 'dist/assets/styles.css');
