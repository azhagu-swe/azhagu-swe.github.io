import http from 'http';
import fs from 'fs';
import path from 'path';

const port = Number(process.argv[2] || process.env.PORT || 3001);
const outDir = path.resolve(process.cwd(), 'out');

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.webmanifest': 'application/manifest+json; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.webp': 'image/webp',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff',
    '.pdf': 'application/pdf',
};

function resolveFile(urlPath) {
    const cleanPath = decodeURIComponent(urlPath.split('?')[0]);
    const normalized = path.posix.normalize(cleanPath);
    const relative = normalized.replace(/^\/+/, '');
    const candidates = [
        path.join(outDir, relative),
        path.join(outDir, relative, 'index.html'),
        path.join(outDir, `${relative.replace(/\/+$/, '')}.html`),
    ];

    for (const candidate of candidates) {
        if (!candidate.startsWith(outDir)) continue;
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
            return { filePath: candidate, status: 200 };
        }
    }

    const notFoundPath = path.join(outDir, '404.html');
    if (fs.existsSync(notFoundPath)) {
        return { filePath: notFoundPath, status: 404 };
    }
    return null;
}

const server = http.createServer((req, res) => {
    const result = resolveFile(req.url || '/');
    if (!result) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
        return;
    }

    const ext = path.extname(result.filePath).toLowerCase();
    res.writeHead(result.status, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    });
    fs.createReadStream(result.filePath).pipe(res);
});

server.listen(port, '127.0.0.1', () => {
    console.log(`Serving static export out/ on http://127.0.0.1:${port}`);
});
