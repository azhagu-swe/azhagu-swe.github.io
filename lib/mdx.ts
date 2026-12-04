import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { posts, projects, tutorials } from '@/.velite'
import { Post, VeliteProject } from '@/lib/types'

// Re-export Velite types if needed, or map them to existing types
export type { Post, Project, Tutorial } from '@/.velite'

export function getPostSlugs(type: 'blog' | 'tutorials' | 'projects' = 'blog'): string[] {
    if (type === 'projects') return projects.map((p) => p.slugAsParams)
    const data = type === 'blog' ? posts : tutorials
    return data.map((p) => p.slugAsParams)
}

export async function getAllPosts(type: 'blog' | 'tutorials' = 'blog'): Promise<Post[]> {
    const data = type === 'blog' ? posts : tutorials
    return data
        .filter((post) => process.env.NODE_ENV === 'development' || post.published)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .map((post) => ({
            ...post,
            slug: post.slugAsParams,
            frontmatter: {
                title: post.title,
                description: post.description || '',
                date: post.date,
                tags: post.tags || [],
                image: post.image,
                author: 'Alagappan P',
            },
            content: post.body,
            readingTime: post.readingTime,
        })) as Post[]
}

export async function getPostBySlug(
    slug: string,
    type: 'blog' | 'tutorials' | 'projects' = 'blog'
): Promise<Post | null> {
    if (type === 'projects') {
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

    const data = type === 'blog' ? posts : tutorials
    const post = data.find((p) => p.slugAsParams === slug)
    if (!post) return null

    return {
        slug: post.slugAsParams,
        frontmatter: {
            title: post.title,
            description: post.description || '',
            date: post.date,
            tags: post.tags || [],
            image: post.image,
            published: post.published,
        },
        content: post.body,
        readingTime: post.readingTime,
    }
}

export async function getRelatedPosts(
    currentSlug: string,
    tags: string[],
    limit: number = 3
): Promise<Post[]> {
    const allPosts = await getAllPosts()

    return allPosts
        .filter((post) => post.slug !== currentSlug)
        .map((post) => {
            const matchingTags =
                post.frontmatter.tags?.filter((tag) => tags.includes(tag)).length || 0
            return { ...post, matchingTags }
        })
        .filter((post) => post.matchingTags > 0)
        .sort((a, b) => {
            if (a.matchingTags !== b.matchingTags) {
                return b.matchingTags - a.matchingTags
            }
            return new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
        })
        .slice(0, limit)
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
    type: 'blog' | 'tutorials' | 'projects',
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
    type: 'blog' | 'tutorials' | 'projects',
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
