import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { createRequire } from 'module';
import matter from 'gray-matter';
import ts from 'typescript';

const requireFromRoot = createRequire(import.meta.url);
const ROOT = process.cwd();
const SITE_URL = 'https://azhagu-swe.github.io';

/**
 * Loads exported constants from lib/data.ts without duplicating copy.
 */
function loadSiteData() {
    const dataPath = path.join(ROOT, 'lib/data.ts');
    const source = fs.readFileSync(dataPath, 'utf8');
    const transpiled = ts.transpileModule(source, {
        compilerOptions: {
            module: ts.ModuleKind.CommonJS,
            target: ts.ScriptTarget.ES2020,
            esModuleInterop: true,
        },
    });

    const moduleObj = { exports: {} };
    const sandbox = {
        module: moduleObj,
        exports: moduleObj.exports,
        require: (id) => {
            if (id === './types') return {};
            return requireFromRoot(id);
        },
    };
    vm.runInNewContext(transpiled.outputText, sandbox, { filename: dataPath });
    return moduleObj.exports;
}

/**
 * Reads content collection from Velite output if present, falling back to raw MDX frontmatter.
 */
function loadCollection(collectionName, folderName) {
    const veliteJson = path.join(ROOT, '.velite', `${collectionName}.json`);
    if (fs.existsSync(veliteJson)) {
        const items = JSON.parse(fs.readFileSync(veliteJson, 'utf8'));
        return items
            .filter((item) => item.published !== false)
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map((item) => ({
                slug: item.slugAsParams || item.slug.split('/').slice(1).join('/'),
                title: item.title,
                description: item.description || '',
                date: item.date,
                tags: item.tags || [],
                demo: item.demo,
                repo: item.repo,
            }));
    }

    const dir = path.join(ROOT, 'content', folderName);
    if (!fs.existsSync(dir)) return [];

    return fs
        .readdirSync(dir)
        .filter((file) => file.endsWith('.mdx'))
        .map((file) => {
            const raw = fs.readFileSync(path.join(dir, file), 'utf8');
            const { data } = matter(raw);
            return {
                slug: file.replace(/\.mdx$/, ''),
                title: data.title || file,
                description: data.description || '',
                date: data.date || '',
                tags: Array.isArray(data.tags) ? data.tags : [],
                demo: data.demo || data.demoUrl,
                repo: data.repo || data.repoUrl,
                published: data.published !== false,
            };
        })
        .filter((item) => item.published)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

function stripTags(text) {
    return String(text || '').replace(/<[^>]+>/g, '');
}

function formatIsoDate(value) {
    if (!value) return '';
    return String(value).slice(0, 10);
}

function readRawMdxBody(folderName, slug) {
    const filePath = path.join(ROOT, 'content', folderName, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return '';
    const raw = fs.readFileSync(filePath, 'utf8');
    const { content } = matter(raw);
    return content.trim();
}

function generateLlmsTxt() {
    const data = loadSiteData();
    const projects = loadCollection('projects', 'projects');
    const posts = loadCollection('posts', 'blog');
    const tutorials = loadCollection('tutorials', 'tutorials');

    const resumePath = path.join(ROOT, 'content/resume.json');
    const resume = fs.existsSync(resumePath)
        ? JSON.parse(fs.readFileSync(resumePath, 'utf8'))
        : null;

    const hero = data.HERO_DATA || {};
    const skills = data.SKILLS_DATA || [];
    const experience = data.EXPERIENCE_DATA?.roles || [];
    const socialLinks = data.SOCIAL_LINKS || [];
    const certifications = typeof data.CERTIFICATIONS_DATA === 'function' ? data.CERTIFICATIONS_DATA('') : [];
    const achievements = typeof data.ACHIEVEMENTS_DATA === 'function' ? data.ACHIEVEMENTS_DATA('') : [];

    const lines = [];
    lines.push(`# ${hero.name || 'Alagappan P'} — ${hero.title || 'Java Full Stack Developer'}`);
    lines.push('');
    lines.push(`> ${hero.description || ''}`);
    lines.push('');
    lines.push(`- Canonical URL: ${SITE_URL}`);
    lines.push(`- Full Context: ${SITE_URL}/llms-full.txt`);
    lines.push(`- Interactive Resume: ${SITE_URL}/resume`);
    lines.push(`- JSON Resume: ${SITE_URL}/resume.json`);
    lines.push(`- Availability: ${hero.availability?.status || 'Available'} (${hero.availability?.period || ''})`);
    if (resume?.personalInfo?.location) {
        lines.push(`- Location: ${resume.personalInfo.location}`);
    }
    lines.push(`- RSS Feed: ${SITE_URL}/rss.xml`);
    lines.push(`- Sitemap: ${SITE_URL}/sitemap.xml`);
    lines.push('');

    lines.push('## Core Pages');
    lines.push(`- [Home](${SITE_URL}/): Overview, performance metrics, recent work, and GitHub activity.`);
    lines.push(`- [About](${SITE_URL}/about): Experience timeline, technical skills, open-source stats, certifications.`);
    lines.push(`- [Projects](${SITE_URL}/projects): Engineering case studies and architecture deep-dives.`);
    lines.push(`- [Blog](${SITE_URL}/blog): Technical articles and engineering notes.`);
    lines.push(`- [Tutorials](${SITE_URL}/tutorials): Developer guides and walkthroughs.`);
    lines.push(`- [Resume](${SITE_URL}/resume): Interactive, print-ready and Markdown-copyable technical resume.`);
    lines.push(`- [Contact](${SITE_URL}/contact): Consulting and collaboration inquiries.`);
    lines.push('');

    lines.push('## Engineering Case Studies (Projects)');
    for (const p of projects) {
        const tagText = p.tags.length ? ` [${p.tags.join(', ')}]` : '';
        lines.push(`- [${p.title}](${SITE_URL}/projects/${p.slug}): ${p.description}${tagText}`);
    }
    lines.push('');

    lines.push('## Blog Posts');
    for (const post of posts) {
        const tagText = post.tags.length ? ` [${post.tags.join(', ')}]` : '';
        lines.push(`- [${post.title}](${SITE_URL}/blog/${post.slug}) (${formatIsoDate(post.date)}): ${post.description}${tagText}`);
    }
    lines.push('');

    if (tutorials.length > 0) {
        lines.push('## Tutorials');
        for (const tut of tutorials) {
            lines.push(`- [${tut.title}](${SITE_URL}/tutorials/${tut.slug}) (${formatIsoDate(tut.date)}): ${tut.description}`);
        }
        lines.push('');
    }

    lines.push('## Experience');
    for (const role of experience) {
        lines.push(`### ${role.title} @ ${role.company} (${role.duration} | ${role.location})`);
        for (const resp of role.responsibilities || []) {
            lines.push(`- ${stripTags(resp)}`);
        }
        if (role.techStack?.length) {
            lines.push(`- Stack: ${role.techStack.join(', ')}`);
        }
        lines.push('');
    }

    lines.push('## Technical Skills');
    for (const cat of skills) {
        lines.push(`- **${cat.title}:** ${cat.skills}`);
    }
    lines.push('');

    if (resume?.education?.length) {
        lines.push('## Education');
        for (const edu of resume.education) {
            lines.push(`- **${edu.degree}** — ${edu.institution} (${edu.duration}, ${edu.percentage})`);
        }
        lines.push('');
    }

    if (achievements.length > 0 || certifications.length > 0) {
        lines.push('## Achievements & Certifications');
        for (const ach of achievements) {
            lines.push(`- ${ach.description}`);
        }
        for (const cert of certifications) {
            lines.push(`- ${cert.description}`);
        }
        lines.push('');
    }

    lines.push('## Profiles & Contact');
    for (const link of socialLinks) {
        lines.push(`- ${link.platform}: ${link.link}`);
    }
    lines.push('');

    const outPath = path.join(ROOT, 'public/llms.txt');
    fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
    console.log(`llms.txt generated at public/llms.txt (${projects.length} projects, ${posts.length} posts, ${tutorials.length} tutorials)`);

    const fullLines = [...lines, '---', '', '# Full Content Archive', ''];
    for (const p of projects) {
        const body = readRawMdxBody('projects', p.slug);
        if (!body) continue;
        fullLines.push(`## Project: ${p.title}`);
        fullLines.push(`Source: ${SITE_URL}/projects/${p.slug}`);
        if (p.repo) fullLines.push(`Repository: ${p.repo}`);
        if (p.demo) fullLines.push(`Demo: ${p.demo}`);
        fullLines.push('', body, '');
    }
    for (const post of posts) {
        const body = readRawMdxBody('blog', post.slug);
        if (!body) continue;
        fullLines.push(`## Blog: ${post.title} (${formatIsoDate(post.date)})`);
        fullLines.push(`Source: ${SITE_URL}/blog/${post.slug}`);
        fullLines.push('', body, '');
    }
    for (const tut of tutorials) {
        const body = readRawMdxBody('tutorials', tut.slug);
        if (!body) continue;
        fullLines.push(`## Tutorial: ${tut.title} (${formatIsoDate(tut.date)})`);
        fullLines.push(`Source: ${SITE_URL}/tutorials/${tut.slug}`);
        fullLines.push('', body, '');
    }

    const fullOutPath = path.join(ROOT, 'public/llms-full.txt');
    fs.writeFileSync(fullOutPath, fullLines.join('\n'), 'utf8');
    console.log(`llms-full.txt generated at public/llms-full.txt`);

    const searchIndex = {
        posts: posts.map((p) => ({
            slug: p.slug,
            frontmatter: { title: p.title },
        })),
        projects: projects.map((p) => ({
            slug: p.slug,
            frontmatter: { title: p.title },
        })),
        tutorials: tutorials.map((t) => ({
            slug: t.slug,
            frontmatter: { title: t.title },
        })),
    };
    const searchIndexPath = path.join(ROOT, 'public/search-index.json');
    fs.writeFileSync(searchIndexPath, JSON.stringify(searchIndex), 'utf8');
    console.log(`search-index.json generated at public/search-index.json`);
}

generateLlmsTxt();
