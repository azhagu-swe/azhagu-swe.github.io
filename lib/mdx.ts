import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { projects } from '@/.velite'
import { Post, VeliteProject } from '@/lib/types'

export type { Project } from '@/.velite'

export function getPostSlugs(type: 'projects' = 'projects'): string[] {
    if (type === 'projects') return projects.map((p) => p.slugAsParams)
    return []
}

export async function getPostBySlug(
    slug: string,
    type: 'projects' = 'projects'
): Promise<Post | null> {
    if (type !== 'projects') return null
    const project = projects.find((p) => p.slugAsParams === slug)
    if (!project) return null
    return {
        slug: project.slugAsParams,
        frontmatter: {
            title: project.title,
            description: project.description,
            date: project.date,
            tags: project.tags || [],
            image: project.image,
            demoUrl: project.demo,
            repoUrl: project.repo,
            published: true,
        },
        content: project.body,
        readingTime: project.readingTime,
    }
}

export async function getAllProjects(): Promise<VeliteProject[]> {
    return [...projects].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    )
}

/**
 * Reads raw Markdown source for Copy-as-Markdown / LLM context at build time.
 */
export function getRawMdxMarkdown(
    type: 'projects',
    slug: string
): string {
    const filePath = path.join(process.cwd(), 'content', type, `${slug}.mdx`)
    if (!fs.existsSync(filePath)) return ''

    const raw = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(raw)
    const lines: string[] = [`# ${data.title || slug}`]

    if (data.description) lines.push('', `> ${data.description}`)

    const meta: string[] = []
    if (data.date) meta.push(`- **Date:** ${data.date}`)
    if (Array.isArray(data.tags) && data.tags.length > 0) {
        meta.push(`- **Tags:** ${data.tags.join(', ')}`)
    }
    const demo = data.demo || data.demoUrl
    const repo = data.repo || data.repoUrl
    if (demo) meta.push(`- **Demo:** ${demo}`)
    if (repo) meta.push(`- **Repository:** ${repo}`)

    if (meta.length > 0) {
        lines.push('', ...meta)
    }

    lines.push('', content.trim())
    return lines.join('\n')
}

export interface TocHeading {
    text: string
    slug: string
    level: 2 | 3
}

function slugifyHeading(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/[`*_~]/g, '')
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
}

/**
 * Extracts h2/h3 headings from raw MDX for the "On this page" TOC.
 */
export function getMdxHeadings(
    type: 'projects',
    slug: string
): TocHeading[] {
    const filePath = path.join(process.cwd(), 'content', type, `${slug}.mdx`)
    if (!fs.existsSync(filePath)) return []

    const raw = fs.readFileSync(filePath, 'utf8')
    const { content } = matter(raw)
    const headings: TocHeading[] = []
    let inCodeBlock = false

    for (const line of content.split(/\r?\n/)) {
        if (line.trim().startsWith('```')) {
            inCodeBlock = !inCodeBlock
            continue
        }
        if (inCodeBlock) continue

        const match = /^(#{2,3})\s+(.+)$/.exec(line.trim())
        if (!match) continue
        const [, hashes, rawTitle] = match
        if (!hashes || !rawTitle) continue
        const level = hashes.length as 2 | 3
        const text = rawTitle.replace(/[`*_~]/g, '').trim()
        headings.push({ text, slug: slugifyHeading(text), level })
    }

    return headings
}
