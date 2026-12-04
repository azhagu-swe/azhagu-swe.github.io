/**
 * XSS-safe JSON-LD script renderer.
 * Escapes `<` and Unicode line separators so dynamic/frontmatter values
 * cannot break out of `<script type="application/ld+json">`.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
    const safeJson = JSON.stringify(data)
        .replace(/</g, "\\u003c")
        .replace(/\u2028/g, "\\u2028")
        .replace(/\u2029/g, "\\u2029");

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: safeJson }}
        />
    );
}
