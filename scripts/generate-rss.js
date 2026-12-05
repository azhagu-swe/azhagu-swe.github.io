/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const SITE_URL = 'https://azhagu-swe.github.io';

const getAllProjects = () => {
    const projectsDir = path.join(process.cwd(), 'content/projects');
    if (!fs.existsSync(projectsDir)) return [];

    const files = fs.readdirSync(projectsDir);
    return files
        .filter(file => file.endsWith('.mdx'))
        .map(file => {
            const content = fs.readFileSync(path.join(projectsDir, file), 'utf8');
            const frontMatter = matter(content);
            return {
                title: frontMatter.data.title,
                description: frontMatter.data.description,
                date: frontMatter.data.date,
                slug: file.replace('.mdx', ''),
            };
        })
        .sort((a, b) => new Date(b.date) - new Date(a.date));
};

const escapeCdata = (value) => String(value ?? '').replace(/\]\]>/g, ']]]]><![CDATA[>');

const generateRSS = () => {
    const projects = getAllProjects();
    const date = new Date();

    const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Alagappan P | Full-Stack &amp; AI Engineer</title>
    <link>${SITE_URL}</link>
    <description>Engineering case studies and scalable systems by Alagappan P.</description>
    <language>en-us</language>
    <lastBuildDate>${date.toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    ${projects.map(project => `
    <item>
      <title><![CDATA[${escapeCdata(project.title)}]]></title>
      <link>${SITE_URL}/projects/${project.slug}</link>
      <guid>${SITE_URL}/projects/${project.slug}</guid>
      <pubDate>${new Date(project.date).toUTCString()}</pubDate>
      <description><![CDATA[${escapeCdata(project.description)}]]></description>
    </item>`).join('')}
  </channel>
</rss>`;

    fs.writeFileSync(path.join(process.cwd(), 'public/rss.xml'), rss);
    console.log('RSS Feed generated at public/rss.xml');
};

generateRSS();
