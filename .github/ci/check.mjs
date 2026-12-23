// Checks every lesson example: syntax of each script, then install + build (+ tests) for each npm project.
// Usage: node .github/ci/check.mjs [syntax|projects]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync, execSync } from 'node:child_process';

const root = new URL('../..', import.meta.url).pathname;
const skipDirs = new Set(['node_modules', '.git', '.github', 'dist', 'build', '.next', 'public']);
// Files that fail on purpose in the lesson (they show the error on screen).
const expectedSyntaxErrors = new Set([
  'javascript-from-zero/ep02-variables-and-types/let-protects.js',
  'javascript-from-zero/ep12-errors-and-debugging/syntax-error.js',
  'javascript-internals/ep03-how-v8-runs-code/syntax-error.js',
]);
const nativesSyntax = new Set(['javascript-internals/ep03-how-v8-runs-code/maps.js']);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (skipDirs.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

const mode = process.argv[2] ?? 'all';
let failed = 0;
const files = walk(root);

if (mode === 'all' || mode === 'syntax') {
  let n = 0;
  for (const f of files.filter((f) => /\.(c|m)?js$/.test(f))) {
    const rel = relative(root, f);
    if (rel.includes('/react-receipt/') || rel.includes('/next-app/')) continue; // bundled by their build step
    const args = nativesSyntax.has(rel) ? ['--allow-natives-syntax', '--check', f] : ['--check', f];
    let ok = true;
    try { execFileSync(process.execPath, args, { stdio: 'pipe' }); } catch { ok = false; }
    n++;
    if (ok === expectedSyntaxErrors.has(rel)) { failed++; console.log(`FAIL syntax ${rel} (expected ${expectedSyntaxErrors.has(rel) ? 'an error' : 'OK'})`); }
  }
  console.log(`syntax: ${n} files checked`);
}

if (mode === 'all' || mode === 'projects') {
  const projects = files.filter((f) => f.endsWith('package.json')).map((f) => join(f, '..'));
  for (const dir of projects) {
    const rel = relative(root, dir);
    const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    if (!Object.keys(deps).length) continue;
    const run = (cmd) => {
      try { execSync(cmd, { cwd: dir, stdio: 'pipe', timeout: 600_000 }); console.log(`ok   ${rel}: ${cmd}`); }
      catch (e) { failed++; console.log(`FAIL ${rel}: ${cmd}\n${String(e.stdout ?? '')}${String(e.stderr ?? '')}`.slice(0, 4000)); }
    };
    let hasLock = true;
    try { statSync(join(dir, 'package-lock.json')); } catch { hasLock = false; }
    run(hasLock ? 'npm ci --no-audit --no-fund' : 'npm install --no-audit --no-fund');
    if (pkg.scripts?.build) run('npm run build');
    if (deps.vitest) run('npx vitest run');
  }
}

if (failed) { console.log(`${failed} problem(s)`); process.exit(1); }
console.log('all checks passed');
