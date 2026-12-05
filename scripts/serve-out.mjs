import http from 'http';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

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

    if (relative.includes('__next.') && relative.endsWith('.txt')) {
        const slashSegment = relative.replace(
            /(__next\.[^/]+?)\.((?:\$[^/]+\.)*__[A-Z]+\.txt)$/,
            (_, head, tail) => `${head}/${tail.replace(/\.(?=__[A-Z]+\.txt|\$)/g, '/')}`
        );
        candidates.push(path.join(outDir, slashSegment));
    }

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

const COMPRESSIBLE_EXTS = new Set([
    '.html',
    '.js',
    '.mjs',
    '.css',
    '.json',
    '.webmanifest',
    '.xml',
    '.txt',
    '.svg',
]);

const server = http.createServer((req, res) => {
    const result = resolveFile(req.url || '/');
    if (!result) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
        return;
    }

    const ext = path.extname(result.filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    const shouldGzip = COMPRESSIBLE_EXTS.has(ext) && /\bgzip\b/i.test(acceptEncoding);

    if (shouldGzip) {
        res.writeHead(result.status, {
            'Content-Type': contentType,
            'Content-Encoding': 'gzip',
            'Vary': 'Accept-Encoding',
        });
        fs.createReadStream(result.filePath).pipe(zlib.createGzip()).pipe(res);
        return;
    }

    res.writeHead(result.status, {
        'Content-Type': contentType,
    });
    fs.createReadStream(result.filePath).pipe(res);
});

server.listen(port, '127.0.0.1', () => {
    console.log(`Serving static export out/ on http://127.0.0.1:${port}`);
});
