import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { getMdxHeadings, getPostBySlug, getPostSlugs, getRelatedPosts } from "@/lib/mdx"
import { CustomMDX } from "@/components/custom-mdx"
import { BentoHeader } from "@/components/mdx/bento-header"
import { ReadingProgress } from "@/components/blog/reading-progress"
import { RelatedPosts } from "@/components/blog/related-posts"
import { JsonLd } from "@/components/json-ld"
import {
    AUTHOR_NAME,
    createPageMetadata,
    PERSON_ID,
    resolveAbsoluteImageUrl,
    SITE_URL,
} from "@/lib/seo"

interface PostPageProps {
    params: Promise<{
        slug: string
    }>
}

export async function generateStaticParams() {
    const posts = getPostSlugs("blog")
    return posts.map((post) => ({
        slug: post.replace(/\.mdx$/, ""),
    }))
}

export async function generateMetadata({ params }: PostPageProps) {
    const { slug } = await params
    const post = await getPostBySlug(slug, "blog")

    if (!post) {
        return {}
    }
    const { frontmatter } = post

    return createPageMetadata({
        title: frontmatter.title,
        description: frontmatter.description,
        path: `/blog/${slug}`,
        image: frontmatter.image,
        type: "article",
        publishedTime: frontmatter.date,
        tags: frontmatter.tags,
    })
}

export default async function PostPage({ params }: PostPageProps) {
    const { slug } = await params
    const post = await getPostBySlug(slug, "blog")

    if (!post) {
        notFound()
    }

    const { frontmatter, readingTime } = post
    const headings = getMdxHeadings("blog", slug)
    const postUrl = `${SITE_URL}/blog/${slug}`

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": postUrl,
        },
        headline: frontmatter.title,
        description: frontmatter.description,
        datePublished: frontmatter.date,
        dateModified: frontmatter.date,
        keywords: frontmatter.tags?.join(", "),
        author: {
            "@type": "Person",
            "@id": PERSON_ID,
            name: AUTHOR_NAME,
            url: SITE_URL,
        },
        publisher: {
            "@type": "Person",
            "@id": PERSON_ID,
            name: AUTHOR_NAME,
            url: SITE_URL,
        },
        url: postUrl,
        image: resolveAbsoluteImageUrl(frontmatter.image),
    }

    return (
        <div className="relative min-h-screen">
            <JsonLd data={jsonLd} />
            <ReadingProgress />

            <div className="container py-10 px-4 md:px-0 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Main Content (Centered) */}
                <article className="lg:col-span-8 lg:col-start-3">
                    <Link href="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Blog
                    </Link>

                    <BentoHeader
                        title={frontmatter.title}
                        date={frontmatter.date}
                        readingTime={readingTime}
                        tags={frontmatter.tags}
                        description={frontmatter.description}
                        icon="lucide:book-open"
                    />

                    <div className="prose dark:prose-invert max-w-none prose-lg prose-headings:scroll-mt-20">
                        <CustomMDX mdxKey={`blog/${slug}`} />
                    </div>

                    <RelatedPosts posts={await getRelatedPosts(slug, frontmatter.tags || [])} />
                </article>

                {/* Floating TOC HUD (Right - Desktop Only) */}
                {headings.length > 0 && (
                    <aside className="hidden lg:block lg:col-span-2 relative" aria-label="Table of contents">
                        <div className="sticky top-24 space-y-4">
                            <div className="text-sm font-semibold tracking-wider text-muted-foreground uppercase mb-4">
                                On this page
                            </div>
                            <nav className="text-xs text-muted-foreground border-l border-border pl-4 flex flex-col space-y-2">
                                {headings.map((heading) => (
                                    <a
                                        key={heading.slug}
                                        href={`#${heading.slug}`}
                                        className={`hover:text-primary transition-colors ${heading.level === 3 ? "pl-3 opacity-80" : ""}`}
                                    >
                                        {heading.text}
                                    </a>
                                ))}
                            </nav>
                        </div>
                    </aside>
                )}
            </div>
        </div>
    )
}
