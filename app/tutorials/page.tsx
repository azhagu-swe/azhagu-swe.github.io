
import { getAllPosts } from "@/lib/mdx"
import { Metadata } from "next"
import { PostList } from "@/components/content/post-list"
import { EliteText } from "@/components/ui/elite-text"
import { JsonLd } from "@/components/json-ld"
import { AUTHOR_NAME, createPageMetadata, PERSON_ID, SITE_URL } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata({
    title: "Tutorials",
    description: "Step-by-step guides for developers on Next.js, Java, and modern web engineering.",
    path: "/tutorials",
})

export default async function TutorialsPage() {
    const posts = await getAllPosts("tutorials")

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Tutorials",
        "description": "Step-by-step guides for developers.",
        "hasPart": posts.map((post) => ({
            "@type": "TechArticle",
            "headline": post.frontmatter.title,
            "description": post.frontmatter.description,
            "datePublished": post.frontmatter.date,
            "url": `${SITE_URL}/tutorials/${post.slug}`,
            "author": {
                "@type": "Person",
                "@id": PERSON_ID,
                "name": AUTHOR_NAME,
            },
        }))
    }

    return (
        <>
            <JsonLd data={jsonLd} />
            <div className="container pt-10 pb-0 max-w-5xl px-4 md:px-0 mx-auto">
                <div className="mb-10 text-center">
                    <EliteText
                        text="Tutorials"
                        className="font-heading text-4xl tracking-tight lg:text-5xl mb-4 block"
                        delay={0.1}
                    />
                    <p className="text-xl text-muted-foreground">
                        Learn something new.
                    </p>
                </div>

                <PostList initialPosts={posts} basePath="/tutorials" />
            </div>
        </>
    )
}
