
import type { ComponentPropsWithoutRef } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:"])

function isSafeHref(href: string): boolean {
    if (href.startsWith("/") || href.startsWith("#")) return true
    try {
        const parsed = new URL(href)
        return SAFE_PROTOCOLS.has(parsed.protocol)
    } catch {
        return false
    }
}

function CustomLink(props: ComponentPropsWithoutRef<"a">) {
    const href = props.href || ""

    if (!isSafeHref(href)) {
        return (
            <span className={cn("text-muted-foreground", props.className)}>
                {props.children}
            </span>
        )
    }

    if (href.startsWith("/")) {
        return (
            <Link href={href} {...props} className={cn("text-primary underline underline-offset-4", props.className)}>
                {props.children}
            </Link>
        )
    }

    if (href.startsWith("#")) {
        return <a {...props} />
    }

    return <a target="_blank" rel="noopener noreferrer" {...props} className={cn("text-primary underline underline-offset-4", props.className)} />
}

import { TLDR, Note } from "@/components/mdx/callouts"
import { BentoHeader } from "@/components/mdx/bento-header"

import { Pre } from "@/components/mdx/pre"
import { MDXImage } from "@/components/mdx/mdx-image"

export const components = {
    h1: ({ className, ...props }: ComponentPropsWithoutRef<"h1">) => (
        <h1
            className={cn(
                "mt-8 mb-4 scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/70",
                className
            )}
            {...props}
        />
    ),
    h2: ({ className, ...props }: ComponentPropsWithoutRef<"h2">) => (
        <h2
            className={cn(
                "mt-12 mb-4 scroll-m-20 pb-2 text-3xl font-bold tracking-tight first:mt-0 text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/80",
                className
            )}
            {...props}
        />
    ),
    h3: ({ className, ...props }: ComponentPropsWithoutRef<"h3">) => (
        <h3
            className={cn(
                "mt-8 mb-4 scroll-m-20 text-2xl font-semibold tracking-tight",
                className
            )}
            {...props}
        />
    ),
    p: ({ className, ...props }: ComponentPropsWithoutRef<"p">) => (
        <p
            className={cn("leading-loose [&:not(:first-child)]:mt-6 text-lg text-muted-foreground/90", className)}
            {...props}
        />
    ),
    ul: ({ className, ...props }: ComponentPropsWithoutRef<"ul">) => (
        <ul className={cn("my-6 ml-6 list-disc [&>li]:mt-2 text-muted-foreground", className)} {...props} />
    ),
    ol: ({ className, ...props }: ComponentPropsWithoutRef<"ol">) => (
        <ol className={cn("my-6 ml-6 list-decimal [&>li]:mt-2 text-muted-foreground", className)} {...props} />
    ),
    li: ({ className, ...props }: ComponentPropsWithoutRef<"li">) => (
        <li className={cn("mt-2", className)} {...props} />
    ),
    blockquote: ({ className, ...props }: ComponentPropsWithoutRef<"blockquote">) => (
        <blockquote
            className={cn(
                "mt-6 border-l-4 border-primary pl-6 italic text-muted-foreground",
                className
            )}
            {...props}
        />
    ),
    img: MDXImage,
    pre: Pre,
    hr: ({ ...props }: ComponentPropsWithoutRef<"hr">) => <hr className="my-8 md:my-12 border-border" {...props} />,
    a: CustomLink,
    TLDR,
    Note,
    BentoHeader,
}
