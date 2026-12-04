import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const swOutPath = path.join(process.cwd(), 'out/sw.js');

if (!fs.existsSync(swOutPath)) {
    console.warn('out/sw.js not found; skipping SW version stamp.');
    process.exit(0);
}

let sha = 'local';
try {
    sha = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
        .toString()
        .trim();
} catch {
    // fallback if git is unavailable
}

const buildVersion = `${sha}-${Date.now().toString(36)}`;
const content = fs.readFileSync(swOutPath, 'utf8');
const stamped = content.replace(
    /const CACHE_VERSION = "[^"]+";/,
    `const CACHE_VERSION = "${buildVersion}";`
);

fs.writeFileSync(swOutPath, stamped, 'utf8');
console.log(`Stamped out/sw.js with CACHE_VERSION=${buildVersion}`);
