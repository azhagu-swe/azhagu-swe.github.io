"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import type { SearchIndexItem } from "@/lib/types"

const LazyCommandMenu = dynamic(
    () => import("@/components/command-menu").then((mod) => mod.CommandMenu),
    { ssr: false }
)

interface CommandMenuLoaderProps {
    posts?: SearchIndexItem[]
    projects?: SearchIndexItem[]
    tutorials?: SearchIndexItem[]
}

/**
 * Defers loading cmdk + Radix Dialog JS until the user presses Cmd/Ctrl+K
 * or dispatches the open-command-menu event.
 */
export function CommandMenuLoader({ posts = [], projects = [], tutorials = [] }: CommandMenuLoaderProps) {
    const [hasActivated, setHasActivated] = React.useState(false)

    React.useEffect(() => {
        if (hasActivated) return

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setHasActivated(true)
            }
        }

        const onOpenCommandMenu = () => {
            setHasActivated(true)
        }

        document.addEventListener("keydown", onKeyDown)
        document.addEventListener("open-command-menu", onOpenCommandMenu)
        return () => {
            document.removeEventListener("keydown", onKeyDown)
            document.removeEventListener("open-command-menu", onOpenCommandMenu)
        }
    }, [hasActivated])

    if (!hasActivated) return null

    return <LazyCommandMenu posts={posts} projects={projects} tutorials={tutorials} defaultOpen />
}
