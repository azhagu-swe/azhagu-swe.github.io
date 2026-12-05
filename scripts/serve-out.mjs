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
            /(__next\.[^/]+?)\.((?:\$[^/]+\.)*__[A-Z]+__\.txt)$/,
            (_, head, tail) => `${head}/${tail.replace(/\.(?=__[A-Z]+__\.txt|\$)/g, '/')}`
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

const fileCache = new Map();

function getCachedEntry(filePath) {
    let entry = fileCache.get(filePath);
    if (entry) return entry;

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const raw = fs.readFileSync(filePath);
    const gzip = COMPRESSIBLE_EXTS.has(ext) ? zlib.gzipSync(raw) : null;
    const isImmutable = filePath.includes(`${path.sep}_next${path.sep}static${path.sep}`);
    const cacheControl = isImmutable ? 'public, max-age=31536000, immutable' : 'public, max-age=3600';

    entry = { raw, gzip, contentType, cacheControl };
    fileCache.set(filePath, entry);
    return entry;
}

const server = http.createServer((req, res) => {
    const result = resolveFile(req.url || '/');
    if (!result) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
        return;
    }

    const entry = getCachedEntry(result.filePath);
    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    const useGzip = Boolean(entry.gzip && /\bgzip\b/i.test(acceptEncoding));
    const body = useGzip ? entry.gzip : entry.raw;

    const headers = {
        'Content-Type': entry.contentType,
        'Content-Length': body.length,
        'Cache-Control': entry.cacheControl,
    };
    if (useGzip) {
        headers['Content-Encoding'] = 'gzip';
        headers['Vary'] = 'Accept-Encoding';
    }

    res.writeHead(result.status, headers);
    res.end(body);
});

server.listen(port, '127.0.0.1', () => {
    console.log(`Serving static export out/ on http://127.0.0.1:${port}`);
});
