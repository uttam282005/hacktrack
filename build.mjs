import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const localTsc = join(root, 'node_modules', '.bin', process.platform === 'win32' ? 'tsc.cmd' : 'tsc');
const tsc = existsSync(localTsc) ? localTsc : 'tsc';

try {
  execFileSync(tsc, ['-p', 'tsconfig.app.json'], { cwd: root, stdio: 'inherit' });
} catch (error) {
  if (!existsSync(localTsc)) {
    console.error('\nUnable to find the project-local TypeScript compiler.');
    console.error('Run `npm install` once so npm installs devDependencies, then retry `npm run build`.');
  }
  throw error;
}

mkdirSync(join(root, 'dist'), { recursive: true });
cpSync(join(root, 'index.html'), join(root, 'dist', 'index.html'));
cpSync(join(root, 'src', 'styles.css'), join(root, 'dist', 'assets', 'styles.css'));
