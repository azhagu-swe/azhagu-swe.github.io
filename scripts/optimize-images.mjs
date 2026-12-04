import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

function collectImages(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const results = [];
    for (const entry of entries) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            results.push(...collectImages(full));
        } else if (/\.(png|jpe?g|webp)$/i.test(entry.name)) {
            results.push(full);
        }
    }
    return results;
}

const files = collectImages('public/image');
console.log(`Found ${files.length} images to check/optimize.`);

try {
    execSync('npx --yes sharp-cli --version', { stdio: 'inherit' });
} catch {
    // ignore
}

for (const file of files) {
    const normalized = file.replace(/\\/g, '/');
    const isLogo = normalized.includes('/logo/');
    const maxWidth = isLogo ? 256 : 960;
    const isWebp = /\.webp$/i.test(normalized);
    const output = isWebp ? normalized : normalized.replace(/\.(png|jpe?g)$/i, '.webp');

    if (!isWebp && fs.existsSync(output)) {
        console.log(`Skipping ${normalized} (webp exists)`);
        continue;
    }

    const stat = fs.statSync(normalized);
    if (isWebp && stat.size < 100 * 1024) {
        continue;
    }

    const tempOut = `${output}.tmp.webp`;
    console.log(`Optimizing ${normalized} (maxWidth=${maxWidth})...`);
    try {
        execSync(`npx --yes sharp-cli -i "${normalized}" -o "${tempOut}" --quality 78 resize ${maxWidth}`, { stdio: 'inherit' });
        if (fs.existsSync(tempOut)) {
            if (!isWebp || fs.statSync(tempOut).size < stat.size) {
                fs.renameSync(tempOut, output);
            } else {
                fs.unlinkSync(tempOut);
            }
        }
    } catch (err) {
        if (fs.existsSync(tempOut)) fs.unlinkSync(tempOut);
        console.error(`Failed to optimize ${normalized}:`, err.message);
    }
}

console.log("Done!");
